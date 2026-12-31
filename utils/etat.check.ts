// node utils/etat.check.ts  (depuis la racine du projet)
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { agir, fixerPrix, lireEtat, publies, vide } from './etat.ts';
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

const neuf = { ...p(1800000000000), nom: 'Neuf', photo: '/images/1800000000000.jpg' };
assert.ok(lireEtat({ ...vide(), ajouts: [neuf] }));
assert.equal(lireEtat({ ...vide(), ajouts: [{ ...neuf, photo: 'javascript:x' }] }), null);
assert.deepEqual(publies([p(1)], { ...vide(), ajouts: [neuf] }).map((x) => x.id), [neuf.id, 1]);
assert.ok(lireEtat({ archives: [], supprimes: [], ruptures: [], prix: {} }), 'ancien fichier sans ajouts');

// la fonction serveur, avec un faux GitHub
const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { POST } = await vite.ssrLoadModule('/api/admin.ts');
const appel = (corps: object) => POST(new Request('http://x/api/admin', { method: 'POST', body: JSON.stringify(corps) }));
assert.equal((await appel({})).status, 503);
process.env.ADMIN_PASSWORD = 'un-long-mot-de-passe';
process.env.GITHUB_TOKEN = 'faux';
let ecrit = '';
globalThis.fetch = (async (_u: unknown, o?: RequestInit) => {
  if (o?.method === 'PUT') { ecrit = Buffer.from(JSON.parse(String(o.body)).content, 'base64').toString(); return Response.json({ content: { sha: 'b' } }); }
  return Response.json({ content: Buffer.from(JSON.stringify(vide())).toString('base64'), sha: 'a' });
}) as typeof fetch;
assert.equal((await appel({ motdepasse: 'non' })).status, 401);
assert.equal((await appel({ etat: vide() })).status, 401);
assert.equal(ecrit, '');
const bon = 'un-long-mot-de-passe';
assert.deepEqual(await (await appel({ motdepasse: bon })).json(), { etat: vide(), sha: 'a' });
assert.equal((await appel({ motdepasse: bon, etat: { pirate: 1 } })).status, 400);
assert.deepEqual(await (await appel({ motdepasse: bon, etat: e, sha: 'a' })).json(), { sha: 'b' });
assert.deepEqual(JSON.parse(ecrit), e);
assert.equal((await appel({ motdepasse: bon, image: Buffer.from('<svg>').toString('base64') })).status, 400);
assert.match((await (await appel({ motdepasse: bon, image: Buffer.from([0xff, 0xd8, 0xff, 0xe0, 0]).toString('base64') })).json()).photo, /^\/images\/\d+\.jpg$/);
await vite.close();
console.log('ok');
