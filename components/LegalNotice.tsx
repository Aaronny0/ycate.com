import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../utils/localization';

interface LegalNoticeProps {
  language: Language;
}

export const LegalNotice: React.FC<LegalNoticeProps> = ({ language }) => {
  const t = getTranslation(language).legalPage;

  return (
    <section className="py-24 bg-parchment dark:bg-gray-900 text-gray-800 dark:text-gray-300 transition-colors duration-300 min-h-[60vh]">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 animate-on-scroll">
           <span className="text-gold-500 dark:text-gold-400 text-xs font-bold tracking-[0.2em] uppercase mb-3 block">
            {language === 'fr' ? 'Transparence & Confiance' : 'Transparency & Trust'}
          </span>
          <h1 className="text-4xl md:text-5xl font-serif text-gray-900 dark:text-white mb-6 section-title-underline">
            {t.title}
          </h1>
        </div>
        
        <div className="space-y-12 bg-white dark:bg-gray-800/50 p-8 md:p-12 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 animate-on-scroll">
            {t.sections.map((section: any, index: number) => (
                <div key={index}>
                    <h2 className="text-lg md:text-xl font-bold text-gray-900 dark:text-gold-400 mb-5 uppercase tracking-wider border-l-4 border-gold-500 pl-4 py-1">
                        {section.title}
                    </h2>
                    <div className="prose prose-stone dark:prose-invert max-w-none text-sm leading-relaxed whitespace-pre-line text-gray-600 dark:text-gray-400 pl-5 border-l border-gray-200 dark:border-gray-700 ml-[2px]">
                        {section.content}
                    </div>
                </div>
            ))}
        </div>

        <div className="mt-12 text-center text-xs text-gray-400 dark:text-gray-500 animate-on-scroll font-serif italic">
            <p>{language === 'fr' ? 'YCATE Sarl - Tous droits réservés' : 'YCATE Sarl - All rights reserved'}</p>
        </div>
      </div>
    </section>
  );
};