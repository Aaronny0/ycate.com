import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../utils/localization';

interface FooterProps {
  language: Language;
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ language, onNavigate }) => {
  const t = getTranslation(language);
  const f = t.footer;
  
  const linkStyle = "text-gray-400 hover:text-gold-400 transition-colors duration-300 text-sm py-1 block";

  return (
    <footer className="bg-brandBrown-dark dark:bg-black text-white pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">

                {/* Brand & Intro */}
                <div className="space-y-6">
                     <div className="flex items-center space-x-3">
                         <span className="font-serif text-3xl font-bold tracking-tight text-white">YCATE</span>
                    </div>
                     <p className="text-sm text-gray-400 leading-relaxed max-w-xs">{f.help.text}</p>
                     <div className="flex space-x-4 pt-4">
                        {/* Social Placeholders */}
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="w-8 h-8 rounded-full bg-white/5 hover:bg-gold-500 hover:text-black flex items-center justify-center transition-all cursor-pointer">
                                <span className="text-xs">✦</span>
                            </div>
                        ))}
                     </div>
                </div>

                {/* Links Columns */}
                <div>
                     <h5 className="text-white font-bold mb-6 uppercase tracking-widest text-xs border-b border-white/10 pb-2 inline-block">{f.links.about.title}</h5>
                     <ul className="space-y-2">
                        <li><button onClick={() => onNavigate('cgv')} className={linkStyle}>{f.links.about.cgv}</button></li>
                        <li><button onClick={() => onNavigate('legal')} className={linkStyle}>{f.links.about.legal}</button></li>
                        <li><button onClick={() => onNavigate('about')} className={linkStyle}>{f.links.about.who}</button></li>
                     </ul>
                </div>
                
                 <div>
                     <h5 className="text-white font-bold mb-6 uppercase tracking-widest text-xs border-b border-white/10 pb-2 inline-block">{f.links.services.title}</h5>
                     <ul className="space-y-2">
                        <li><button onClick={() => onNavigate('reseller')} className={linkStyle}>{f.links.services.stores}</button></li>
                        <li><button onClick={() => onNavigate('shipping')} className={linkStyle}>{f.links.services.shipping}</button></li>
                        <li><button onClick={() => onNavigate('account')} className={linkStyle}>{f.links.account.myAccount}</button></li>
                        <li><button onClick={() => onNavigate('contact')} className={linkStyle}>{f.links.account.contact}</button></li>
                     </ul>
                </div>

                {/* Contact Info */}
                <div>
                     <h5 className="text-white font-bold mb-6 uppercase tracking-widest text-xs border-b border-white/10 pb-2 inline-block">{f.help.title}</h5>
                     <ul className="space-y-4 text-sm text-gray-400">
                        <li className="flex items-start">
                           <span className="text-gold-500 mr-3 mt-1 text-lg">☏</span>
                           <span>{f.help.phone}</span>
                        </li>
                         <li className="flex items-start">
                           <span className="text-gold-500 mr-3 mt-1 text-lg">✉</span>
                           <button onClick={() => onNavigate('contact')} className="hover:text-gold-400 transition-colors">{f.help.email}</button>
                        </li>
                         <li className="flex items-start">
                           <span className="text-gold-500 mr-3 mt-1 text-lg">location_on</span>
                           <span>{f.pos.address}</span>
                        </li>
                     </ul>
                </div>

            </div>

            <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                <p className="mb-4 md:mb-0">&copy; {new Date().getFullYear()} Ycate Sarl. {f.rights}</p>
                <div className="flex space-x-6">
                    <span>Visa</span>
                    <span>Mastercard</span>
                    <span>Mobile Money</span>
                </div>
            </div>
      </div>
    </footer>
  );
};