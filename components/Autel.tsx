// L'accueil du tableau de bord : la lune, la recette du jour, le ciel des ventes et ce qui reste à faire.
import React from 'react';
import { numero, parJour, recettes, type Facture } from '../utils/facture';
import { lune, traceLune } from '../utils/lune';
import { fcfa } from '../utils/shop';

export interface Tache { nombre: number; texte: string; aller: () => void }

const Ciel: React.FC<{ factures: Facture[] }> = ({ factures }) => {
  const jours = parJour(factures, 30);
  const max = Math.max(1, ...jours.map((j) => j.total));
  const points = jours.map((j, i) => ({ ...j, x: 12 + i * (576 / 29), y: 150 - (j.total / max) * 128 }));
  const meilleur = points.reduce((a, b) => (b.total > a.total ? b : a));
  const somme = jours.reduce((n, j) => n + j.total, 0);
  const court = (d: string) => d.split('-').reverse().slice(0, 2).join('/');
  return (
    <section className="ciel" aria-labelledby="ciel-titre">
      <div className="head"><h2 id="ciel-titre">Ton ciel des 30 derniers jours</h2><b>{fcfa(somme)}</b></div>
      <svg viewBox="0 0 600 156" role="img" aria-label={`Recettes par jour sur 30 jours, total ${fcfa(somme)}${somme ? `, meilleur jour le ${court(meilleur.jour)} avec ${fcfa(meilleur.total)}` : ''}`}>
        <line x1="0" y1="150" x2="600" y2="150" className="horizon" />
        <polyline className="fil" points={points.map((p) => `${p.x},${p.y}`).join(' ')} />
        {points.map((p) => (
          <g key={p.jour} transform={`translate(${p.x} ${p.y})`}>
            <title>{`${court(p.jour)} : ${fcfa(p.total)}`}</title>
            <circle r="9" fill="transparent" />
            {p.total ? <path className="etoile" d="M0 -7 L1.8 -1.8 7 0 1.8 1.8 0 7 -1.8 1.8 -7 0 -1.8 -1.8Z" /> : <circle r="1.6" className="poussiere" />}
          </g>
        ))}
      </svg>
      <div className="bornes"><span>{court(points[0].jour)}</span><span>Aujourd'hui</span></div>
      <p>{somme ? `Meilleur jour : ${court(meilleur.jour)}, ${fcfa(meilleur.total)}.` : 'Le ciel est encore vide : ta première facture payée allumera une étoile.'}</p>
    </section>
  );
};

export const Autel: React.FC<{ factures: Facture[]; taches: Tache[]; publies: number; onFacture: () => void; onVoir: (f: Facture) => void }> = ({ factures, taches, publies, onFacture, onVoir }) => {
  const r = recettes(factures);
  const l = lune();
  const aFaire = taches.filter((t) => t.nombre > 0);
  return (
    <>
      <section className="autel">
        <div>
          <p className="quand">{new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Africa/Porto-Novo' })}</p>
          <p className="encaisse">{fcfa(r.jour)}</p>
          <p>encaissés aujourd'hui · <span className="entier">{fcfa(r.mois)} ce mois</span></p>
          <button onClick={onFacture}>Nouvelle facture</button>
        </div>
        <figure>
          <svg viewBox="-52 -52 104 104" role="img" aria-label={l.nom}>
            <circle r="50" className="orbite" />
            <circle r="40" className="ombre" />
            <path d={traceLune(l.part, 40)} className="clair" />
          </svg>
          <figcaption>{l.nom}<small>éclairée à {Math.round(l.eclairee * 100)} %</small></figcaption>
        </figure>
      </section>

      <Ciel factures={factures} />

      <div className="deuxcol">
        <section>
          <h2>À faire</h2>
          {!aFaire.length && <p>Tout est en ordre.</p>}
          {aFaire.map((t) => (
            <button className="tache" key={t.texte} onClick={t.aller}><b>{t.nombre}</b><span>{t.texte}</span><i aria-hidden="true">→</i></button>
          ))}
          <p className="note">{publies} produits en boutique.</p>
        </section>
        <section>
          <h2>Dernières factures</h2>
          {!factures.length && <p>Aucune facture pour l'instant.</p>}
          {factures.slice(0, 5).map((f) => (
            <button className="tache" key={f.id} onClick={() => onVoir(f)}><span>{f.client_nom}<small>{numero(f)}{f.annulee ? ' · annulée' : f.paye ? '' : ' · à payer'}</small></span><i>{fcfa(f.total)}</i></button>
          ))}
        </section>
      </div>
    </>
  );
};
