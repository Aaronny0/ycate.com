// node utils/etat.check.ts  (depuis la racine du projet)
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { agir, fixerPrix, lireEtat, publies, vide } from './etat.ts';
import { jourBenin, lireSaisie, numero, parJour, recettes, totalFacture, type Facture } from './facture.ts';
import { lune } from './lune.ts';
import type { Produit } from './shop.ts';

const p = (id: number): Produit => ({ id, ref: '', nom: '', photo: '', description: '', rayon: '', rayons: [], offres: [{ format: '', prix: null, stock: true }] });
let e = agir(vide(), 'depublier', [1, 2]);
assert.deepEqual(publies([p(1), p(2), p(3)], e).map((x) => x.id), [3]);
assert.deepEqual(agir(e, 'publier', [1]).archives, [2]);
assert.deepEqual(agir(e, 'supprimer', [1, 3]).supprimes, [1], 'un produit publié ne se supprime pas');
assert.equal(publies([p(3)], agir(e, 'rupture', [3]))[0].offres[0].stock, false);
e = fixerPrix(vide(), 3, '', 2500);
assert.equal(publies([p(3)], e)[0].offres[0].prix, 2500);
assert.deepEqual(fixerPrix(e, 3, '', null), vide());
assert.deepEqual(lireEtat(e), e);
for (const faux of [null, [], {}, { ...vide(), archives: ['1'] }, { ...vide(), prix: { 1: { '': -5 } } }, { ...vide(), prix: { x: {} } }]) assert.equal(lireEtat(faux), null);

const neuf = { ...p(1800000000000), nom: 'Neuf', photo: '/api/image?id=1' };
assert.ok(lireEtat({ ...vide(), ajouts: [neuf] }));
assert.equal(lireEtat({ ...vide(), ajouts: [{ ...neuf, photo: 'javascript:x' }] }), null);
assert.deepEqual(publies([p(1)], { ...vide(), ajouts: [neuf] }).map((x) => x.id), [neuf.id, 1]);
assert.ok(lireEtat({ archives: [], supprimes: [], ruptures: [], prix: {} }), 'ancien fichier sans ajouts');

// factures
const saisie = { client_nom: ' Awa ', client_tel: '', client_adresse: '', lignes: [{ nom: 'Encens', ref: '', format: '', q: 2, prix: 1500 }], livraison: 500, paiement: 'Espèces', paye: true };
assert.equal(lireSaisie(saisie)?.client_nom, 'Awa');
assert.equal(totalFacture(saisie), 3500);
for (const faux of [{ ...saisie, client_nom: ' ' }, { ...saisie, lignes: [] }, { ...saisie, lignes: [{ ...saisie.lignes[0], prix: 0 }] }, { ...saisie, paiement: 'Troc' }]) assert.equal(lireSaisie(faux), null);
const fa = (id: number, x: object): Facture => ({ ...saisie, id, annee: 2026, seq: id, total: 3500, annulee: false, creee: '2026-03-10T10:00:00Z', ...x });
const r = recettes([fa(1, {}), fa(2, { paye: false }), fa(3, { annulee: true }), fa(4, { creee: '2025-12-31T23:30:00Z' })], new Date('2026-03-10T12:00:00Z'));
assert.deepEqual([r.jour, r.mois, r.annee, r.total, r.impaye], [3500, 3500, 7000, 7000, 3500]);
assert.equal(numero({ annee: 2026, seq: 7 }), '2026-0007');
assert.equal(jourBenin('2025-12-31T23:30:00Z'), '2026-01-01');

const j = parJour([fa(1, {}), fa(2, { paye: false })], 3, new Date('2026-03-11T12:00:00Z'));
assert.deepEqual(j.map((x) => [x.jour, x.total]), [['2026-03-09', 0], ['2026-03-10', 3500], ['2026-03-11', 0]]);
assert.equal(lune(new Date('2026-01-03T10:03:00Z')).nom, 'Pleine lune');
assert.equal(lune(new Date('2026-01-18T19:52:00Z')).nom, 'Nouvelle lune');

// les fonctions serveur, avec une fausse base
const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { base } = await vite.ssrLoadModule('/api/_db.ts');
const { POST } = await vite.ssrLoadModule('/api/admin.ts');
const boutique = await vite.ssrLoadModule('/api/boutique.ts');
const appel = (corps: object) => POST(new Request('http://x/api/admin', { method: 'POST', body: JSON.stringify(corps) }));
delete process.env.DATABASE_URL; delete process.env.POSTGRES_URL;
assert.equal((await appel({})).status, 503);
assert.deepEqual(await (await boutique.GET()).json(), vide());
const bon = 'un-long-mot-de-passe';
process.env.ADMIN_PASSWORD = bon;
const vues: [string, unknown[]][] = [];
let conflits = 1;
base.requete = async (sql: string, v: unknown[] = []) => {
  vues.push([sql, v]);
  if (sql.startsWith('INSERT INTO factures')) {
    if (conflits-- > 0) throw Object.assign(new Error(), { code: '23505' });
    return [{ id: 1, total: String(v[6]) }];
  }
  if (sql.startsWith('INSERT INTO etat')) return v[1] === 0 ? [{ version: 1 }] : [];
  if (sql.startsWith('INSERT INTO images')) return [{ id: 9 }];
  return [];
};
assert.equal((await appel({ motdepasse: 'non', action: 'lire' })).status, 401);
assert.equal(vues.length, 0, 'rien ne touche la base sans mot de passe');
assert.equal((await appel({ motdepasse: bon, action: 'toString' })).status, 400);
assert.deepEqual(await (await appel({ motdepasse: bon, action: 'lire' })).json(), { etat: vide(), version: 0, factures: [], signature: null });
assert.deepEqual(await (await appel({ motdepasse: bon, action: 'etat', etat: e, version: 0 })).json(), { version: 1 });
assert.equal((await appel({ motdepasse: bon, action: 'etat', etat: e, version: 5 })).status, 409);
assert.equal((await appel({ motdepasse: bon, action: 'etat', etat: { pirate: 1 }, version: 0 })).status, 400);
assert.equal((await appel({ motdepasse: bon, action: 'image', image: Buffer.from('<svg>').toString('base64') })).status, 400);
assert.deepEqual(await (await appel({ motdepasse: bon, action: 'image', image: Buffer.from([0xff, 0xd8, 0xff, 0xe0]).toString('base64') })).json(), { photo: '/api/image?id=9' });
assert.equal((await appel({ motdepasse: bon, action: 'signature', signature: 'javascript:x' })).status, 400);
assert.equal((await appel({ motdepasse: bon, action: 'facture', facture: {} })).status, 400);
assert.equal((await (await appel({ motdepasse: bon, action: 'facture', facture: saisie })).json()).facture.total, 3500);
assert.equal((await appel({ motdepasse: bon, action: 'statut', id: 1, statut: 'effacee' })).status, 400);
await vite.close();
console.log('ok');
