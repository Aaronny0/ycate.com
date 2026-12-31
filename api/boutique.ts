// Ce que la boutique a le droit de lire : uniquement l'état des produits.
import { vide } from '../utils/etat.js';
import { configuree, q } from './_db.js';

export async function GET(): Promise<Response> {
  let etat: unknown = vide();
  if (configuree()) {
    try {
      const [e] = await q('SELECT donnees FROM etat WHERE id = 1');
      if (e) etat = e.donnees;
    } catch (e) {
      // table pas encore créée : rien à appliquer. Autre panne : on le dit, sans mise en cache.
      if ((e as { code?: string }).code !== '42P01') return Response.json({ erreur: 'indisponible' }, { status: 502, headers: { 'Cache-Control': 'no-store' } });
    }
  }
  return Response.json(etat, { headers: { 'Cache-Control': 'public, max-age=0, s-maxage=10' } });
}
