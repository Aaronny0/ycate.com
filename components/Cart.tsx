import React, { useEffect, useRef } from 'react';
import { fcfa, messagePanier, RETOURS, total, whatsapp, type Ligne, type LignePrix } from '../utils/shop';

interface Props { lignes: LignePrix[]; ouvert: boolean; onFermer: () => void; onRetirer: (l: Ligne) => void; onQuantite: (l: Ligne, q: number) => void }

export const Cart: React.FC<Props> = ({ lignes, ouvert, onFermer, onRetirer, onQuantite }) => {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => { if (ouvert) { if (!ref.current?.open) ref.current?.showModal(); } else ref.current?.close(); }, [ouvert]);
  const t = total(lignes);
  return (
    <dialog ref={ref} className="panier" aria-label="Panier" onClose={onFermer} onClick={(e) => { if (e.target === e.currentTarget) onFermer(); }}>
      <div className="head"><h2>Votre panier</h2><button className="fermer" aria-label="Fermer" onClick={onFermer}>×</button></div>
      {lignes.map((l) => (
        <div className="ligne" key={`${l.id}-${l.format}`}>
          <img src={l.photo} alt="" />
          <div>
            <a href={`#/produit/${l.id}`}>{l.nom}</a>
            <p className="rayon">{[l.format, l.ref && `réf. ${l.ref}`].filter(Boolean).join(' · ')}</p>
            <p>{l.prix !== null ? `${fcfa(l.prix)} × ${l.q} = ${fcfa(l.prix * l.q)}` : 'Prix à confirmer'}</p>
            <div className="qte">
              <button aria-label={`Diminuer la quantité de ${l.nom}`} disabled={l.q <= 1} onClick={() => onQuantite(l, l.q - 1)}>−</button>
              <input type="number" min={1} max={999} value={l.q} aria-label={`Quantité de ${l.nom}`} onChange={(e) => onQuantite(l, e.target.valueAsNumber)} />
              <button aria-label={`Augmenter la quantité de ${l.nom}`} onClick={() => onQuantite(l, l.q + 1)}>+</button>
            </div>
          </div>
          <button className="retirer" aria-label={`Retirer ${l.nom}`} onClick={() => onRetirer(l)}>×</button>
        </div>
      ))}
      {lignes.length === 0 ? <p>Votre panier est vide.</p> : <>
        <p className="total"><span>Total</span><span>{t !== null ? fcfa(t) : 'à confirmer'}</span></p>
        <p className="note">{RETOURS}</p>
        <a className="btn wa" target="_blank" rel="noopener" href={whatsapp(messagePanier(lignes))}>Commander sur WhatsApp</a>
      </>}
    </dialog>
  );
};
