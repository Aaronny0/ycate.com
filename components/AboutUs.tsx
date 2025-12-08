import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../utils/localization';

interface AboutUsProps {
  language: Language;
}

export const AboutUs: React.FC<AboutUsProps> = ({ language }) => {
  const t = getTranslation(language).aboutPage;

  const Separator = () => (
    <div className="flex items-center justify-center py-16 opacity-60 animate-on-scroll">
      <span className="h-px w-12 bg-gold-300 dark:bg-gold-700"></span>
      <span className="mx-4 text-gold-500 text-xl font-serif italic">✦</span>
      <span className="h-px w-12 bg-gold-300 dark:bg-gold-700"></span>
    </div>
  );

  return (
    <div className="bg-parchment dark:bg-gray-900 transition-colors duration-300 min-h-screen pt-12">
      
      <div className="relative pt-20 pb-12 px-4 text-center max-w-4xl mx-auto animate-on-scroll">
        <span className="text-gold-500 dark:text-gold-400 text-xs font-bold tracking-[0.3em] uppercase mb-4 block">
          L'Esprit de la Maison
        </span>
        <h1 className="text-4xl md:text-6xl font-serif text-gray-900 dark:text-white mb-8 leading-tight section-title-underline pb-8">
          {t.mainTitle}
        </h1>
      </div>

      <div className="max-w-3xl mx-auto px-6 pb-32">
        
        <section className="animate-on-scroll">
            <h2 className="text-2xl md:text-3xl font-serif text-center text-gray-800 dark:text-gray-100 mb-8 italic">
               {t.creation.title}
            </h2>
            <div className="prose prose-lg prose-stone dark:prose-invert max-w-none font-light leading-relaxed text-justify text-gray-600 dark:text-gray-300">
                <p className="first-letter:text-6xl first-letter:font-serif first-letter:text-gold-500 first-letter:font-bold first-letter:mr-3 first-letter:float-left first-letter:leading-none">
                  {t.creation.content}
                </p>
            </div>
        </section>

        <Separator />

        <section className="animate-on-scroll">
            <h2 className="text-2xl md:text-3xl font-serif text-center text-gray-800 dark:text-gray-100 mb-8 italic">
               {t.partnership.title}
            </h2>
            <div className="prose prose-lg prose-stone dark:prose-invert max-w-none font-light leading-relaxed text-justify text-gray-600 dark:text-gray-300">
                <p>{t.partnership.content}</p>
            </div>
        </section>

        <div className="mt-24 text-center animate-on-scroll">
            <div className="inline-block border border-gold-300 dark:border-gold-700 p-8">
                <span className="font-serif text-4xl text-gold-600 dark:text-gold-400 block mb-2">Ycate</span>
                <span className="text-[10px] uppercase tracking-[0.4em] text-gray-500 dark:text-gray-400">Excellence & Spiritualité</span>
            </div>
        </div>

      </div>
    </div>
  );
};