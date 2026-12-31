import React, { useEffect, useMemo, useState } from 'react';
import { agir, fixerPrix, habiller, prixValide, type Action, type Etat } from '../utils/etat';
import type { Facture } from '../utils/facture';
import { chercher, type Catalogue, type Rayon } from '../utils/shop';
import { Autel } from './Autel';
import { Feuille, Historique, Nouvelle, Recettes } from './Factures';

const appeler = async (corps: object) => {
  const r = await fetch('/api/admin', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(corps) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.erreur ?? `Le serveur ne répond pas (${r.status}).`);
  return j;
};

// toute photo devient un carré blanc de 800 px en JPEG : même taille sur la boutique, fichier léger
const reduire = async (fichier: File) => {
  const image = await createImageBitmap(fichier);
  const toile = document.createElement('canvas');
  toile.width = toile.height = 800;
  const x = toile.getContext('2d')!;
  x.fillStyle = '#fff'; x.fillRect(0, 0, 800, 800);
  const k = Math.min(800 / image.width, 800 / image.height);
  x.drawImage(image, (800 - image.width * k) / 2, (800 - image.height * k) / 2, image.width * k, image.height * k);
  return toile.toDataURL('image/jpeg', 0.85).split(',')[1];
};
const chemin = (rayons: Rayon[], slug: string): Rayon[] | null => {
  for (const r of rayons) {
    if (r.slug === slug) return [r];
    const bas = chemin(r.sous, slug);
    if (bas) return [r, ...bas];
  }
  return null;
};

// la signature est réduite avant d'être gardée dans la base (privée)
const reduireSignature = async (fichier: File) => {
  const image = await createImageBitmap(fichier);
  const toile = document.createElement('canvas');
  toile.width = Math.min(500, image.width); toile.height = Math.round(image.height * toile.width / image.width);
  const x = toile.getContext('2d')!;
  x.fillStyle = '#fff'; x.fillRect(0, 0, toile.width, toile.height);
  x.filter = 'grayscale(1) contrast(1.6) brightness(1.1)';
  x.drawImage(image, 0, 0, toile.width, toile.height);
  return toile.toDataURL('image/jpeg', 0.85);
};

const options = (rayons: Rayon[], niveau = 0): React.ReactNode[] =>
  rayons.flatMap((r) => [<option key={r.slug} value={r.slug}>{'— '.repeat(niveau) + r.nom}</option>, ...options(r.sous, niveau + 1)]);

export default function Admin() {
  const [motdepasse, setMotdepasse] = useState('');
  const [catalogue, setCatalogue] = useState<Catalogue | null>(null);
  const [etat, setEtat] = useState<Etat | null>(null);
  const [version, setVersion] = useState(0);
  const [factures, setFactures] = useState<Facture[]>([]);
  const [signature, setSignature] = useState<string | null>(null);
  const [onglet, setOnglet] = useState<'accueil' | 'produits' | 'nouvelle' | 'factures' | 'recettes'>('accueil');
  const [vue, setVue] = useState<Facture | null>(null);
  const [modifie, setModifie] = useState(false);
  const [message, setMessage] = useState('');
  const [occupe, setOccupe] = useState(false);
  const [archive, setArchive] = useState(false);
  const [texte, setTexte] = useState('');
  const [rayon, setRayon] = useState('');
  const [filtre, setFiltre] = useState('');
  const [coches, setCoches] = useState<Set<number>>(new Set());
  const [limite, setLimite] = useState(100);
  const [prixCommun, setPrixCommun] = useState('');

  useEffect(() => {
    if (!modifie) return;
    const retenir = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', retenir);
    return () => window.removeEventListener('beforeunload', retenir);
  }, [modifie]);
  // changer de vue vide la sélection : on n'agit jamais sur des produits qu'on ne voit plus
  useEffect(() => { setCoches(new Set()); setLimite(100); }, [archive, texte, rayon, filtre]);

  const liste = useMemo(() => {
    if (!catalogue || !etat) return [];
    const archives = new Set(etat.archives), supprimes = new Set(etat.supprimes), ruptures = new Set(etat.ruptures);
    let l = habiller(catalogue.produits, etat).filter((p) => !supprimes.has(p.id) && archives.has(p.id) === archive);
    if (texte.trim()) l = chercher(l, texte);
    if (rayon) l = l.filter((p) => p.rayons.includes(rayon));
    if (filtre === 'prix') l = l.filter((p) => p.offres.some((o) => o.prix === null));
    if (filtre === 'image') l = l.filter((p) => !p.photo);
    if (filtre === 'rupture') l = l.filter((p) => ruptures.has(p.id));
    return l.sort((a, b) => a.rayon.localeCompare(b.rayon, 'fr'));
  }, [catalogue, etat, archive, texte, rayon, filtre]);

  const entrer = async (ev: React.FormEvent) => {
    ev.preventDefault();
    setOccupe(true); setMessage('');
    try {
      const r = await appeler({ motdepasse, action: 'lire' });
      const c = await fetch('/catalogue.json').then((x) => { if (!x.ok) throw new Error('Catalogue illisible.'); return x.json(); });
      setCatalogue(c); setEtat(r.etat); setVersion(r.version); setFactures(r.factures); setSignature(r.signature);
    } catch (e) { setMessage((e as Error).message); }
    setOccupe(false);
  };

  if (!catalogue || !etat) return (
    <main className="w admin">
      <form className="connexion" onSubmit={entrer}>
        <h1>Administration</h1>
        <label>Mot de passe<input type="password" autoComplete="current-password" required value={motdepasse} onChange={(e) => setMotdepasse(e.target.value)} /></label>
        <button className="btn" disabled={occupe}>{occupe ? 'Vérification…' : 'Entrer'}</button>
        <p role="alert">{message}</p>
      </form>
    </main>
  );

  const ajouter = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const formulaire = ev.currentTarget;
    const f = new FormData(formulaire);
    const lu = (nom: string) => String(f.get(nom) ?? '').trim();
    const prix = lu('prix') ? Number(lu('prix')) : null;
    if (prix !== null && !prixValide(prix)) return setMessage('Prix invalide : un nombre entier de FCFA.');
    const rayons = chemin(catalogue.menu.flatMap((g) => g.rayons), lu('rayon')) ?? [{ nom: 'Bien être', slug: 'bien-etre-spiritualite', sous: [] }];
    setOccupe(true); setMessage('');
    try {
      const { photo } = await appeler({ motdepasse, action: 'image', image: await reduire(f.get('photo') as File) });
      changer({ ...etat, ajouts: [{ id: Date.now(), nom: lu('nom'), ref: lu('ref'), description: lu('description'), photo, rayon: rayons.at(-1)!.nom, rayons: rayons.map((r) => r.slug), offres: [{ format: lu('format'), prix, stock: true }] }, ...etat.ajouts] });
      formulaire.reset();
      setMessage('Produit ajouté. Touchez « Enregistrer en ligne » pour le publier.');
    } catch (e) { setMessage((e as Error).message); }
    setOccupe(false);
  };
  const changer = (e: Etat) => { setEtat(e); setModifie(true); setMessage(''); };
  const executer = (action: Action) => {
    if (action === 'supprimer' && !confirm(`Supprimer définitivement ${coches.size} produit(s) ? Ils disparaîtront aussi du tableau de bord.`)) return;
    changer(agir(etat, action, [...coches]));
    setCoches(new Set());
  };
  const appliquerPrix = () => {
    const prix = Number(prixCommun);
    if (!prixValide(prix)) return setMessage('Prix invalide : un nombre entier de FCFA.');
    const choisis = liste.filter((p) => coches.has(p.id));
    if (!confirm(`Mettre ${prix} FCFA sur ${choisis.length} produit(s), tous formats compris ?`)) return;
    changer(choisis.reduce((e, p) => p.offres.reduce((x, o) => fixerPrix(x, p.id, o.format, prix), e), etat));
    setPrixCommun('');
  };
  const enregistrer = async () => {
    setOccupe(true); setMessage('');
    try {
      const r = await appeler({ motdepasse, action: 'etat', etat, version });
      setVersion(r.version); setModifie(false); setMessage('Enregistré. Visible sur la boutique en quelques secondes.');
    } catch (e) { setMessage((e as Error).message); }
    setOccupe(false);
  };
  const cocher = (ids: number[], oui: boolean) => setCoches((c) => { const n = new Set(c); ids.forEach((id) => (oui ? n.add(id) : n.delete(id))); return n; });
  const groupes = new Map<string, typeof liste>();
  liste.slice(0, limite).forEach((p) => groupes.set(p.rayon, [...(groupes.get(p.rayon) ?? []), p]));
  const ruptures = new Set(etat.ruptures);

  const envoyer = (corps: object) => appeler({ motdepasse, ...corps });
  const maj = (f: Facture) => setFactures((l) => (l.some((x) => x.id === f.id) ? l.map((x) => (x.id === f.id ? f : x)) : [f, ...l]));
  const signer = async (fichier: File | undefined) => {
    setMessage('');
    try {
      const s = fichier ? await reduireSignature(fichier) : null;
      await envoyer({ action: 'signature', signature: s });
      setSignature(s);
    } catch (e) { setMessage((e as Error).message); }
  };
  if (vue) return <Feuille f={vue} signature={signature} onRetour={() => setVue(null)} />;
  const aller = (cle: typeof onglet) => { setOnglet(cle); setMessage(''); window.scrollTo(0, 0); };
  const onglets = (
    <header className="rail">
      <a className="logo" href="#/" title="Voir la boutique">YCATE</a>
      <nav aria-label="Administration">
        {([['accueil', 'Autel'], ['produits', 'Produits'], ['factures', 'Factures'], ['recettes', 'Recettes']] as const).map(([cle, nom]) => (
          <button key={cle} aria-current={onglet === cle ? 'page' : undefined} onClick={() => aller(cle)}>{nom}</button>
        ))}
      </nav>
      <button className="plusfacture" aria-label="Nouvelle facture" onClick={() => aller('nouvelle')}>+<span> Facture</span></button>
    </header>
  );
  const caches = new Set([...etat.archives, ...etat.supprimes]);
  const visibles = habiller(catalogue.produits, etat).filter((p) => !caches.has(p.id));
  const voirProduits = (f: string) => { setArchive(false); setTexte(''); setRayon(''); setFiltre(f); aller('produits'); };
  if (onglet !== 'produits') return (
    <main className="w admin">
      {onglets}
      {onglet === 'accueil' && <Autel factures={factures} publies={visibles.length} onFacture={() => aller('nouvelle')} onVoir={setVue} taches={[
        { nombre: factures.filter((f) => !f.paye && !f.annulee).length, texte: 'facture(s) à encaisser', aller: () => aller('factures') },
        { nombre: visibles.filter((p) => p.offres.some((o) => o.prix === null)).length, texte: 'produits sans prix', aller: () => voirProduits('prix') },
        { nombre: visibles.filter((p) => p.offres.every((o) => !o.stock)).length, texte: 'produits en rupture', aller: () => voirProduits('rupture') },
        { nombre: signature ? 0 : 1, texte: 'signature de la gérante à ajouter', aller: () => aller('factures') },
      ]} />}
      {onglet === 'nouvelle' && <Nouvelle produits={habiller(catalogue.produits, etat).filter((p) => !etat.supprimes.includes(p.id))} envoyer={envoyer} onCreee={(f) => { maj(f); setOnglet('factures'); setVue(f); }} />}
      {onglet === 'factures' && <>
        <details className="nouveau">
          <summary>Signature de la gérante {signature ? '(enregistrée)' : '(aucune)'}</summary>
          <label>Photo de la signature<input type="file" accept="image/*" onChange={(e) => signer(e.target.files?.[0])} /></label>
          <p className="note">Encre foncée sur papier blanc, photo de face et cadrée au plus près.</p>
          {signature && <><img className="apercusign" src={signature} alt="Signature enregistrée" /><button onClick={() => signer(undefined)}>Retirer la signature</button></>}
          <p role="alert">{message}</p>
        </details>
        <Historique factures={factures} envoyer={envoyer} onMaj={maj} onVoir={setVue} />
      </>}
      {onglet === 'recettes' && <Recettes factures={factures} />}
    </main>
  );

  return (
    <main className="w admin">
      {onglets}
      <div className="puces">
        <button aria-pressed={!archive} onClick={() => setArchive(false)}>Publiés</button>
        <button aria-pressed={archive} onClick={() => setArchive(true)}>Archive ({etat.archives.length})</button>
      </div>
      <details className="nouveau">
        <summary>+ Ajouter une nouveauté</summary>
        <form onSubmit={ajouter}>
          <label>Image<input type="file" name="photo" accept="image/*" required /></label>
          <p className="note">Dimensions conseillées : 800 × 800 px (carré). Une autre taille est ajustée automatiquement, sans rien couper.</p>
          <input name="nom" required maxLength={200} placeholder="Nom du produit" aria-label="Nom du produit" />
          <select name="rayon" required aria-label="Rayon du produit" defaultValue="">
            <option value="" disabled>Choisir un rayon</option>
            <option value="bien-etre-spiritualite">Bien être</option>
            {catalogue.menu.map((g) => <optgroup key={g.nom} label={g.nom}>{options(g.rayons)}</optgroup>)}
          </select>
          <input name="ref" maxLength={60} placeholder="Référence (facultatif)" aria-label="Référence" />
          <input name="format" maxLength={40} placeholder="Format, ex. 50 ml (facultatif)" aria-label="Format" />
          <input name="prix" inputMode="numeric" placeholder="Prix FCFA (facultatif)" aria-label="Prix" />
          <textarea name="description" maxLength={3000} rows={3} placeholder="Description (facultatif)" aria-label="Description" />
          <button className="btn" disabled={occupe}>{occupe ? 'Envoi…' : 'Ajouter'}</button>
        </form>
      </details>
      <div className="filtres">
        <input type="search" aria-label="Rechercher" placeholder="Nom ou référence" value={texte} onChange={(e) => setTexte(e.target.value)} />
        <select aria-label="Rayon" value={rayon} onChange={(e) => setRayon(e.target.value)}>
          <option value="">Tous les rayons</option>
          <option value="bien-etre-spiritualite">Bien être</option>
          {catalogue.menu.map((g) => <optgroup key={g.nom} label={g.nom}>{options(g.rayons)}</optgroup>)}
        </select>
        <select aria-label="Filtre" value={filtre} onChange={(e) => setFiltre(e.target.value)}>
          <option value="">Sans filtre</option><option value="prix">Sans prix</option><option value="image">Sans image</option><option value="rupture">En rupture</option>
        </select>
      </div>
      <label className="tout">
        <input type="checkbox" checked={!!liste.length && liste.every((p) => coches.has(p.id))} onChange={(e) => cocher(liste.map((p) => p.id), e.target.checked)} />
        Tout cocher ({liste.length} produits)
      </label>

      {[...groupes].map(([nom, ps]) => (
        <section key={nom}>
          <label className="groupe">
            {/* coche tout le rayon, y compris ce qui n'est pas encore affiché */}
            <input type="checkbox" checked={liste.filter((p) => p.rayon === nom).every((p) => coches.has(p.id))} onChange={(e) => cocher(liste.filter((p) => p.rayon === nom).map((p) => p.id), e.target.checked)} />
            {nom} ({liste.filter((p) => p.rayon === nom).length})
          </label>
          {ps.map((p) => (
            <div className="rang" key={p.id}>
              <label>
                <input type="checkbox" checked={coches.has(p.id)} onChange={(e) => cocher([p.id], e.target.checked)} />
                {p.photo ? <img loading="lazy" src={p.photo} alt="" /> : <span className="sansimg" />}
                <span>{p.nom}<small>{p.ref}{ruptures.has(p.id) && <b> · Rupture</b>}</small></span>
              </label>
              {p.offres.map((o) => (
                <input key={o.format} className="prixsaisi" inputMode="numeric" aria-label={`Prix ${p.nom} ${o.format}`} placeholder={o.format ? `Prix ${o.format}` : 'Prix FCFA'}
                  value={o.prix ?? ''} onChange={(e) => {
                    const v = e.target.value.replace(/\D/g, '');
                    if (!v) changer(fixerPrix(etat, p.id, o.format, null));
                    else if (prixValide(Number(v))) changer(fixerPrix(etat, p.id, o.format, Number(v)));
                  }} />
              ))}
            </div>
          ))}
        </section>
      ))}
      {!liste.length && <p className="sec">{archive ? "L'archive est vide." : 'Aucun produit.'}</p>}
      {liste.length > limite && <p className="plus"><button className="btn" onClick={() => setLimite(limite + 200)}>Voir plus</button></p>}

      {(coches.size > 0 || modifie || message) && (
        <div className="actionsadmin">
          {coches.size > 0 && (
            <div>
              <b>{coches.size} coché(s)</b>
              {archive ? <>
                <button onClick={() => executer('publier')}>Republier</button>
                <button className="danger" onClick={() => executer('supprimer')}>Supprimer définitivement</button>
              </> : <>
                <button onClick={() => executer('depublier')}>Dépublier</button>
                <button onClick={() => executer('rupture')}>En rupture</button>
                <button onClick={() => executer('stock')}>En stock</button>
                <input inputMode="numeric" aria-label="Prix pour la sélection" placeholder="Prix FCFA" value={prixCommun} onChange={(e) => setPrixCommun(e.target.value)} />
                <button onClick={appliquerPrix} disabled={!prixCommun}>Appliquer le prix</button>
              </>}
            </div>
          )}
          {modifie && <button className="btn" disabled={occupe} onClick={enregistrer}>{occupe ? 'Enregistrement…' : 'Enregistrer en ligne'}</button>}
          <p role="status">{message || (modifie ? 'Modifications non enregistrées.' : '')}</p>
        </div>
      )}
    </main>
  );
}
