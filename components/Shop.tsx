import React, { useState } from 'react';
import { fcfa, messageProduit, RETOURS, whatsapp, type Produit, type Rayon } from '../utils/shop';

// Vide tant qu'il n'y a ni prix ni rupture : la carte montre alors seulement « Découvrir ».
const etiquette = (p: Produit) => {
  if (!p.offres.some((o) => o.stock)) return 'Rupture';
  const prix = p.offres.flatMap((o) => (o.prix === null ? [] : [o.prix]));
  return prix.length ? `${p.offres.length > 1 ? 'Dès ' : ''}${fcfa(Math.min(...prix))}` : '';
};

export const Carte: React.FC<{ p: Produit }> = ({ p }) => (
  <a className="card" href={`#/produit/${p.id}`}>
    <span className="ph"><img loading="lazy" src={p.photo} alt="" /></span>
    <span className="nom">{p.nom}</span><span className="rayon">{p.rayon}</span><span className="prix">{etiquette(p)}</span><span className="voir">Découvrir</span>
  </a>
);

// Les visuels « Nos Univers » choisis par le propriétaire, repris tels quels.
const UNIVERS = [
  ['Chance', 'Argent, réussite', '736x/8d/51/a2/8d51a2899153f2d2755ddac409cafc8f', 'chance'],
  ['Protection', 'Désenvoûtement, purification', '1200x/42/f4/79/42f479b2358cd61ae732fe930435204b', 'protection'],
  ['Amour', "Retour d'affection, séduction", '1200x/2f/c8/22/2fc8229cfd19ebf6a267ca351db0a11a', 'amour'],
  ['Divination', 'Tarot, intuition', '1200x/2f/6a/75/2f6a755c5f92d23d2b6587932fce0e12', 'tarot'],
];

export const Accueil: React.FC<{ meilleures: Produit[]; nouveautes: Produit[]; tous: Produit[] }> = ({ meilleures, nouveautes, tous }) => (
  <>
    <section className="hero">
      <img src="https://images.unsplash.com/photo-1551690935-a9e6f0a7e788?w=1600&q=70" alt="" />
      <div>
        <h1>Encens, lotions et bougies pour vos rituels</h1>
        <p>Boutique à Agla Les Pylônes, Bénin. Paiement Mobile Money.</p>
        <a className="btn" href="#/nouveautes">Voir les produits</a>
      </div>
    </section>
    <section className="sec">
      <div className="head"><h2>Nos univers</h2></div>
      <div className="needs">
        {UNIVERS.map(([nom, sous, img, q]) => (
          <a className="need" key={nom} href={`#/recherche/${q}`}>
            <img src={`https://i.pinimg.com/${img}.jpg`} alt="" /><b>{nom}</b><span>{sous}</span>
          </a>
        ))}
      </div>
    </section>
    <section className="sec">
      <div className="head"><h2>Meilleures ventes</h2><a href="#/top">Tout voir</a></div>
      <div className="grille">{meilleures.map((p) => <Carte key={p.id} p={p} />)}</div>
    </section>
    <section className="sec">
      <div className="head"><h2>Nos nouveautés</h2><a href="#/nouveautes">Tout voir</a></div>
      <div className="grille">{nouveautes.map((p) => <Carte key={p.id} p={p} />)}</div>
    </section>
    <Liste titre="Nos produits" produits={tous} />
  </>
);

export const Liste: React.FC<{ titre: string; produits: Produit[]; sous?: Rayon[] }> = ({ titre, produits, sous = [] }) => {
  const [limite, setLimite] = useState(48);
  return (
    <section className="sec">
      <div className="head"><h2>{titre}</h2><span className="rayon">{produits.length} produit{produits.length > 1 ? 's' : ''}</span></div>
      {sous.length > 0 && <div className="puces">{sous.map((r) => <a key={r.slug} href={`#/rayon/${r.slug}`}>{r.nom}</a>)}</div>}
      {produits.length === 0 && <p>Aucun produit trouvé. Essayez un autre mot ou écrivez-nous sur WhatsApp.</p>}
      <div className="grille">{produits.slice(0, limite).map((p) => <Carte key={p.id} p={p} />)}</div>
      {produits.length > limite && <p className="plus"><button className="btn" onClick={() => setLimite(limite + 48)}>Voir plus</button></p>}
    </section>
  );
};

export const Fiche: React.FC<{ p: Produit; onAjouter: (p: Produit, format: string) => void }> = ({ p, onAjouter }) => {
  const [i, setI] = useState(0);
  const o = p.offres[i] ?? p.offres[0];
  return (
  <section>
    <p className="crumb"><a href="#/">Accueil</a> / <a href={`#/rayon/${p.rayons.at(-1)}`}>{p.rayon}</a></p>
    <div className="prod">
      <div className="shot"><img src={p.photo} alt={p.nom} /></div>
      <div>
        <h1>{p.nom}</h1>
        <p className="rayon">Référence {p.ref}</p>
        {p.offres.length > 1 ? (
          <fieldset className="formats"><legend>Format</legend>
            {p.offres.map((x, k) => <label key={x.format}><input type="radio" name="format" checked={k === i} onChange={() => setI(k)} />{x.format}</label>)}
          </fieldset>
        ) : o.format && <p className="rayon">Format : {o.format}</p>}
        <p className="prix">{o.prix !== null && `${fcfa(o.prix)} · `}{o.stock ? 'En stock' : 'Rupture'}</p>
        <div className="actions">
          <button className="btn" disabled={!o.stock} onClick={() => onAjouter(p, o.format)}>Ajouter au panier</button>
          {o.stock && <a className="btn wa" target="_blank" rel="noopener" href={whatsapp(messageProduit(p, o))}>Commander sur WhatsApp</a>}
        </div>
        <p className="note">{RETOURS}</p>
        <dl>
          {p.description && <><dt>Description</dt><dd>{p.description}</dd></>}
          <dt>Livraison</dt><dd>Retrait à Agla Les Pylônes ou livraison. Paiement Mobile Money.</dd>
        </dl>
      </div>
    </div>
  </section>
  );
};
