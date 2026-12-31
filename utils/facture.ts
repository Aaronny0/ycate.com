// Règles des factures, partagées entre le serveur et le tableau de bord.
export interface LigneFacture { nom: string; ref: string; format: string; q: number; prix: number }
export const PAIEMENTS = ['Mobile Money', 'Espèces', 'Carte'] as const;
export interface Saisie { client_nom: string; client_tel: string; client_adresse: string; lignes: LigneFacture[]; livraison: number; paiement: string; paye: boolean }
export interface Facture extends Saisie { id: number; annee: number; seq: number; total: number; annulee: boolean; creee: string }

const texte = (v: unknown, max: number) => typeof v === 'string' && v.length <= max;
const entier = (v: unknown, min: number, max: number) => Number.isInteger(v) && (v as number) >= min && (v as number) <= max;

/** null si la saisie est invalide ; ne garde que les champs connus. */
export const lireSaisie = (v: any): Saisie | null => {
  if (!v || !texte(v.client_nom, 120) || !v.client_nom.trim() || !texte(v.client_tel, 40) || !texte(v.client_adresse, 200)) return null;
  if (!Array.isArray(v.lignes) || v.lignes.length < 1 || v.lignes.length > 100) return null;
  const bonnes = v.lignes.every((l: any) => l && texte(l.nom, 200) && l.nom.trim() && texte(l.ref, 60) && texte(l.format, 40) && entier(l.q, 1, 999) && entier(l.prix, 1, 100_000_000));
  if (!bonnes || !entier(v.livraison, 0, 100_000_000) || !PAIEMENTS.includes(v.paiement) || typeof v.paye !== 'boolean') return null;
  return {
    client_nom: v.client_nom.trim(), client_tel: v.client_tel.trim(), client_adresse: v.client_adresse.trim(),
    lignes: v.lignes.map((l: LigneFacture) => ({ nom: l.nom, ref: l.ref, format: l.format, q: l.q, prix: l.prix })),
    livraison: v.livraison, paiement: v.paiement, paye: v.paye,
  };
};

export const totalFacture = (s: Pick<Saisie, 'lignes' | 'livraison'>) => s.lignes.reduce((n, l) => n + l.q * l.prix, s.livraison);
export const numero = (f: { annee: number; seq: number }) => `${f.annee}-${String(f.seq).padStart(4, '0')}`;
// le Bénin est à UTC+1 toute l'année
export const jourBenin = (d: string | Date) => new Date(new Date(d).getTime() + 3_600_000).toISOString().slice(0, 10);

/** Recettes de chacun des n derniers jours, du plus ancien à aujourd'hui. */
export const parJour = (factures: Facture[], n: number, maintenant = new Date()) => {
  const sommes = new Map<string, number>();
  factures.filter((f) => f.paye && !f.annulee).forEach((f) => sommes.set(jourBenin(f.creee), (sommes.get(jourBenin(f.creee)) ?? 0) + f.total));
  return Array.from({ length: n }, (_, i) => {
    const jour = jourBenin(new Date(maintenant.getTime() - (n - 1 - i) * 86_400_000));
    return { jour, total: sommes.get(jour) ?? 0 };
  });
};

/** Recettes = factures payées et non annulées. */
export const recettes = (factures: Facture[], maintenant = new Date()) => {
  const jour = jourBenin(maintenant);
  const bonnes = factures.filter((f) => !f.annulee);
  const payees = bonnes.filter((f) => f.paye);
  const somme = (l: Facture[]) => l.reduce((n, f) => n + f.total, 0);
  const depuis = (debut: string) => somme(payees.filter((f) => jourBenin(f.creee).startsWith(debut)));
  const vendus = new Map<string, number>();
  payees.forEach((f) => f.lignes.forEach((l) => { const cle = `${l.nom}${l.format ? ` ${l.format}` : ''}`; vendus.set(cle, (vendus.get(cle) ?? 0) + l.q); }));
  return {
    jour: depuis(jour), mois: depuis(jour.slice(0, 7)), annee: depuis(jour.slice(0, 4)), total: somme(payees),
    impaye: somme(bonnes.filter((f) => !f.paye)),
    meilleurs: [...vendus].sort((a, b) => b[1] - a[1]).slice(0, 10),
  };
};
