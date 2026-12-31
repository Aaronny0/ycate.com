// Ce que le tableau de bord change au catalogue, enregistré dans public/etat.json.
import type { Produit } from './shop';

export interface Etat { archives: number[]; supprimes: number[]; ruptures: number[]; prix: Record<string, Record<string, number>>; ajouts: Produit[] }
export const vide = (): Etat => ({ archives: [], supprimes: [], ruptures: [], prix: {}, ajouts: [] });

const objet = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);
const ids = (v: unknown): v is number[] => Array.isArray(v) && v.every((n) => Number.isInteger(n) && n > 0);
export const prixValide = (n: unknown): n is number => Number.isInteger(n) && (n as number) > 0 && (n as number) <= 100_000_000;

const texte = (v: unknown, max: number): v is string => typeof v === 'string' && v.length <= max;
const produit = (p: unknown) => objet(p) && Number.isInteger(p.id) && (p.id as number) > 0
  && texte(p.nom, 200) && !!p.nom && texte(p.ref, 60) && texte(p.description, 3000) && texte(p.rayon, 100)
  && texte(p.photo, 200) && /^\/api\/image\?id=\d+$/.test(p.photo)
  && Array.isArray(p.rayons) && p.rayons.every((r) => texte(r, 100))
  && Array.isArray(p.offres) && p.offres.length > 0 && p.offres.every((o) => objet(o) && texte(o.format, 40) && (o.prix === null || prixValide(o.prix)) && typeof o.stock === 'boolean');

/** null si la forme n'est pas exactement la bonne. */
export const lireEtat = (v: unknown): Etat | null => {
  if (!objet(v) || !ids(v.archives) || !ids(v.supprimes) || !ids(v.ruptures) || !objet(v.prix)) return null;
  const ajouts = v.ajouts ?? [];
  if (!Array.isArray(ajouts) || !ajouts.every(produit)) return null;
  const bon = Object.entries(v.prix).every(([id, f]) => /^\d+$/.test(id) && objet(f) && Object.values(f).every(prixValide));
  return bon ? { archives: v.archives, supprimes: v.supprimes, ruptures: v.ruptures, prix: v.prix as Etat['prix'], ajouts: ajouts as Produit[] } : null;
};

/** Prix et ruptures appliqués, sans retirer aucun produit. */
export const habiller = (produits: Produit[], e: Etat): Produit[] => {
  const rupture = new Set(e.ruptures);
  // les nouveautés ajoutées au tableau de bord passent devant le catalogue
  return [...e.ajouts, ...produits].map((p) => {
    const prix = e.prix[p.id];
    if (!prix && !rupture.has(p.id)) return p;
    return { ...p, offres: p.offres.map((o) => ({ ...o, prix: prix?.[o.format] ?? o.prix, stock: o.stock && !rupture.has(p.id) })) };
  });
};

/** Ce que la boutique montre au client. */
export const publies = (produits: Produit[], e: Etat) => {
  const caches = new Set([...e.archives, ...e.supprimes]);
  return habiller(produits, e).filter((p) => !caches.has(p.id));
};

export type Action = 'depublier' | 'publier' | 'rupture' | 'stock' | 'supprimer';
export const agir = (e: Etat, action: Action, choisis: number[]): Etat => {
  const set = new Set(choisis);
  const plus = (l: number[]) => [...new Set([...l, ...choisis])];
  const moins = (l: number[]) => l.filter((id) => !set.has(id));
  if (action === 'depublier') return { ...e, archives: plus(e.archives) };
  if (action === 'publier') return { ...e, archives: moins(e.archives) };
  if (action === 'rupture') return { ...e, ruptures: plus(e.ruptures) };
  if (action === 'stock') return { ...e, ruptures: moins(e.ruptures) };
  // on ne supprime que depuis l'archive
  const archives = new Set(e.archives);
  const vraiment = choisis.filter((id) => archives.has(id));
  return { ...e, archives: e.archives.filter((id) => !vraiment.includes(id)), supprimes: [...new Set([...e.supprimes, ...vraiment])] };
};

/** prix null : on revient au prix du catalogue. */
export const fixerPrix = (e: Etat, id: number, format: string, prix: number | null): Etat => {
  const formats = { ...e.prix[id] };
  if (prix === null) delete formats[format]; else formats[format] = prix;
  const tous = { ...e.prix, [id]: formats };
  if (!Object.keys(formats).length) delete tous[id];
  return { ...e, prix: tous };
};
