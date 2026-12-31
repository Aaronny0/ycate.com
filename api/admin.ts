// Seul point d'écriture, protégé par le mot de passe.
// Réglages Vercel : ADMIN_PASSWORD (12 caractères au moins) et DATABASE_URL (ajouté par l'intégration Neon).
import { createHash, timingSafeEqual } from 'node:crypto';
import { lireEtat, vide } from '../utils/etat.js';
import { jourBenin, lireSaisie, totalFacture } from '../utils/facture.js';
import { configuree, creerTables, q } from './_db.js';

const empreinte = (s: string) => createHash('sha256').update(s).digest();
const rep = (status: number, corps: object) => Response.json(corps, { status, headers: { 'Cache-Control': 'no-store' } });
const COLONNES = 'id, annee, seq, creee, client_nom, client_tel, client_adresse, lignes, livraison, total, paiement, paye, annulee';
// bigint arrive en texte
const facture = (f: any) => ({ ...f, total: Number(f.total) });

const actions: Record<string, (c: any) => Promise<Response>> = {
  async lire() {
    await creerTables();
    const [e] = await q('SELECT donnees, version FROM etat WHERE id = 1');
    const etat = e ? lireEtat(e.donnees) : vide();
    // ne jamais repartir de zéro sur des données abîmées : on les écraserait
    if (!etat) return rep(500, { erreur: 'Les données des produits sont abîmées dans la base.' });
    const factures = await q(`SELECT ${COLONNES} FROM factures ORDER BY id DESC`);
    const [s] = await q("SELECT valeur FROM reglages WHERE cle = 'signature'");
    return rep(200, { etat, version: e?.version ?? 0, factures: factures.map(facture), signature: s?.valeur ?? null });
  },
  async etat(c) {
    const etat = lireEtat(c.etat);
    if (!etat || !Number.isInteger(c.version)) return rep(400, { erreur: 'Données refusées.' });
    // n'écrit que si personne n'a enregistré depuis notre lecture
    const [r] = await q(`INSERT INTO etat (id, donnees, version) VALUES (1, $1, 1)
      ON CONFLICT (id) DO UPDATE SET donnees = $1, version = etat.version + 1 WHERE etat.version = $2 RETURNING version`, [JSON.stringify(etat), c.version]);
    return r ? rep(200, { version: r.version }) : rep(409, { erreur: 'Modifié ailleurs entre-temps. Rechargez la page puis recommencez.' });
  },
  async image(c) {
    const octets = typeof c.image === 'string' ? Buffer.from(c.image, 'base64') : Buffer.alloc(0);
    // seul un vrai JPEG est accepté (le tableau de bord convertit avant l'envoi)
    if (octets.length < 4 || octets.readUIntBE(0, 3) !== 0xffd8ff) return rep(400, { erreur: 'Image refusée.' });
    const [r] = await q('INSERT INTO images (octets) VALUES ($1) RETURNING id', [octets.toString('base64')]);
    return rep(200, { photo: `/api/image?id=${r.id}` });
  },
  async signature(c) {
    if (c.signature === null) { await q("DELETE FROM reglages WHERE cle = 'signature'"); return rep(200, {}); }
    if (typeof c.signature !== 'string' || !/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(c.signature)) return rep(400, { erreur: 'Signature refusée.' });
    await q("INSERT INTO reglages (cle, valeur) VALUES ('signature', $1) ON CONFLICT (cle) DO UPDATE SET valeur = $1", [c.signature]);
    return rep(200, {});
  },
  async facture(c) {
    const s = lireSaisie(c.facture);
    if (!s) return rep(400, { erreur: 'Facture incomplète : nom du client, quantités et prix sont obligatoires.' });
    const annee = Number(jourBenin(new Date()).slice(0, 4));
    for (let essai = 0; ; essai++) {
      try {
        const [f] = await q(`INSERT INTO factures (annee, seq, client_nom, client_tel, client_adresse, lignes, livraison, total, paiement, paye)
          SELECT $1, COALESCE(MAX(seq), 0) + 1, $2, $3, $4, $5, $6, $7, $8, $9 FROM factures WHERE annee = $1 RETURNING ${COLONNES}`,
          [annee, s.client_nom, s.client_tel, s.client_adresse, JSON.stringify(s.lignes), s.livraison, totalFacture(s), s.paiement, s.paye]);
        return rep(200, { facture: facture(f) });
      } catch (e) {
        // deux factures au même instant : le numéro est pris, on recommence
        if ((e as { code?: string }).code !== '23505' || essai >= 3) throw e;
      }
    }
  },
  // une facture ne s'efface jamais : on la marque payée ou annulée
  async statut(c) {
    if (!Number.isInteger(c.id) || !['payee', 'annulee'].includes(c.statut)) return rep(400, { erreur: 'Demande refusée.' });
    const colonne = c.statut === 'payee' ? 'paye' : 'annulee';
    const [f] = await q(`UPDATE factures SET ${colonne} = true WHERE id = $1 RETURNING ${COLONNES}`, [c.id]);
    return f ? rep(200, { facture: facture(f) }) : rep(404, { erreur: 'Facture introuvable.' });
  },
};

export async function POST(requete: Request): Promise<Response> {
  const secret = process.env.ADMIN_PASSWORD;
  if (!secret || secret.length < 12 || !configuree()) return rep(503, { erreur: 'Tableau de bord pas encore configuré dans Vercel.' });
  const texte = await requete.text();
  if (texte.length > 500_000) return rep(413, { erreur: 'Envoi trop gros.' });
  let corps: any;
  try { corps = JSON.parse(texte) ?? {}; } catch { return rep(400, { erreur: 'Demande illisible.' }); }
  if (typeof corps.motdepasse !== 'string' || !timingSafeEqual(empreinte(corps.motdepasse), empreinte(secret))) {
    // shortcut: simple délai contre les essais en rafale ; ajouter une règle de pare-feu Vercel si le site est visé.
    await new Promise((r) => setTimeout(r, 1000));
    return rep(401, { erreur: 'Mot de passe incorrect.' });
  }
  if (!Object.hasOwn(actions, corps.action)) return rep(400, { erreur: 'Action inconnue.' });
  try {
    return await actions[corps.action](corps);
  } catch (e) {
    console.error(e);
    return rep(502, { erreur: 'La base de données ne répond pas. Réessayez.' });
  }
}
