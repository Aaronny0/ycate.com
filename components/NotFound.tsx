import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../utils/localization';

interface NotFoundProps {
  language: Language;
  onNavigate: (page: string) => void;
}

export const NotFound: React.FC<NotFoundProps> = ({ language, onNavigate }) => {
  const t = getTranslation(language).notFound;

  return (
    <section className="min-h-screen flex items-center justify-center bg-parchment dark:bg-gray-900 overflow-hidden relative">
      <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-gold-200/20 dark:bg-gold-800/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-brandBrown/5 dark:bg-brandBrown/10 rounded-full blur-[100px] pointer-events-none"></div>
      
      <div className="max-w-6xl w-full mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        <div className="flex flex-col items-center md:items-start text-center md:text-left z-10 animate-on-scroll">
          <h1 className="text-[120px] md:text-[180px] leading-none font-serif font-bold text-gold-500 opacity-90 tracking-tighter drop-shadow-sm">
            {t.oops}
          </h1>
          <h2 className="text-3xl md:text-5xl font-serif text-gray-800 dark:text-gray-100 mb-8 mt-[-20px] md:mt-[-40px]">
            {t.message}
          </h2>
          
          <div className="w-24 h-1 bg-gray-900 dark:bg-gold-500 rounded-full mb-10"></div>
          
          <button 
            onClick={() => onNavigate('home')}
            className="bg-gold-500 hover:bg-gold-600 text-white text-lg md:text-xl font-bold py-4 px-10 rounded-full shadow-lg transition-transform transform hover:scale-105 active:scale-95 tracking-wide"
          >
            {t.button}
          </button>
        </div>

        <div className="flex justify-center md:justify-end animate-on-scroll" style={{ transitionDelay: '200ms' }}>
           <div className="relative w-full max-w-md aspect-[3/4]">
             <img 
               src="https://images.unsplash.com/photo-1605806616949-1e87b487bc2a?q=80&w=1000&auto=format&fit=crop" 
               alt="Statue Spirituelle"
               className="w-full h-full object-cover rounded-2xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-700"
               style={{ maskImage: 'linear-gradient(to bottom, black 80%, transparent 100%)' }}
             />
             
             <div className="absolute inset-0 bg-gold-400/20 blur-[60px] -z-10 rounded-full"></div>
           </div>
        </div>
        
      </div>
    </section>
  );
};