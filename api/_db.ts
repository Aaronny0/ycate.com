// Accès à Neon (le « _ » évite que Vercel en fasse une adresse publique).
import { neon } from '@neondatabase/serverless';

type Requete = (sql: string, valeurs?: unknown[]) => Promise<any[]>;
// les tests remplacent `requete`
export const base: { requete: Requete | null } = { requete: null };

const adresse = () => process.env.DATABASE_URL ?? process.env.POSTGRES_URL;
export const configuree = () => !!(base.requete ?? adresse());
export const q: Requete = (texte, valeurs = []) => {
  if (base.requete) return base.requete(texte, valeurs);
  return neon(adresse()!).query(texte, valeurs) as Promise<any[]>;
};

export const creerTables = async () => {
  await q('CREATE TABLE IF NOT EXISTS etat (id int PRIMARY KEY, donnees jsonb NOT NULL, version int NOT NULL)');
  await q('CREATE TABLE IF NOT EXISTS images (id serial PRIMARY KEY, octets text NOT NULL)');
  await q('CREATE TABLE IF NOT EXISTS reglages (cle text PRIMARY KEY, valeur text NOT NULL)');
  await q(`CREATE TABLE IF NOT EXISTS factures (id serial PRIMARY KEY, annee int NOT NULL, seq int NOT NULL, creee timestamptz NOT NULL DEFAULT now(),
    client_nom text NOT NULL, client_tel text NOT NULL, client_adresse text NOT NULL, lignes jsonb NOT NULL, livraison int NOT NULL, total bigint NOT NULL,
    paiement text NOT NULL, paye boolean NOT NULL, annulee boolean NOT NULL DEFAULT false, UNIQUE (annee, seq))`);
};
