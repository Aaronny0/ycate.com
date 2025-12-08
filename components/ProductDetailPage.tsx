import React from 'react';
import { Product, Language } from '../types';
import { getTranslation } from '../utils/localization';

interface ProductDetailPageProps {
  product: Product;
  allProducts: Product[];
  onAddToCart: (product: Product) => void;
  onProductSelect: (product: Product) => void;
  onBack: () => void;
  language: Language;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ product, allProducts, onAddToCart, onProductSelect, onBack, language }) => {
  const t = getTranslation(language).productDetail;
  const currency = getTranslation(language).topSales.currency;

  const relatedProducts = allProducts
    .filter(p => p.categoryId === product.categoryId && p.id !== product.id)
    .sort(() => 0.5 - Math.random())
    .slice(0, 4);

  return (
    <div className="animate-fade-in bg-parchment dark:bg-dark-bg min-h-screen pt-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
        
        {/* Breadcrumb / Back */}
        <div className="mb-8">
             <button onClick={onBack} className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white transition-colors flex items-center group">
                <span className="mr-2 group-hover:-translate-x-1 transition-transform">←</span> {t.goBack}
             </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* Product Image - Sticky on Desktop */}
          <div className="lg:col-span-7 w-full sticky top-24">
            <div className="bg-white dark:bg-dark-card rounded-2xl overflow-hidden shadow-luxury border border-gray-100 dark:border-gray-800">
               <div className="aspect-[4/5] w-full relative">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover object-center" />
               </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="lg:col-span-5 flex flex-col h-full justify-center">
            <span className="text-gold-600 dark:text-gold-500 text-xs font-bold uppercase tracking-[0.2em] mb-4">{product.category}</span>
            <h1 className="text-4xl md:text-5xl font-serif text-gray-900 dark:text-white mb-6 leading-tight">{product.name}</h1>
            
            <p className="text-3xl font-sans font-light text-gray-900 dark:text-gray-200 mb-8 flex items-center">
                {product.price.toLocaleString(language === 'fr' ? 'fr-FR' : 'en-US', { style: 'currency', currency })}
            </p>

            <div className="prose prose-lg prose-stone dark:prose-invert max-w-none text-gray-600 dark:text-gray-300 font-light mb-10 leading-relaxed">
              <p>{product.description}</p>
            </div>
            
            <div className="space-y-4 pt-6 border-t border-gray-200 dark:border-gray-800">
               <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
                   <span>Livraison rapide</span>
                   <span className="text-green-500">En stock</span>
               </div>
            </div>
            
            <div className="mt-8 flex items-center justify-center space-x-6 text-gray-400">
                <div className="flex flex-col items-center">
                    <span className="text-xl mb-1">🛡️</span>
                    <span className="text-[10px] uppercase">Secure Payment</span>
                </div>
                 <div className="flex flex-col items-center">
                    <span className="text-xl mb-1">🚚</span>
                    <span className="text-[10px] uppercase">Fast Shipping</span>
                </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-32">
            <div className="flex items-center justify-between mb-12">
                <h2 className="text-2xl md:text-3xl font-serif text-gray-900 dark:text-white">{t.alsoBought}</h2>
                <div className="h-px bg-gray-200 dark:bg-gray-700 flex-grow ml-8"></div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map(related => (
                <div 
                  key={related.id} 
                  className="group cursor-pointer"
                  onClick={() => onProductSelect(related)}
                >
                  <div className="relative aspect-[3/4] bg-white dark:bg-dark-card rounded-lg overflow-hidden mb-4 shadow-sm group-hover:shadow-lg transition-all duration-300">
                    <img src={related.image} alt={related.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <h3 className="text-sm font-serif font-medium text-gray-900 dark:text-white group-hover:text-gold-500 transition-colors line-clamp-1">{related.name}</h3>
                   <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 font-bold">{related.price.toLocaleString(language === 'fr' ? 'fr-FR' : 'en-US', { style: 'currency', currency })}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};