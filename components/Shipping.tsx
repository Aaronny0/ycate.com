import React from 'react';
import { Language } from '../types';
import { getTranslation } from '../utils/localization';

interface ShippingProps {
  language: Language;
}

export const Shipping: React.FC<ShippingProps> = ({ language }) => {
  const t = getTranslation(language).shippingPage;

  return (
    <section className="py-24 bg-parchment dark:bg-gray-900 text-gray-800 dark:text-gray-300 transition-colors duration-300 min-h-[60vh]">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-16 animate-on-scroll">
           <span className="text-gold-500 dark:text-gold-400 text-xs font-bold tracking-[0.2em] uppercase mb-3 block">
            {language === 'fr' ? 'Service Logistique' : 'Logistics Service'}
          </span>
          <h1 className="text-4xl md:text-5xl font-serif text-gray-900 dark:text-white mb-6 section-title-underline">
            {t.title}
          </h1>
          {t.intro && <p className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">{t.intro}</p>}
        </div>
        
        <div className="space-y-16">
            <div className="bg-white dark:bg-gray-800/50 p-8 rounded-2xl border border-gray-100 dark:border-gray-700 animate-on-scroll shadow-sm hover:shadow-lg transition-shadow">
                <div className="flex items-center mb-6">
                    <span className="text-4xl mr-4">{t.sections.zones.icon}</span>
                    <h2 className="text-2xl font-serif font-bold text-gray-900 dark:text-gold-400">{t.sections.zones.title}</h2>
                </div>
                <p className="mb-6 text-gray-600 dark:text-gray-300">{t.sections.zones.content}</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {t.sections.zones.list.map((item: string, idx: number) => (
                        <div key={idx} className="bg-parchment dark:bg-gray-900 p-4 rounded-lg border-l-4 border-gold-400 shadow-sm">
                            <p className="text-sm font-medium">{item}</p>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl border border-gold-100 dark:border-gray-800 animate-on-scroll">
                 <div className="flex items-center mb-6">
                    <span className="text-4xl mr-4">{t.sections.preparation.icon}</span>
                    <h2 className="text-2xl font-serif font-bold text-gray-900 dark:text-gold-400">{t.sections.preparation.title}</h2>
                </div>
                <p className="mb-4 text-gray-600 dark:text-gray-300">{t.sections.preparation.content}</p>
                <div className="bg-gold-50 dark:bg-gray-800 p-6 rounded-xl border border-gold-200 dark:border-gold-900/30">
                     <p className="font-semibold text-gold-800 dark:text-gold-300">{t.sections.preparation.highlight}</p>
                </div>
            </div>

            <div className="animate-on-scroll">
                <div className="flex items-center mb-6">
                    <span className="text-4xl mr-4">{t.sections.modes.icon}</span>
                    <h2 className="text-2xl font-serif font-bold text-gray-900 dark:text-gold-400">{t.sections.modes.title}</h2>
                </div>
                <p className="mb-6 text-gray-600 dark:text-gray-400">{t.sections.modes.content}</p>
                
                <div className="overflow-x-auto rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-gold-500 text-white">
                                {t.sections.modes.table.headers.map((header: string, idx: number) => (
                                    <th key={idx} className="p-4 font-serif text-sm tracking-wider uppercase border-b border-gold-600">{header}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-100 dark:divide-gray-700">
                            {t.sections.modes.table.rows.map((row: string[], idx: number) => (
                                <tr key={idx} className="hover:bg-gold-50 dark:hover:bg-gray-700/50 transition-colors">
                                    <td className="p-4 font-bold text-gray-900 dark:text-white w-1/4">{row[0]}</td>
                                    <td className="p-4 text-gray-700 dark:text-gray-300 w-1/4">{row[1]}</td>
                                    <td className="p-4 text-gray-600 dark:text-gray-400 text-sm">{row[2]}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-on-scroll">
                {t.sections.payment.subsections.map((sub: any, idx: number) => (
                    <div key={idx} className="bg-white dark:bg-gray-800/50 p-8 rounded-2xl border border-gray-100 dark:border-gray-700">
                        <div className="flex items-center mb-4">
                             {idx === 0 && <span className="text-3xl mr-3">💰</span>}
                             {idx === 1 && <span className="text-3xl mr-3">💳</span>}
                            <h3 className="text-xl font-bold text-gray-900 dark:text-white">{sub.subtitle}</h3>
                        </div>
                        {sub.text && <p className="text-gray-600 dark:text-gray-300 text-sm mb-4 leading-relaxed">{sub.text}</p>}
                        {sub.list && (
                            <ul className="space-y-3">
                                {sub.list.map((item: string, i: number) => (
                                    <li key={i} className="flex items-start text-sm text-gray-600 dark:text-gray-400">
                                        <span className="text-gold-500 mr-2">✔</span>
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                ))}
            </div>

             <div className="bg-gradient-to-r from-gray-900 to-gray-800 dark:from-black dark:to-gray-900 text-white p-10 rounded-2xl shadow-xl animate-on-scroll flex flex-col items-start">
                <div className="mb-0">
                     <div className="flex items-center mb-4">
                        <span className="text-4xl mr-4">{t.sections.tracking.icon}</span>
                        <h2 className="text-2xl font-serif font-bold text-gold-400">{t.sections.tracking.title}</h2>
                    </div>
                     <p className="mb-4 text-gray-300">{t.sections.tracking.content}</p>
                     <p className="text-white font-medium bg-white/10 p-4 rounded-lg border border-white/10">{t.sections.tracking.highlight}</p>
                </div>
            </div>

        </div>
      </div>
    </section>
  );
};