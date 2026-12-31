// Seul point d'écriture : vérifie le mot de passe puis lit ou écrit public/etat.json sur GitHub.
// Réglages à créer dans Vercel : ADMIN_PASSWORD (12 caractères au moins) et GITHUB_TOKEN.
import { createHash, timingSafeEqual } from 'node:crypto';
import { lireEtat, vide } from '../utils/etat.js';

const DEPOT = 'https://api.github.com/repos/Aaronny0/ycate.com/contents/public/';
const FICHIER = `${DEPOT}etat.json`;
const empreinte = (s: string) => createHash('sha256').update(s).digest();
const rep = (status: number, corps: object) => Response.json(corps, { status, headers: { 'Cache-Control': 'no-store' } });

export async function POST(requete: Request): Promise<Response> {
  const { ADMIN_PASSWORD: secret, GITHUB_TOKEN: token } = process.env;
  if (!secret || secret.length < 12 || !token) return rep(503, { erreur: 'Tableau de bord pas encore configuré dans Vercel.' });
  const texte = await requete.text();
  if (texte.length > 500_000) return rep(413, { erreur: 'Envoi trop gros.' });
  let corps: { motdepasse?: unknown; etat?: unknown; sha?: unknown; image?: unknown };
  try { corps = JSON.parse(texte) ?? {}; } catch { return rep(400, { erreur: 'Demande illisible.' }); }
  if (typeof corps.motdepasse !== 'string' || !timingSafeEqual(empreinte(corps.motdepasse), empreinte(secret))) {
    // shortcut: simple délai contre les essais en rafale ; ajouter une règle de pare-feu Vercel si le site est visé.
    await new Promise((r) => setTimeout(r, 1000));
    return rep(401, { erreur: 'Mot de passe incorrect.' });
  }

  const entetes = { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'User-Agent': 'boutique-admin' };
  if (corps.image !== undefined) {
    const octets = typeof corps.image === 'string' ? Buffer.from(corps.image, 'base64') : Buffer.alloc(0);
    // seul un vrai JPEG est accepté (le tableau de bord convertit avant l'envoi)
    if (octets.length < 4 || octets.readUIntBE(0, 3) !== 0xffd8ff) return rep(400, { erreur: 'Image refusée.' });
    const nom = `${Date.now()}.jpg`;
    const r = await fetch(`${DEPOT}images/${nom}`, {
      method: 'PUT', headers: entetes,
      body: JSON.stringify({ message: 'Tableau de bord : nouvelle image', content: octets.toString('base64'), branch: 'main' }),
    });
    return r.ok ? rep(200, { photo: `/images/${nom}` }) : rep(502, { erreur: `GitHub a refusé l'image (${r.status}).` });
  }

  if (corps.etat === undefined) {
    const r = await fetch(`${FICHIER}?ref=main`, { headers: entetes, cache: 'no-store' });
    if (r.status === 404) return rep(200, { etat: vide(), sha: null });
    if (!r.ok) return rep(502, { erreur: `GitHub a refusé la lecture (${r.status}).` });
    const f = await r.json() as { content: string; sha: string };
    let etat = null;
    try { etat = lireEtat(JSON.parse(Buffer.from(f.content, 'base64').toString('utf8'))); } catch { /* traité juste après */ }
    // ne jamais repartir de zéro sur un fichier abîmé : on l'écraserait
    return etat ? rep(200, { etat, sha: f.sha }) : rep(500, { erreur: 'etat.json est abîmé : à corriger sur GitHub.' });
  }

  const etat = lireEtat(corps.etat);
  if (!etat) return rep(400, { erreur: 'Données refusées.' });
  const r = await fetch(FICHIER, {
    method: 'PUT',
    headers: entetes,
    body: JSON.stringify({
      message: 'Tableau de bord : mise à jour des produits',
      content: Buffer.from(JSON.stringify(etat)).toString('base64'),
      sha: typeof corps.sha === 'string' ? corps.sha : undefined,
      branch: 'main',
    }),
  });
  if (r.status === 409 || r.status === 422) return rep(409, { erreur: 'Le fichier a changé ailleurs. Rechargez la page puis recommencez.' });
  if (!r.ok) return rep(502, { erreur: `GitHub a refusé l'enregistrement (${r.status}).` });
  return rep(200, { sha: (await r.json() as { content: { sha: string } }).content.sha });
}
