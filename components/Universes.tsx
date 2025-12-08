import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../utils/localization';

interface UniversesProps {
  language: Language;
}

export const Universes: React.FC<UniversesProps> = ({ language }) => {
  const t = getTranslation(language).universes;

  const cards = [
    {
      id: 'chance',
      title: t.chance.title,
      subtitle: t.chance.subtitle,
      btn: t.chance.btn,
      image: 'https://i.pinimg.com/736x/8d/51/a2/8d51a2899153f2d2755ddac409cafc8f.jpg',
    },
    {
      id: 'protection',
      title: t.protection.title,
      subtitle: t.protection.subtitle,
      btn: t.protection.btn,
      image: 'https://i.pinimg.com/1200x/42/f4/79/42f479b2358cd61ae732fe930435204b.jpg',
    },
    {
      id: 'love',
      title: t.love.title,
      subtitle: t.love.subtitle,
      btn: t.love.btn,
      image: 'https://i.pinimg.com/1200x/2f/c8/22/2fc8229cfd19ebf6a267ca351db0a11a.jpg',
    },
    {
      id: 'divination',
      title: t.divination.title,
      subtitle: t.divination.subtitle,
      btn: t.divination.btn,
      image: 'https://i.pinimg.com/1200x/2f/6a/75/2f6a755c5f92d23d2b6587932fce0e12.jpg',
    }
  ];

  return (
    <section className="py-12 md:py-32 bg-parchment dark:bg-dark-bg transition-colors duration-500 relative">
       {/* Background Decoration */}
       <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-400/30 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col items-center mb-10 md:mb-24 animate-on-scroll">
          <span className="text-gold-600 dark:text-gold-400 text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Exploration</span>
          <h2 className="text-3xl md:text-6xl font-serif text-gray-900 dark:text-white mb-6 text-center">{t.title}</h2>
          <div className="w-20 h-1 bg-gold-500 rounded-full"></div>
        </div>

        {/* Grid mobile passée à 2 colonnes */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-8">
          {cards.map((card, index) => (
            <div 
              key={card.id} 
              className="group relative h-[250px] md:h-[400px] lg:h-[500px] w-full rounded-xl overflow-hidden cursor-pointer animate-on-scroll shadow-lg hover:shadow-luxury-hover transition-all duration-500"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gray-900">
                <img 
                  src={card.image} 
                  alt={card.title}
                  className="w-full h-full object-cover opacity-80 transition-transform duration-1000 ease-out group-hover:scale-110 group-hover:opacity-60"
                />
              </div>

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-90 transition-opacity duration-500"></div>
              
              {/* Decorative Border */}
              <div className="absolute inset-2 md:inset-4 border border-white/20 rounded-lg scale-95 opacity-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500"></div>

              <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-8 text-center items-center transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                 <div className="mb-2 md:mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 transform translate-y-4 group-hover:translate-y-0 hidden md:block">
                    <span className="text-gold-400 text-2xl">✦</span>
                 </div>
                <h3 className="text-lg md:text-3xl font-serif font-bold text-white mb-1 md:mb-2 tracking-wide">{card.title}</h3>
                <p className="text-gold-200 text-[10px] md:text-xs font-bold uppercase tracking-widest mb-2 md:mb-6 opacity-80 group-hover:opacity-100 transition-opacity hidden sm:block">{card.subtitle}</p>
                
                <button className="bg-white/10 backdrop-blur-sm border border-white/30 text-white px-3 py-1 md:px-6 md:py-2 text-[10px] md:text-xs uppercase tracking-widest hover:bg-gold-500 hover:border-gold-500 hover:text-black transition-all duration-300 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0">
                    {card.btn}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};