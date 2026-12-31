// Phase de la lune (lunaison moyenne, juste à moins d'un jour près : suffisant pour l'affichage).
const LUNAISON = 29.530588853;
const NOUVELLE_LUNE = Date.UTC(2000, 0, 6, 18, 14);
const NOMS = ['Nouvelle lune', 'Premier croissant', 'Premier quartier', 'Lune gibbeuse croissante', 'Pleine lune', 'Lune gibbeuse décroissante', 'Dernier quartier', 'Dernier croissant'];

export const lune = (d = new Date()) => {
  const part = ((((d.getTime() - NOUVELLE_LUNE) / 86_400_000 / LUNAISON) % 1) + 1) % 1; // 0 = nouvelle, 0.5 = pleine
  return { part, nom: NOMS[Math.round(part * 8) % 8], eclairee: (1 - Math.cos(2 * Math.PI * part)) / 2 };
};

/** Contour de la partie éclairée, dans un disque de rayon r centré en 0 (hémisphère nord). */
export const traceLune = (part: number, r: number) => {
  const croissante = part < 0.5;
  const k = Math.cos(2 * Math.PI * part); // demi-largeur du terminateur
  const bord = croissante ? 1 : 0;
  const terminateur = (k > 0) === croissante ? 0 : 1;
  return `M0 ${-r} A${r} ${r} 0 0 ${bord} 0 ${r} A${Math.abs(k) * r} ${r} 0 0 ${terminateur} 0 ${-r}Z`;
};
