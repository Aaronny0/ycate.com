import React from 'react';
import { Product, Language } from '../types';
import { ProductGrid } from './ProductGrid';

interface CategoryConfig {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}

interface CategoryPageProps {
  config: CategoryConfig;
  products: Product[];
  onAddToCart: (product: Product) => void;
  onProductSelect: (product: Product) => void;
  language: Language;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({ config, products, onAddToCart, onProductSelect, language }) => {
  return (
    <div className="min-h-screen bg-parchment dark:bg-gray-900 transition-colors duration-300">
      <div className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        <div className="absolute inset-0">
            <img 
                src={config.image} 
                alt={config.title} 
                className="w-full h-full object-cover animate-kenburns"
                onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement!.style.backgroundColor = '#1a202c';
                }}
            />
            <div className="absolute inset-0 bg-black/60"></div>
        </div>
        
        <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
            <div className="stagger-children">
              <span className="text-gold-400 text-xs md:text-sm font-bold tracking-[0.3em] uppercase mb-4 block" style={{ animationDelay: 'var(--animation-delay-1)' }}>
                  {config.subtitle}
              </span>
              <h1 className="text-4xl md:text-6xl font-serif text-white mb-6" style={{ animationDelay: 'var(--animation-delay-2)' }}>
                  {config.title}
              </h1>
              <div className="w-24 h-1 bg-gold-500 rounded-full mx-auto" style={{ animationDelay: 'var(--animation-delay-3)' }}></div>
            </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700 py-4 px-6 md:px-12 text-xs uppercase tracking-wider text-gray-500 dark:text-gray-400">
         <span>Accueil</span> <span className="mx-2">/</span> <span className="text-gold-600 dark:text-gold-400 font-bold">{config.title}</span>
      </div>

      <div className="py-12">
        {products.length > 0 ? (
            <ProductGrid 
                products={products} 
                onAddToCart={onAddToCart} 
                onProductSelect={onProductSelect}
                language={language} 
            />
        ) : (
            <div className="max-w-4xl mx-auto px-6 py-20 text-center">
                <h3 className="text-2xl font-serif text-gray-400 dark:text-gray-500 mb-4">Collection en cours d'approvisionnement</h3>
                <p className="text-gray-500 dark:text-gray-400">Les merveilles de cette section seront bientôt disponibles.</p>
                <div className="mt-8">
                     <button className="bg-transparent border border-gold-500 text-gold-600 dark:text-gold-400 px-6 py-2 text-xs uppercase tracking-widest hover:bg-gold-500 hover:text-white transition-colors">
                        Retour à l'accueil
                     </button>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};