export interface Offre { format: string; prix: number | null; stock: boolean }
export interface Produit { id: number; ref: string; nom: string; photo: string; description: string; rayon: string; rayons: string[]; offres: Offre[] }
export interface Rayon { nom: string; slug: string; sous: Rayon[] }
export interface Catalogue { menu: { nom: string; rayons: Rayon[] }[]; produits: Produit[] }
export interface Ligne { id: number; ref: string; nom: string; photo: string; format: string; q: number }
export type LignePrix = Ligne & { prix: number | null };

export const WHATSAPP = '22995458386';
export const whatsapp = (texte?: string) => `https://wa.me/${WHATSAPP}${texte ? `?text=${encodeURIComponent(texte)}` : ''}`;
export const RETOURS = 'Les produits achetés ne sont ni remboursés ni repris. Contrôlez bien votre produit à la réception.';
export const fcfa = (n: number) => `${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ')} FCFA`;
const detail = (l: { nom: string; ref: string; format?: string }) => `${l.nom}${l.format ? ` ${l.format}` : ''} (réf. ${l.ref})`;
export const messageProduit = (p: { nom: string; ref: string }, o?: Offre) =>
  `Bonjour, je souhaite commander : ${detail({ ...p, format: o?.format })}${o?.prix ? ` à ${fcfa(o.prix)}` : ''}\n${RETOURS}`;
export const total = (lignes: LignePrix[]) => lignes.every((l) => l.prix !== null) ? lignes.reduce((n, l) => n + l.prix! * l.q, 0) : null;
export const messagePanier = (lignes: LignePrix[]) => {
  const t = total(lignes);
  return ['Bonjour, je souhaite commander :',
    ...lignes.map((l) => `- ${l.q} × ${detail(l)}${l.prix !== null ? ` : ${fcfa(l.prix)} l'unité, ${fcfa(l.prix * l.q)}` : ''}`),
    t !== null ? `Total : ${fcfa(t)}` : 'Total à confirmer', RETOURS].join('\n');
};

const simple = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
export const chercher = (produits: Produit[], texte: string) => {
  const mots = simple(texte).split(/\s+/).filter(Boolean);
  if (!mots.length) return [];
  return produits.filter((p) => { const cible = simple(`${p.nom} ${p.ref} ${p.rayon}`); return mots.every((m) => cible.includes(m)); });
};

export const memeLigne = (a: { id: number; format: string }, b: { id: number; format: string }) => a.id === b.id && a.format === b.format;
export const changer = (lignes: Ligne[], cible: Ligne, q: number): Ligne[] =>
  lignes.map((l) => (memeLigne(l, cible) ? { ...l, q: Math.min(999, Math.max(1, Math.floor(q) || 1)) } : l));
export const ajouter = (lignes: Ligne[], p: Produit, format: string): Ligne[] => {
  const nouvelle = { id: p.id, ref: p.ref, nom: p.nom, photo: p.photo, format, q: 1 };
  const deja = lignes.find((l) => memeLigne(l, nouvelle));
  return deja ? changer(lignes, deja, deja.q + 1) : [...lignes, nouvelle];
};

// le stockage du navigateur peut contenir n'importe quoi
export const lirePanier = (brut: string | null): Ligne[] => {
  try {
    const v = JSON.parse(brut ?? '[]');
    return Array.isArray(v)
      ? v.filter((l) => l && Number.isInteger(l.id) && Number.isInteger(l.q) && l.q > 0 && typeof l.nom === 'string').map((l) => ({ ...l, format: typeof l.format === 'string' ? l.format : '' }))
      : [];
  } catch { return []; }
};
