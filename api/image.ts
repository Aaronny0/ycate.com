// Sert les images des nouveautés gardées dans la base.
import { configuree, q } from './_db.js';

export async function GET(requete: Request): Promise<Response> {
  const id = Number(new URL(requete.url, 'http://x').searchParams.get('id'));
  if (!configuree() || !Number.isInteger(id) || id < 1) return new Response(null, { status: 404 });
  const [r] = await q('SELECT octets FROM images WHERE id = $1', [id]).catch(() => []);
  if (!r) return new Response(null, { status: 404 });
  return new Response(Buffer.from(r.octets, 'base64'), { headers: { 'Content-Type': 'image/jpeg', 'Cache-Control': 'public, max-age=31536000, immutable' } });
}
