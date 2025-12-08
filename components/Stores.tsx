import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../utils/localization';

interface StoresProps {
  language: Language;
}

export const Stores: React.FC<StoresProps> = ({ language }) => {
  const t = getTranslation(language).storesPage;

  return (
    <section className="bg-parchment dark:bg-gray-900 transition-colors duration-300 min-h-[80vh]">
        <div className="relative h-[40vh] bg-gray-900 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 opacity-20">
                 <img src="images/slide-2.jpg" alt="Ambiance boutique" className="w-full h-full object-cover"/>
            </div>
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="relative z-10 text-center px-4 animate-on-scroll">
                <span className="text-gold-500 text-xs font-bold tracking-[0.3em] uppercase mb-4 block">
                    {t.subtitle}
                </span>
                <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">
                    {t.title}
                </h1>
                <div className="w-24 h-1 bg-gold-500 mx-auto rounded-full"></div>
            </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                
                <div className="animate-on-scroll">
                    <div className="bg-white dark:bg-gray-800 p-8 md:p-12 rounded-xl shadow-lg border-t-4 border-gold-500 relative overflow-hidden">
                         <div className="absolute top-0 right-0 w-24 h-24 bg-gold-500/10 dark:bg-gold-500/5 rounded-bl-full -mr-10 -mt-10"></div>
                         
                         <h2 className="text-3xl font-serif text-gray-900 dark:text-white mb-2">{t.mainStore.name}</h2>
                         <p className="text-gold-600 dark:text-gold-400 font-bold uppercase tracking-wider text-sm mb-6 flex items-center">
                            <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                            {t.mainStore.city}
                         </p>

                         <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-8 italic">
                             {t.mainStore.desc}
                         </p>

                         <div className="space-y-6">
                             <div>
                                 <h3 className="font-bold text-gray-900 dark:text-white mb-2 flex items-center">
                                     <span className="w-8 h-8 rounded-full bg-gold-100 dark:bg-gray-700 flex items-center justify-center text-gold-600 mr-3 text-sm">📍</span>
                                     Adresse
                                 </h3>
                                 <p className="text-gray-600 dark:text-gray-400 ml-11">{t.mainStore.address}</p>
                             </div>

                             <div>
                                 <h3 className="font-bold text-gray-900 dark:text-white mb-2 flex items-center">
                                     <span className="w-8 h-8 rounded-full bg-gold-100 dark:bg-gray-700 flex items-center justify-center text-gold-600 mr-3 text-sm">🕒</span>
                                     {t.mainStore.hoursTitle}
                                 </h3>
                                 <ul className="text-gray-600 dark:text-gray-400 ml-11 space-y-1 text-sm">
                                     {t.mainStore.hours.map((hour: string, idx: number) => (
                                         <li key={idx}>{hour}</li>
                                     ))}
                                 </ul>
                             </div>

                             <div>
                                  <h3 className="font-bold text-gray-900 dark:text-white mb-3 flex items-center">
                                     <span className="w-8 h-8 rounded-full bg-gold-100 dark:bg-gray-700 flex items-center justify-center text-gold-600 mr-3 text-sm">✨</span>
                                     Services
                                 </h3>
                                 <div className="flex flex-wrap gap-2 ml-11">
                                     {t.mainStore.services.map((service: string, idx: number) => (
                                         <span key={idx} className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 px-3 py-1 text-xs rounded-full">
                                             {service}
                                         </span>
                                     ))}
                                 </div>
                             </div>
                         </div>
                    </div>
                </div>

                <div className="h-full min-h-[400px] bg-gray-200 dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg relative animate-on-scroll group">
                     <div className="absolute inset-0 bg-gray-800 flex items-center justify-center">
                        <div className="text-center p-8">
                             <div className="w-20 h-20 bg-gold-500/20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse">
                                <svg className="w-10 h-10 text-gold-500" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                             </div>
                             <h3 className="text-white font-serif text-2xl mb-2">{t.mainStore.city}</h3>
                             <p className="text-gray-400 mb-6">{t.mainStore.address}</p>
                             <a 
                                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(t.mainStore.address + ' ' + t.mainStore.city)}`} 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="inline-block bg-white text-gray-900 px-6 py-3 rounded-full font-bold text-sm hover:bg-gold-500 hover:text-white transition-all transform hover:scale-105"
                             >
                                 {t.mapBtn}
                             </a>
                        </div>
                     </div>
                </div>

            </div>
        </div>
    </section>
  );
};