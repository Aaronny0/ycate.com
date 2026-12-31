import React, { useState } from 'react';
import { jourBenin, lireSaisie, numero, PAIEMENTS, recettes, totalFacture, type Facture, type LigneFacture } from '../utils/facture';
import { chercher, fcfa, RETOURS, type Produit } from '../utils/shop';

export type Envoyer = (corps: object) => Promise<any>;
const date = (f: Facture) => jourBenin(f.creee).split('-').reverse().join('/');
const statut = (f: Facture) => (f.annulee ? 'Annulée' : f.paye ? 'Payée' : 'À payer');

/** La facture « Grimoire » : affichée à l'écran, et seule imprimée. */
export const Feuille: React.FC<{ f: Facture; signature: string | null; onRetour: () => void }> = ({ f, signature, onRetour }) => (
  <main className="apercu">
    <div className="noprint">
      <button onClick={onRetour}>Retour</button>
      <button className="btn" onClick={() => { document.title = `Facture ${numero(f)}`; window.print(); }}>Imprimer / PDF</button>
    </div>
    <article className="facture">
      <i className="coin" /><i className="coin" /><i className="coin" /><i className="coin" />
      <header><div className="marque">YCATE</div><div className="sous">BOUTIQUE ÉSOTÉRIQUE</div></header>
      <div className="orne">✦</div>
      <h1>Facture</h1>
      <p className="num">N° {numero(f)} · le {date(f)}</p>
      <div className="deux">
        <div><h3>De la part de</h3><b>Ycate Sarl</b><br />Agla Les Pylônes, Bénin<br />+229 01 95 45 83 86<br />IFU : ……………  ·  RCCM : ……………</div>
        <div><h3>Pour</h3><b>{f.client_nom}</b><br />{f.client_tel}<br />{f.client_adresse}</div>
      </div>
      <table>
        <thead><tr><th>Désignation</th><th>Qté</th><th>Prix</th><th>Montant</th></tr></thead>
        <tbody>{f.lignes.map((l, i) => (
          <tr key={i}><td><b>{l.nom}</b><small>{[l.ref, l.format].filter(Boolean).join(' · ')}</small></td><td>{l.q}</td><td>{fcfa(l.prix).replace(' FCFA', '')}</td><td>{fcfa(l.q * l.prix).replace(' FCFA', '')}</td></tr>
        ))}</tbody>
      </table>
      <div className="bas">
        <div className={`sceau${f.annulee ? ' annulee' : ''}`}>{statut(f).toUpperCase()}<br />{f.paye && !f.annulee ? f.paiement : ''}<br />✦</div>
        <div className="sommes">
          <p><span>Sous-total</span><span>{fcfa(f.total - f.livraison)}</span></p>
          <p><span>Livraison</span><span>{fcfa(f.livraison)}</span></p>
          <p className="grand"><span>Total</span><span>{fcfa(f.total)}</span></p>
        </div>
      </div>
      <p className="retours">{RETOURS}</p>
      {signature && <img className="signature" src={signature} alt="Signature de la gérante" />}
    </article>
  </main>
);

const vierge = { client_nom: '', client_tel: '', client_adresse: '', livraison: '', paiement: PAIEMENTS[0] as string, paye: true };

export const Nouvelle: React.FC<{ produits: Produit[]; envoyer: Envoyer; onCreee: (f: Facture) => void }> = ({ produits, envoyer, onCreee }) => {
  const [c, setC] = useState(vierge);
  const [lignes, setLignes] = useState<LigneFacture[]>([]);
  const [recherche, setRecherche] = useState('');
  const [message, setMessage] = useState('');
  const [occupe, setOccupe] = useState(false);
  const chiffres = (s: string) => Number(s.replace(/\D/g, ''));
  const saisie = { ...c, livraison: chiffres(c.livraison), lignes };
  const ajouter = (l: LigneFacture) => { setLignes((x) => [...x, l]); setRecherche(''); };
  const changer = (i: number, partie: Partial<LigneFacture>) => setLignes((x) => x.map((l, k) => (k === i ? { ...l, ...partie } : l)));
  const champ = (cle: 'client_nom' | 'client_tel' | 'client_adresse', texte: string, max: number) => (
    <input aria-label={texte} placeholder={texte} maxLength={max} value={c[cle]} onChange={(e) => setC({ ...c, [cle]: e.target.value })} />
  );
  const creer = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!lireSaisie(saisie)) return setMessage('Il manque le nom du client, un produit, ou un prix.');
    setOccupe(true); setMessage('');
    try { onCreee((await envoyer({ action: 'facture', facture: saisie })).facture); } catch (e) { setMessage((e as Error).message); setOccupe(false); }
  };
  return (
    <form className="saisie" onSubmit={creer}>
      {champ('client_nom', 'Nom du client', 120)}
      {champ('client_tel', 'Téléphone', 40)}
      {champ('client_adresse', 'Adresse', 200)}
      <input type="search" aria-label="Ajouter un produit" placeholder="Ajouter un produit : nom ou référence" value={recherche} onChange={(e) => setRecherche(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') e.preventDefault(); }} />
      {chercher(produits, recherche).slice(0, 8).flatMap((p) => p.offres.map((o) => (
        <button type="button" className="trouve" key={`${p.id}-${o.format}`} onClick={() => ajouter({ nom: p.nom, ref: p.ref, format: o.format, q: 1, prix: o.prix ?? 0 })}>
          + {p.nom} {o.format} <small>{p.ref}</small>
        </button>
      )))}
      <button type="button" className="trouve" onClick={() => ajouter({ nom: '', ref: '', format: '', q: 1, prix: 0 })}>+ Ligne libre (hors catalogue)</button>
      {lignes.map((l, i) => (
        <div className="lignef" key={i}>
          <input aria-label="Désignation" placeholder="Désignation" maxLength={200} value={l.nom} onChange={(e) => changer(i, { nom: e.target.value })} />
          <label>Qté<input inputMode="numeric" value={l.q || ''} onChange={(e) => changer(i, { q: Math.min(999, chiffres(e.target.value)) })} /></label>
          <label>Prix<input inputMode="numeric" value={l.prix || ''} onChange={(e) => changer(i, { prix: chiffres(e.target.value) })} /></label>
          <button type="button" aria-label={`Retirer ${l.nom}`} onClick={() => setLignes((x) => x.filter((_, k) => k !== i))}>×</button>
        </div>
      ))}
      <input inputMode="numeric" aria-label="Frais de livraison" placeholder="Frais de livraison (FCFA)" value={c.livraison} onChange={(e) => setC({ ...c, livraison: e.target.value })} />
      <select aria-label="Moyen de paiement" value={c.paiement} onChange={(e) => setC({ ...c, paiement: e.target.value })}>{PAIEMENTS.map((p) => <option key={p}>{p}</option>)}</select>
      <label className="tout"><input type="checkbox" checked={c.paye} onChange={(e) => setC({ ...c, paye: e.target.checked })} />Déjà payée</label>
      <p className="total"><span>Total</span><span>{fcfa(totalFacture(saisie))}</span></p>
      <button className="btn" disabled={occupe}>{occupe ? 'Création…' : 'Créer la facture'}</button>
      <p role="alert">{message}</p>
    </form>
  );
};

export const Historique: React.FC<{ factures: Facture[]; envoyer: Envoyer; onMaj: (f: Facture) => void; onVoir: (f: Facture) => void }> = ({ factures, envoyer, onMaj, onVoir }) => {
  const [texte, setTexte] = useState('');
  const [message, setMessage] = useState('');
  const marquer = async (f: Facture, quoi: 'payee' | 'annulee') => {
    if (quoi === 'annulee' && !confirm(`Annuler la facture ${numero(f)} ? Elle reste dans l'historique, hors des recettes.`)) return;
    try { onMaj((await envoyer({ action: 'statut', id: f.id, statut: quoi })).facture); setMessage(''); } catch (e) { setMessage((e as Error).message); }
  };
  const t = texte.trim().toLowerCase();
  const liste = factures.filter((f) => !t || `${numero(f)} ${f.client_nom} ${f.client_tel}`.toLowerCase().includes(t));
  return (
    <>
      <input type="search" aria-label="Rechercher une facture" placeholder="Numéro, client ou téléphone" value={texte} onChange={(e) => setTexte(e.target.value)} />
      <p role="alert">{message}</p>
      {!liste.length && <p className="sec">Aucune facture.</p>}
      {liste.map((f) => (
        <div className="rang" key={f.id}>
          <div className="infos"><b>{numero(f)}</b> · {date(f)}<br />{f.client_nom} · <b>{fcfa(f.total)}</b> · {statut(f)}</div>
          <button onClick={() => onVoir(f)}>Voir</button>
          {!f.annulee && !f.paye && <button onClick={() => marquer(f, 'payee')}>Marquer payée</button>}
          {!f.annulee && <button onClick={() => marquer(f, 'annulee')}>Annuler</button>}
        </div>
      ))}
    </>
  );
};

export const Recettes: React.FC<{ factures: Facture[] }> = ({ factures }) => {
  const r = recettes(factures);
  const lignes: [string, number][] = [["Aujourd'hui", r.jour], ['Ce mois', r.mois], ['Cette année', r.annee], ['Depuis le début', r.total], ['Reste à encaisser', r.impaye]];
  return (
    <>
      <dl className="recettes">{lignes.map(([nom, n]) => <div key={nom}><dt>{nom}</dt><dd>{fcfa(n)}</dd></div>)}</dl>
      <h2>Produits les plus vendus</h2>
      {!r.meilleurs.length && <p>Aucune vente payée pour l'instant.</p>}
      {r.meilleurs.map(([nom, q]) => <div className="rang" key={nom}><div className="infos">{nom}</div><b>{q}</b></div>)}
    </>
  );
};
