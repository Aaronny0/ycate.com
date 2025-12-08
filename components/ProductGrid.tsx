import React from 'react';
import { Product, Language } from '../types';
import { getTranslation } from '../utils/localization';

interface ProductGridProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onProductSelect: (product: Product) => void;
  language: Language;
  onNavigate?: (page: string) => void;
  showViewAllButton?: boolean;
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products, onAddToCart, onProductSelect, language, onNavigate, showViewAllButton = true }) => {
  const t = getTranslation(language).productGrid;

  return (
    <section className="py-20 bg-parchment dark:bg-dark-bg transition-colors duration-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center mb-16 animate-on-scroll text-center">
          <span className="text-gold-600 dark:text-gold-400 text-xs font-bold tracking-[0.2em] uppercase mb-3">{t.selection}</span>
          <h2 className="text-3xl md:text-5xl font-serif text-gray-900 dark:text-white mb-6 relative inline-block">
            {t.title}
            <span className="absolute bottom-0 left-1/4 right-1/4 h-px bg-gold-500/50"></span>
          </h2>
        </div>
        
        {/* Mobile: 2 colonnes avec gap réduit, Desktop: 4/5 colonnes avec gap plus large */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-x-4 gap-y-10 md:gap-x-8 md:gap-y-16">
          {products.map((product, index) => (
            <div 
              key={product.id} 
              className="group flex flex-col cursor-pointer animate-on-scroll"
              style={{ transitionDelay: `${index * 50}ms`}}
              onClick={() => onProductSelect(product)}
            >
              <div 
                className="relative aspect-[3/4] w-full overflow-hidden bg-white dark:bg-dark-card rounded-lg shadow-sm group-hover:shadow-xl transition-all duration-500 mb-4"
              >
                 <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-center transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                 />
                 
                 {/* Overlay au survol */}
                 <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                {product.category === 'Nouveauté' || product.category === 'New' ? (
                    <div className="absolute top-2 left-2 bg-gold-500 text-white text-[10px] px-2 py-1 uppercase tracking-wider font-bold rounded-sm shadow-sm">
                        {t.newBadge}
                    </div>
                ) : null}
              </div>
              
              <div className="flex flex-col flex-grow text-center px-1">
                <h3 className="text-sm md:text-base font-serif text-gray-900 dark:text-gray-100 leading-snug group-hover:text-gold-600 dark:group-hover:text-gold-400 transition-colors line-clamp-2 mb-2 min-h-[2.5em]">
                  {product.name}
                </h3>
                <p className="text-gray-600 dark:text-gold-200 font-bold text-sm md:text-base mt-auto">
                    {product.price.toLocaleString(language === 'fr' ? 'fr-FR' : 'en-US', { style: 'currency', currency: t.currency })}
                </p>
              </div>
            </div>
          ))}
        </div>
        
        {showViewAllButton && onNavigate && (
          <div className="mt-20 text-center animate-on-scroll">
            <button 
              onClick={() => onNavigate('all-categories')}
              className="inline-block px-12 py-4 border border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 uppercase tracking-[0.2em] text-xs font-bold hover:bg-gray-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300"
            >
              {t.viewAll}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};