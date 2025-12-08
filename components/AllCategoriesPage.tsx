import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../utils/localization';
import { CATEGORY_DATA } from '../data/products';

interface AllCategoriesPageProps {
  language: Language;
  onNavigate: (page: string) => void;
}

export const AllCategoriesPage: React.FC<AllCategoriesPageProps> = ({ language, onNavigate }) => {
  const t = getTranslation(language).allCategoriesPage;
  const categories = Object.entries(CATEGORY_DATA);

  return (
    <div className="min-h-screen bg-parchment dark:bg-gray-900 transition-colors duration-500 pt-8 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16 animate-on-scroll">
           <span className="text-gold-500 dark:text-gold-400 text-xs font-bold tracking-[0.3em] uppercase mb-4 block">
            {t.subtitle}
          </span>
          <h1 className="text-4xl md:text-5xl font-serif text-gray-900 dark:text-white mb-6 section-title-underline">
            {t.title}
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map(([id, data], index) => {
             const title = language === 'fr' ? data.fr.title : data.en.title;
             const subtitle = language === 'fr' ? data.fr.subtitle : data.en.subtitle;
             
             return (
                <div 
                    key={id}
                    onClick={() => onNavigate(id)}
                    className="group relative h-80 rounded-2xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-500 animate-on-scroll border border-gray-200 dark:border-gray-700"
                    style={{ transitionDelay: `${index * 50}ms` }}
                >
                    {/* Image Background */}
                    <div className="absolute inset-0">
                        <img 
                            src={data.image} 
                            alt={title} 
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300"></div>
                    </div>

                    {/* Content */}
                    <div className="absolute inset-0 flex flex-col justify-end p-8">
                        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                            <span className="text-gold-400 text-xs font-bold uppercase tracking-widest mb-2 block opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                {subtitle}
                            </span>
                            <h2 className="text-2xl font-serif text-white font-bold mb-2 group-hover:text-gold-100 transition-colors">
                                {title}
                            </h2>
                            <div className="w-12 h-1 bg-gold-500 rounded-full group-hover:w-24 transition-all duration-500"></div>
                        </div>
                    </div>

                    {/* Border Effect */}
                    <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold-500/50 rounded-2xl transition-colors duration-500 m-2"></div>
                </div>
             );
          })}
        </div>
      </div>
    </div>
  );
};