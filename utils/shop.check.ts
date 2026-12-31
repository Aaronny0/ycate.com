// node utils/shop.check.ts
import assert from 'node:assert/strict';
import { ajouter, changer, chercher, fcfa, lirePanier, messagePanier, RETOURS, total, whatsapp, type Produit } from './shop.ts';

const p: Produit = { id: 1, ref: 'PAR169', nom: 'Parfum magique danda', photo: '', description: '', rayon: 'Parfum magique', rayons: [], offres: [] };
const deux = ajouter(ajouter([], p, '30 ml'), p, '30 ml');
assert.equal(deux.length, 1);
assert.equal(deux[0].q, 2);
assert.equal(ajouter(deux, p, '100 ml').length, 2);
assert.equal(changer(deux, deux[0], 0)[0].q, 1);
assert.equal(changer(deux, deux[0], NaN)[0].q, 1);
assert.equal(changer(deux, deux[0], 5000)[0].q, 999);
assert.equal(fcfa(1234567), '1 234 567 FCFA');
const paye = [{ ...deux[0], prix: 2500 }];
assert.equal(total(paye), 5000);
assert.equal(total([{ ...deux[0], prix: null }]), null);
assert.equal(messagePanier(paye), `Bonjour, je souhaite commander :\n- 2 × Parfum magique danda 30 ml (réf. PAR169) : 2 500 FCFA l'unité, 5 000 FCFA\nTotal : 5 000 FCFA\n${RETOURS}`);
assert.equal(chercher([p], 'DANDA par169').length, 1);
assert.equal(chercher([p], 'bougie').length, 0);
assert.equal(chercher([p], '  ').length, 0);
assert.deepEqual(lirePanier('pas du json'), []);
assert.deepEqual(lirePanier('{"a":1}'), []);
assert.deepEqual(lirePanier(JSON.stringify(deux)), deux);
assert.equal(whatsapp('a b'), 'https://wa.me/22995458386?text=a%20b');
console.log('ok');
