import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../utils/localization';

interface PhilosophyProps {
  language: Language;
}

export const Philosophy: React.FC<PhilosophyProps> = ({ language }) => {
  const t = getTranslation(language).philosophy;

  return (
    <section className="relative py-12 sm:py-16 bg-gray-900 text-white overflow-hidden">
        {/* Background Image with Overlay and Parallax Effect */}
        <div className="absolute inset-0">
            <div 
                style={{ backgroundImage: `url('images/slide-7.jpg')` }}
                className="w-full h-full bg-cover bg-center bg-fixed opacity-20"
            ></div>
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/80 to-gray-900"></div>
        </div>
      
      <div className="relative mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Grid Layout Horizontal */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[t.authenticity, t.wisdom, t.harmony].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center group animate-on-scroll" style={{ transitionDelay: `${100 + idx * 150}ms` }}>
              <div className="w-14 h-14 rounded-full border-2 border-gold-400/30 flex items-center justify-center mb-3 bg-gray-800/50 group-hover:border-gold-400/80 transition-all duration-300 transform group-hover:scale-110 shadow-[0_0_15px_rgba(255,215,0,0.1)]">
                <span className="font-serif text-2xl text-gold-400 transition-colors animate-subtle-glow">
                  {idx === 0 ? '✦' : idx === 1 ? '👁' : '⚓'}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-serif text-white mb-2 tracking-wide group-hover:text-gold-300 transition-colors">{item.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed px-4">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};