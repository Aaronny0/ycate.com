import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../utils/localization';

interface CGVProps {
  language: Language;
}

export const CGV: React.FC<CGVProps> = ({ language }) => {
  const t = getTranslation(language).cgvPage;

  return (
    <section className="py-24 bg-parchment dark:bg-gray-900 text-gray-800 dark:text-gray-300 transition-colors duration-300 min-h-[60vh]">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 animate-on-scroll">
            <h1 className="text-3xl md:text-4xl font-serif text-gray-900 dark:text-white mb-2">{t.title}</h1>
            <p className="text-center text-xs text-gold-500 uppercase tracking-widest">{t.lastUpdate}</p>
        </div>
        
        <div className="space-y-12">
            {t.sections.map((section: any, index: number) => (
                <div key={index} className="animate-on-scroll" style={{ transitionDelay: `${index * 100}ms` }}>
                    <h2 className="text-lg md:text-xl font-bold text-gray-900 dark:text-gold-400 mb-4 uppercase tracking-wider border-l-4 border-gold-400 pl-4">{section.title}</h2>
                    <div className="prose prose-stone dark:prose-invert max-w-none text-sm leading-relaxed whitespace-pre-line text-gray-600 dark:text-gray-400 pl-5">
                        {section.content}
                    </div>
                </div>
            ))}
        </div>

        <div className="mt-16 pt-8 border-t border-gray-200 dark:border-gray-800 text-center animate-on-scroll">
            <p className="text-sm text-gray-500 italic">Pour toute question relative à ces conditions, merci de contacter le service client.</p>
        </div>
      </div>
    </section>
  );
};