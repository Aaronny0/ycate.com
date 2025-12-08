import React, { useState } from 'react';
import { Language } from '../types';
import { getTranslation } from '../utils/localization';

interface MyAccountProps {
  language: Language;
}

export const MyAccount: React.FC<MyAccountProps> = ({ language }) => {
  const t = getTranslation(language).accountPage;
  const [isLoginMode, setIsLoginMode] = useState(true);

  // SVG Icons for Social Auth
  const GoogleIcon = () => (
    <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );

  const AppleIcon = () => (
    <svg className="w-5 h-5 mr-3 text-current" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.74 1.18 0 2.45-1.02 3.65-1.02 1.54.05 2.76.77 3.51 1.83-2.9 1.77-2.43 5.86.34 7.23-.59 1.61-1.43 3.19-2.58 4.19zm-3.8-13.6c.64-1.07 1.68-1.77 2.89-1.83.05 1.34-.63 2.63-1.63 3.29-.86.58-1.85.73-2.73.57-.1-1.12.59-2.31 1.47-2.03z"/>
    </svg>
  );

  return (
    <section className="min-h-[90vh] bg-parchment dark:bg-gray-900 transition-colors duration-300 flex items-center justify-center relative overflow-hidden py-10 md:py-20">
        
        {/* Background Atmosphere */}
        <div className="absolute inset-0 z-0">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold-400/5 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-normal"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gold-600/5 rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-normal"></div>
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] dark:opacity-[0.05]"></div>
        </div>

        <div className="relative z-10 w-full max-w-lg px-4">
            <div className="bg-white/80 dark:bg-black/60 backdrop-blur-xl border border-white/50 dark:border-white/10 shadow-2xl rounded-3xl overflow-hidden p-8 md:p-12 animate-fade-in-up">
                
                {/* Header Section */}
                <div className="text-center mb-10">
                    <img 
                        src="https://i.pinimg.com/1200x/47/be/6b/47be6b6e0f368886bbe1a588097469e3.jpg" 
                        alt="YCATE" 
                        className="w-20 h-20 rounded-full border-2 border-gold-200 mx-auto mb-6 shadow-gold"
                    />
                    <h1 className="text-3xl font-serif font-bold text-gray-900 dark:text-white mb-3">
                        {isLoginMode ? 'Connexion' : 'Inscription'}
                    </h1>
                    <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                        Accédez à votre espace sacré YCATE
                    </p>
                </div>

                {/* Social Login Buttons - Prominent */}
                <div className="space-y-4 mb-8">
                    <button className="w-full flex items-center justify-center bg-white dark:bg-gray-800 text-gray-700 dark:text-white border border-gray-200 dark:border-gray-700 font-bold py-3.5 px-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-all shadow-sm hover:shadow-md transform hover:-translate-y-0.5 duration-200">
                        <GoogleIcon />
                        <span className="text-sm tracking-wide">{isLoginMode ? 'Continuer avec Google' : "S'inscrire avec Google"}</span>
                    </button>
                    <button className="w-full flex items-center justify-center bg-black dark:bg-white text-white dark:text-black border border-transparent font-bold py-3.5 px-4 rounded-xl hover:bg-gray-900 dark:hover:bg-gray-100 transition-all shadow-sm hover:shadow-md transform hover:-translate-y-0.5 duration-200">
                        <AppleIcon />
                        <span className="text-sm tracking-wide">{isLoginMode ? 'Continuer avec Apple' : "S'inscrire avec Apple"}</span>
                    </button>
                </div>

                {/* Divider */}
                <div className="relative flex py-2 items-center mb-8">
                    <div className="flex-grow border-t border-gray-200 dark:border-gray-700"></div>
                    <span className="flex-shrink-0 mx-4 text-gray-400 text-[10px] uppercase tracking-[0.2em]">Ou par email</span>
                    <div className="flex-grow border-t border-gray-200 dark:border-gray-700"></div>
                </div>

                {/* Email Form */}
                <form className="space-y-5">
                    {!isLoginMode && (
                        <div className="grid grid-cols-2 gap-4">
                            <div className="group">
                                <input 
                                    type="text" 
                                    placeholder="Nom" 
                                    className="w-full px-4 py-3.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 transition-all dark:text-white placeholder-gray-400 text-sm" 
                                />
                            </div>
                            <div className="group">
                                <input 
                                    type="text" 
                                    placeholder="Prénom" 
                                    className="w-full px-4 py-3.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 transition-all dark:text-white placeholder-gray-400 text-sm" 
                                />
                            </div>
                        </div>
                    )}

                    <div className="group">
                        <input 
                            type="email" 
                            placeholder="Adresse Email"
                            className="w-full px-4 py-3.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 transition-all dark:text-white placeholder-gray-400 text-sm" 
                        />
                    </div>
                    
                    <div className="group">
                        <input 
                            type="password" 
                            placeholder="Mot de passe"
                            className="w-full px-4 py-3.5 bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500 transition-all dark:text-white placeholder-gray-400 text-sm" 
                        />
                        {isLoginMode && (
                            <div className="flex justify-end mt-2">
                                <a href="#" className="text-xs text-gold-600 hover:text-gold-700 dark:text-gold-400 transition-colors">Mot de passe oublié ?</a>
                            </div>
                        )}
                    </div>

                    <button 
                        type="submit" 
                        className="w-full bg-gradient-to-r from-gold-500 to-gold-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-gold/30 hover:from-gold-600 hover:to-gold-800 transition-all transform hover:scale-[1.01] uppercase tracking-widest text-xs mt-4"
                    >
                        {isLoginMode ? 'Se Connecter' : "S'inscrire"}
                    </button>
                </form>

                {/* Footer Switch */}
                <div className="mt-8 text-center pt-6 border-t border-gray-100 dark:border-gray-800">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        {isLoginMode ? "Vous n'avez pas de compte ?" : "Vous avez déjà un compte ?"}
                        <button 
                            onClick={() => setIsLoginMode(!isLoginMode)}
                            className="ml-2 text-gold-600 dark:text-gold-400 font-bold hover:underline focus:outline-none transition-colors"
                        >
                            {isLoginMode ? "Créer un compte" : "Se connecter"}
                        </button>
                    </p>
                </div>
            </div>
            
            <div className="text-center mt-8">
                <p className="text-[10px] text-gray-400 dark:text-gray-600 uppercase tracking-widest">
                    Protection des données & Confidentialité
                </p>
            </div>
        </div>
    </section>
  );
};