import React from 'react';
import { Product, Language } from '../types';
import { getTranslation } from '../utils/localization';

interface TopSalesProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onProductSelect: (product: Product) => void;
  language: Language;
}

export const TopSales: React.FC<TopSalesProps> = ({ products, onAddToCart, onProductSelect, language }) => {
  const t = getTranslation(language).topSales;

  return (
    <section className="py-12 md:py-20 bg-white dark:bg-gray-800/50 transition-colors duration-300">
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center mb-10 animate-on-scroll">
          <h2 className="text-3xl md:text-5xl font-serif text-gray-900 dark:text-white mb-2">{t.title}</h2>
          <p className="text-gold-500 dark:text-gold-400 text-xs font-bold tracking-[0.2em] uppercase mb-6">{t.subtitle}</p>
          <div className="w-16 h-1 bg-gradient-to-r from-transparent via-gold-400 to-transparent"></div>
        </div>

        {/* Modification ici : grid-cols-2 sur mobile avec un gap plus petit */}
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-8">
          {products.slice(0, 4).map((product, index) => (
             <div 
                key={product.id} 
                className="group cursor-pointer animate-on-scroll" 
                style={{ transitionDelay: `${index * 50}ms` }}
                onClick={() => onProductSelect(product)}
              >
                <div className="relative aspect-[3/4] overflow-hidden mb-3 bg-white dark:bg-gray-700 shadow-sm rounded-lg transform transition-all duration-300 group-hover:shadow-lg">
                    {/* Badge plus petit pour mobile */}
                    <div className="absolute top-0 left-0 bg-gold-500 text-white w-6 h-6 md:w-10 md:h-10 flex items-center justify-center font-serif text-sm md:text-2xl font-bold z-10 shadow-md rounded-br-lg">
                        {index + 1}
                    </div>

                    <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <h3 className="font-serif text-sm md:text-lg text-gray-900 dark:text-white group-hover:text-gold-500 dark:group-hover:text-gold-300 transition-colors mb-1 truncate px-1">{product.name}</h3>
                <p className="text-gray-500 dark:text-gray-400 font-sans font-bold text-xs md:text-base px-1">{product.price.toLocaleString(language === 'fr' ? 'fr-FR' : 'en-US', { style: 'currency', currency: t.currency })}</p>
             </div>
          ))}
        </div>
        
         <div className="mt-10 text-center animate-on-scroll">
            <button className="text-xs uppercase tracking-widest font-bold text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-all duration-300 group">
              <span className="group-hover:tracking-widest transition-all">{t.viewAll} →</span>
            </button>
        </div>
      </div>
    </section>
  );
};