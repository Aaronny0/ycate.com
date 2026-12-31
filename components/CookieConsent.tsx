import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { getTranslation } from '../utils/localization';

interface CookieConsentProps {
  language: Language;
}

export const CookieConsent: React.FC<CookieConsentProps> = ({ language }) => {
  const [isVisible, setIsVisible] = useState(false);
  const t = getTranslation(language).cookies;

  useEffect(() => {
    const consent = localStorage.getItem('ycate-cookie-consent');
    if (!consent) {
      setTimeout(() => setIsVisible(true), 2000); // Delay appearance
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('ycate-cookie-consent', 'accepted');
    setIsVisible(false);
  };

  const handleDecline = () => {
    localStorage.setItem('ycate-cookie-consent', 'declined');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-20 md:bottom-4 left-4 right-4 z-[100] bg-white/80 dark:bg-gray-900/80 backdrop-blur-lg border border-gold-400/30 rounded-lg shadow-2xl p-6 md:p-8 animate-fade-in-up max-w-4xl mx-auto">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex-1">
            <h4 className="text-gold-600 dark:text-gold-400 font-serif font-bold text-lg mb-2">Cookies & Confidentialité</h4>
            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                {t.text}
            </p>
        </div>
        <div className="flex items-center space-x-4">
            <button 
                onClick={handleDecline}
                className="text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white text-xs uppercase tracking-widest font-bold px-4 py-2 transition-colors"
            >
                {t.decline}
            </button>
            <button 
                onClick={handleAccept}
                className="bg-gold-500 hover:bg-gold-600 text-white px-8 py-3 rounded-md text-xs uppercase tracking-widest font-bold shadow-lg transition-all transform hover:scale-105"
            >
                {t.accept}
            </button>
        </div>
      </div>
    </div>
  );
};