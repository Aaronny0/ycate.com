import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../utils/localization';

interface FeaturesProps {
  language: Language;
}

export const Features: React.FC<FeaturesProps> = ({ language }) => {
  const t = getTranslation(language).features;

  const featuresList = [
    { icon: "📚", title: t.catalog.title, subtitle: t.catalog.subtitle },
    { icon: "💬", title: t.support.title, subtitle: t.support.subtitle },
    { icon: "💎", title: t.prices.title, subtitle: t.prices.subtitle },
    { icon: "🚀", title: t.shipping.title, subtitle: t.shipping.subtitle },
    { icon: "🎁", title: t.delivery.title, subtitle: t.delivery.subtitle },
  ];

  return (
    <section className="py-16 bg-white dark:bg-black/20 border-t border-gray-100 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12">
          {featuresList.map((feature, idx) => (
            <div 
                key={idx} 
                className="flex flex-col items-center text-center group"
            >
              <div className="w-12 h-12 rounded-full bg-gold-50 dark:bg-gray-800 flex items-center justify-center text-2xl mb-4 group-hover:bg-gold-500 group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-gold">
                  {feature.icon}
              </div>
              <h3 className="font-serif font-bold text-gray-900 dark:text-white text-xs uppercase tracking-widest mb-2">{feature.title}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-sans">{feature.subtitle}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};