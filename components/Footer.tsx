import React from 'react';
import { whatsapp } from '../utils/shop';
import { WhatsApp } from './Icons';

export const Footer: React.FC = () => (
  <footer className="pied">
    <div className="w">
      <div className="cols">
        <div><span className="logo">YCATE</span><p>Nos conseillers sont là pour vous guider. Ouverts du lundi au vendredi de 9h à 19h et samedi de 9h à 18h.</p></div>
        <div><h4>À propos</h4><a href="#/info/cgv">Conditions générales de ventes</a><a href="#/info/mentions-legales">Mentions légales</a><a href="#/info/qui-sommes-nous">Qui sommes-nous</a></div>
        <div><h4>Services</h4><a href="#/info/boutiques">Nos boutiques</a><a href="#/info/livraison">Expédition et livraison</a><a href="#/info/contact">Contactez-nous</a></div>
        <div><h4>Besoin d'aide ?</h4><p>☏ +229 0197783284<br />☏ +229 0195458386</p><a href={whatsapp()} target="_blank" rel="noopener"><WhatsApp />WhatsApp</a><p>⚲ Agla Les Pylônes - Bénin</p></div>
      </div>
      <div className="legal"><span>© {new Date().getFullYear()} Ycate Sarl. Tous droits réservés.</span><span>Visa · Mastercard · Mobile Money</span></div>
    </div>
  </footer>
);
