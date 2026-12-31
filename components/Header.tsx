import React, { useEffect, useState } from 'react';
import type { Catalogue } from '../utils/shop';
import { Charrette } from './Icons';

interface Props { menu: Catalogue['menu']; route: string; nombre: number; ouvert: boolean; setOuvert: (v: boolean) => void; onPanier: () => void }

export const Header: React.FC<Props> = ({ menu, route, nombre, ouvert, setOuvert, onPanier }) => {
  const [texte, setTexte] = useState('');
  const fermer = (sauf?: Node) => document.querySelectorAll<HTMLDetailsElement>('nav details[open]').forEach((d) => { if (!sauf || !d.contains(sauf)) d.open = false; });

  useEffect(() => { fermer(); setOuvert(false); }, [route]);
  useEffect(() => {
    const dehors = (e: MouseEvent) => fermer(e.target as Node);
    document.addEventListener('click', dehors);
    return () => document.removeEventListener('click', dehors);
  }, []);

  const groupes = [
    { nom: 'Accueil', liens: [['Accueil', '#/'], ['Nos boutiques', '#/info/boutiques'], ['Qui sommes-nous', '#/info/qui-sommes-nous']] },
    { nom: 'Bien être', href: '#/rayon/bien-etre-spiritualite', liens: [] },
    ...menu.map((g) => ({ nom: g.nom, liens: g.rayons.flatMap((r) => [[r.nom, `#/rayon/${r.slug}`], ...r.sous.map((s) => [s.nom, `#/rayon/${s.slug}`, 'sous'])]) })),
    { nom: 'Nouveautés', liens: [['Nouveautés', '#/nouveautes'], ['Top ventes', '#/top']] },
  ] as { nom: string; href?: string; liens: string[][] }[];
  const survol = () => matchMedia('(hover:hover) and (min-width:640px)').matches;

  return (
    <header className="entete">
      <div className="w haut">
        <button className="burger" aria-label="Menu" aria-expanded={ouvert} aria-controls="menu" onClick={() => setOuvert(!ouvert)}>☰</button>
        <a className="logo" href="#/">YCATE</a>
        <form className="search" role="search" onSubmit={(e) => { e.preventDefault(); if (texte.trim()) location.hash = `#/recherche/${encodeURIComponent(texte.trim())}`; }}>
          <input id="recherche" type="search" value={texte} onChange={(e) => setTexte(e.target.value)} aria-label="Rechercher" placeholder="Rechercher un encens, une lotion, un talisman" />
        </form>
        <button className="cart" onClick={onPanier} aria-label={`Panier, ${nombre} article(s)`}><Charrette /><i>{nombre}</i></button>
      </div>
      <nav id="menu" className={ouvert ? 'open' : ''}>
        <div className="w">
          {groupes.map((g) => g.liens.length ? (
            <details key={g.nom} name="m"
              onMouseEnter={(e) => { if (survol()) e.currentTarget.open = true; }}
              onMouseLeave={(e) => { if (survol()) e.currentTarget.open = false; }}>
              <summary onClick={(e) => { if (survol() && e.detail) { e.preventDefault(); (e.currentTarget.parentElement as HTMLDetailsElement).open = true; } }}>{g.nom}</summary>
              <ul className="panel">{g.liens.map(([nom, href, niveau]) => <li key={href}><a className={niveau ?? 'rayon-menu'} href={href}>{nom}</a></li>)}</ul>
            </details>
          ) : <a key={g.nom} className="lien" href={g.href ?? '#/'}>{g.nom}</a>)}
        </div>
      </nav>
    </header>
  );
};
