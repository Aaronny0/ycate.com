import React, { lazy, Suspense, useEffect, useMemo, useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Accueil, Fiche, Liste } from './components/Shop';
import { Cart } from './components/Cart';
import { Charrette } from './components/Icons';
import { LegalNotice } from './components/LegalNotice';
import { AboutUs } from './components/AboutUs';
import { CGV } from './components/CGV';
import { Shipping } from './components/Shipping';
import { ContactUs } from './components/ContactUs';
import { Stores } from './components/Stores';
import { NotFound } from './components/NotFound';
import { CookieConsent } from './components/CookieConsent';
import { ajouter, chercher, changer, lirePanier, memeLigne, type Catalogue, type Rayon } from './utils/shop';

import { lireEtat, publies, vide } from './utils/etat';

const Admin = lazy(() => import('./components/Admin'));
const INFOS: Record<string, React.FC<{ language: 'fr' }>> = {
  'mentions-legales': LegalNotice, cgv: CGV, 'qui-sommes-nous': AboutUs, livraison: Shipping, contact: ContactUs, boutiques: Stores,
};
const TOP_REF = 'PAR169';
const TOP_RAYONS = ['parfum-magique', 'bougies-cierges-neuvaines', 'tarots', 'pierres-pendentif', 'encens-magiques', 'talismans', 'lotions-haitiennes-vo-du', 'medailles-saintes'];
const lireRoute = () => location.hash.replace(/^#\/?/, '');

export default function App() {
  const [route, setRoute] = useState(lireRoute);
  const [catalogue, setCatalogue] = useState<Catalogue | null>(null);
  const [erreur, setErreur] = useState(false);
  const [lignes, setLignes] = useState(() => lirePanier(localStorage.getItem('panier')));
  const [panierOuvert, setPanierOuvert] = useState(false);
  const [menuOuvert, setMenuOuvert] = useState(false);

  useEffect(() => {
    const change = () => { setRoute(lireRoute()); setPanierOuvert(false); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', change);
    const etat = fetch('/api/boutique').then((r) => r.json()).then(lireEtat).catch(() => null);
    fetch('/catalogue.json').then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then(async (c: Catalogue) => setCatalogue({ ...c, produits: publies(c.produits, (await etat) ?? vide()) }))
      .catch(() => setErreur(true));
    return () => window.removeEventListener('hashchange', change);
  }, []);

  useEffect(() => { localStorage.setItem('panier', JSON.stringify(lignes)); }, [lignes]);

  // les pages d'information révèlent leurs blocs au défilement
  useEffect(() => {
    const observer = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.classList.add('is-visible'); }), { threshold: 0.1 });
    document.querySelectorAll('.animate-on-scroll').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [route]);

  const produits = catalogue?.produits ?? [];
  const meilleures = useMemo(() => {
    // un produit par catégorie, pour que la sélection soit variée
    // les identifiants des nouveautés ajoutées à la main sont des horodatages
    const connus = produits.filter((p) => p.photo && p.id < 1e12);
    return TOP_RAYONS.flatMap((slug) => connus.find((p) => p.ref === TOP_REF && p.rayons.includes(slug)) ?? connus.find((p) => p.rayons.includes(slug)) ?? []);
  }, [catalogue]);

  // tout le catalogue en pêle-mêle, remélangé à chaque visite
  const melange = useMemo(() => {
    const l = [...produits];
    for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; }
    return l;
  }, [catalogue]);

  const rayons = useMemo(() => {
    const m = new Map<string, Rayon>([['bien-etre-spiritualite', { nom: 'Bien être', slug: 'bien-etre-spiritualite', sous: [] }]]);
    const voir = (r: Rayon) => { m.set(r.slug, r); r.sous.forEach(voir); };
    catalogue?.menu.forEach((g) => g.rayons.forEach(voir));
    return m;
  }, [catalogue]);

  const [section, ...reste] = route.split('/');
  let arg = reste.join('/');
  try { arg = decodeURIComponent(arg); } catch { /* adresse mal écrite : on garde le texte brut */ }
  const introuvable = <NotFound language="fr" onNavigate={() => { location.hash = '#/'; }} />;

  const page = () => {
    if (section === 'info') { const Info = INFOS[arg]; return Info ? <div className="info"><Info language="fr" /></div> : introuvable; }
    if (erreur) return <p className="sec">Le catalogue n'a pas pu être chargé. Rechargez la page.</p>;
    if (!catalogue) return <p className="sec" role="status">Chargement du catalogue…</p>;
    if (!section) return <Accueil meilleures={meilleures} nouveautes={produits.slice(0, 8)} tous={melange} />;
    if (section === 'produit') {
      const p = produits.find((x) => String(x.id) === arg);
      return p ? <Fiche key={p.id} p={p} onAjouter={(x, format) => { setLignes((l) => ajouter(l, x, format)); setPanierOuvert(true); }} /> : introuvable;
    }
    if (section === 'rayon') {
      const r = rayons.get(arg);
      const dedans = produits.filter((p) => p.rayons.includes(arg));
      return r || dedans.length ? <Liste key={route} titre={r?.nom ?? dedans[0].rayon} produits={dedans} sous={r?.sous} /> : introuvable;
    }
    if (section === 'recherche') return <Liste key={route} titre={`Recherche : ${arg}`} produits={chercher(produits, arg)} />;
    if (section === 'nouveautes') return <Liste key={route} titre="Nouveautés" produits={produits.slice(0, 96)} />;
    if (section === 'top') return <Liste key={route} titre="Top ventes" produits={meilleures} />;
    return introuvable;
  };

  // le prix vient toujours du catalogue du jour ; un produit dépublié ou en rupture sort de la commande
  const panier = lignes.flatMap((l) => {
    const p = produits.find((x) => x.id === l.id);
    if (catalogue && (!p || p.offres.every((o) => !o.stock))) return [];
    return [{ ...l, prix: p?.offres.find((o) => o.format === l.format)?.prix ?? null }];
  });
  const nombre = panier.reduce((n, l) => n + l.q, 0);
  if (section === 'admin') return <Suspense fallback={<p className="w sec" role="status">Chargement…</p>}><Admin /></Suspense>;
  return (
    <div className="site">
      <Header menu={catalogue?.menu ?? []} route={route} nombre={nombre} ouvert={menuOuvert} setOuvert={setMenuOuvert} onPanier={() => setPanierOuvert(true)} />
      <main className={section === 'info' ? '' : 'w'}>{page()}</main>
      <Footer />
      <div className="bar">
        <a href="#/">Accueil</a>
        <button onClick={(e) => { e.stopPropagation(); setMenuOuvert(!menuOuvert); }}>Rayons</button>
        <button onClick={() => document.getElementById('recherche')?.focus()}>Recherche</button>
        <button aria-label={`Panier, ${nombre} article(s)`} onClick={() => setPanierOuvert(true)}><Charrette /></button>
      </div>
      <Cart lignes={panier} ouvert={panierOuvert} onFermer={() => setPanierOuvert(false)} onRetirer={(c) => setLignes((l) => l.filter((x) => !memeLigne(x, c)))} onQuantite={(c, q) => setLignes((l) => changer(l, c, q))} />
      <CookieConsent language="fr" />
    </div>
  );
}
