import React, { useState, useEffect, useRef } from 'react';
import { Language, Theme, Product } from '../types';
import { getTranslation } from '../utils/localization';
import { ALL_PRODUCTS_FR, ALL_PRODUCTS_EN } from '../data/products';

interface HeaderProps {
  onNavigate: (page: string) => void;
  onProductSelect: (product: Product) => void;
  cartCount: number;
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

interface MenuItem {
    label: string;
    id: string;
    children?: { label: string; id: string }[];
}

export const Header: React.FC<HeaderProps> = ({ 
  onNavigate, 
  onProductSelect,
  cartCount, 
  language, 
  setLanguage,
  theme,
  setTheme
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [showDesktopResults, setShowDesktopResults] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  
  const searchContainerRef = useRef<HTMLDivElement>(null);
  
  const t = getTranslation(language).nav;
  const allProducts = language === 'fr' ? ALL_PRODUCTS_FR : ALL_PRODUCTS_EN;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
        if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
            setShowDesktopResults(false);
        }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const query = e.target.value;
      setSearchQuery(query);
      
      if (query.length > 2) {
          const results = allProducts.filter(p => 
              p.name.toLowerCase().includes(query.toLowerCase()) || 
              p.description.toLowerCase().includes(query.toLowerCase())
          ).slice(0, 5);
          setSearchResults(results);
          setShowDesktopResults(true);
      } else {
          setSearchResults([]);
          setShowDesktopResults(false);
      }
  };

  const menuItems: MenuItem[] = [
    { label: t.home, id: 'home' },
    {
      label: t.incense,
      id: 'encens-main',
      children: [
          { label: t.incenseSub1, id: 'encens-poudre' },
          { label: t.incenseSub2, id: 'parfums-huiles' }
      ]
    },
    {
        label: t.stones,
        id: 'stones-main',
        children: [
            { label: t.stonesSub1, id: 'pierres' },
            { label: t.stonesSub2, id: 'bijoux' }
        ]
    },
    {
        label: t.candles,
        id: 'candles-main',
        children: [
            { label: t.candlesSub1, id: 'bougies-neuvaines' },
            { label: t.candlesSub2, id: 'bougies-macumba' }
        ]
    },
    {
        label: t.amulets,
        id: 'amulets-main',
        children: [
            { label: t.amuletsSub1, id: 'talismans' },
            { label: t.amuletsSub2, id: 'pentacles' },
            { label: t.amuletsSub3, id: 'medailles' },
            { label: t.amuletsSub4, id: 'bagues' },
            { label: t.amuletsSub5, id: 'divers' }
        ]
    },
    { label: t.library, id: 'librairie' },
  ];

  const toggleLanguage = () => setLanguage(language === 'fr' ? 'en' : 'fr');
  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  const handleProductClick = (product: Product) => {
      onProductSelect(product);
      setSearchQuery('');
      setShowDesktopResults(false);
      setIsMobileMenuOpen(false);
  };

  const toggleMobileSubMenu = (id: string) => {
      setOpenSubMenu(openSubMenu === id ? null : id);
  };

  return (
    <>
      <header className={`fixed top-0 left-0 w-full z-[100] flex flex-col transition-all duration-300 ${isScrolled ? 'shadow-lg' : 'shadow-sm'}`}>
        
        {/* ÉTAGE PRINCIPAL : Header (Logo + Recherche + Actions) */}
        <div className="bg-white dark:bg-black py-3 px-4 transition-colors duration-300 relative z-20">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-6 md:gap-12">
                
                {/* Mobile Menu Button */}
                <div className="xl:hidden">
                    <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 text-gray-800 dark:text-white hover:text-gold-500 transition-colors">
                        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" /></svg>
                    </button>
                </div>

                {/* Logo Area */}
                <div className="flex items-center gap-4 cursor-pointer group" onClick={() => onNavigate('home')}>
                    <div className="relative w-14 h-14 md:w-16 md:h-16 overflow-hidden rounded-full border border-gold-100 dark:border-gold-900 shadow-sm group-hover:shadow-gold transition-all duration-500">
                        <img 
                            src="https://i.pinimg.com/1200x/47/be/6b/47be6b6e0f368886bbe1a588097469e3.jpg" 
                            alt="YCATE" 
                            className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                        />
                    </div>
                    <div className="flex flex-col justify-center">
                        <span className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white group-hover:text-gold-600 transition-colors">YCATE</span>
                    </div>
                </div>

                {/* Search Bar - White with Gold Border */}
                <div className="hidden md:flex flex-1 max-w-xl mx-auto relative z-50" ref={searchContainerRef}>
                    <div className="w-full flex group">
                        <input 
                            type="text" 
                            className="w-full h-11 pl-5 pr-4 rounded-l-full border border-r-0 border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 focus:bg-white focus:border-gold-500 focus:ring-0 text-gray-800 dark:text-white placeholder-gray-400 transition-all text-sm"
                            placeholder={t.searchPlaceholder}
                            value={searchQuery}
                            onChange={handleSearchChange}
                            onFocus={() => searchQuery.length > 2 && setShowDesktopResults(true)}
                        />
                        <button className="bg-gold-500 hover:bg-gold-600 text-white px-6 h-11 rounded-r-full transition-all flex items-center justify-center shadow-md hover:shadow-lg">
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                        </button>
                    </div>

                    {/* Desktop Search Results Dropdown */}
                    {showDesktopResults && (
                        <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 rounded-xl shadow-2xl border border-gold-100 dark:border-gray-700 overflow-hidden z-[60] animate-fade-in-up">
                             {searchResults.length > 0 ? (
                                <ul>
                                    {searchResults.map(product => (
                                        <li 
                                            key={product.id}
                                            onClick={() => handleProductClick(product)}
                                            className="px-4 py-3 hover:bg-gold-50 dark:hover:bg-gray-700 cursor-pointer flex items-center border-b border-gray-50 dark:border-gray-700 last:border-0 group"
                                        >
                                            <img src={product.image} alt={product.name} className="w-10 h-10 object-cover rounded mr-3 border border-gray-100 dark:border-gray-600" />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-sm font-medium text-gray-900 dark:text-white truncate group-hover:text-gold-600 transition-colors">{product.name}</p>
                                                <p className="text-xs text-gold-500 font-bold">{product.price} €</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <div className="p-4 text-center text-sm text-gray-500">Aucun résultat trouvé.</div>
                            )}
                        </div>
                    )}
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-3 md:gap-4">
                     {/* Mobile Search Trigger */}
                     <button className="md:hidden text-gray-800 dark:text-white p-2" onClick={() => setIsMobileMenuOpen(true)}>
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    </button>

                    <button onClick={toggleTheme} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors">
                        {theme === 'light' ? '🌙' : '☀️'}
                    </button>
                    <button onClick={toggleLanguage} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 font-bold text-xs transition-colors">
                        {language === 'fr' ? 'EN' : 'FR'}
                    </button>
                    
                    {/* Bouton Connexion */}
                    <button 
                        onClick={() => onNavigate('account')}
                        className="hidden md:flex items-center gap-2 bg-gray-900 dark:bg-white text-white dark:text-black hover:bg-gold-600 dark:hover:bg-gold-400 px-6 py-2.5 rounded-full transition-all shadow-lg hover:shadow-gold duration-300 text-xs font-bold uppercase tracking-widest"
                    >
                        <span>Connexion</span>
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    </button>
                    
                    {/* Icone Connexion Mobile */}
                    <button onClick={() => onNavigate('account')} className="md:hidden p-2 text-gray-800 dark:text-white">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    </button>
                </div>
            </div>
        </div>

        {/* ÉTAGE SECONDAIRE : Barre de Navigation (Menu) */}
        <div className="hidden xl:block bg-white dark:bg-black border-t border-gray-100 dark:border-gray-800 border-b border-gold-200/50 dark:border-gold-900/30 shadow-sm">
            <div className="max-w-7xl mx-auto px-4">
                <nav className="flex items-center justify-center space-x-2">
                    {menuItems.map((item) => (
                        <div 
                            key={item.id} 
                            className="relative group"
                            onMouseEnter={() => setActiveDropdown(item.id)}
                            onMouseLeave={() => setActiveDropdown(null)}
                        >
                            <button
                                onClick={() => { if (!item.children) onNavigate(item.id); }}
                                className={`
                                    px-5 py-4 text-[13px] font-bold uppercase tracking-wider flex items-center transition-all duration-300
                                    ${activeDropdown === item.id ? 'text-gold-600 bg-gold-50 dark:bg-gray-900' : 'text-gray-800 dark:text-gray-200 hover:text-gold-600 dark:hover:text-gold-400'}
                                `}
                            >
                                {item.label}
                                {item.children && (
                                    <svg className={`w-3 h-3 ml-2 transition-transform duration-300 ${activeDropdown === item.id ? 'rotate-180 text-gold-500' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                )}
                            </button>

                            {/* Mega Menu / Dropdown */}
                            {item.children && (
                                <div className={`
                                    absolute top-full left-0 pt-0 min-w-[240px] transform transition-all duration-200 origin-top z-40
                                    ${activeDropdown === item.id ? 'opacity-100 scale-y-100 visible' : 'opacity-0 scale-y-95 invisible'}
                                `}>
                                    <div className="bg-white dark:bg-black shadow-xl border border-gray-100 dark:border-gray-800 border-t-2 border-t-gold-500 rounded-b-md overflow-hidden">
                                        {item.children.map((child) => (
                                            <button
                                                key={child.id}
                                                onClick={() => onNavigate(child.id)}
                                                className="block w-full text-left px-6 py-3 text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gold-50 dark:hover:bg-gray-900 hover:text-gold-600 dark:hover:text-gold-400 transition-colors border-b border-gray-50 dark:border-gray-900 last:border-0"
                                            >
                                                {child.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </nav>
            </div>
        </div>
      </header>

      {/* ===================================================================================
          MENU MOBILE (TIROIR LATÉRAL)
          =================================================================================== */}
      <div 
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[150] transition-opacity duration-300 xl:hidden ${
            isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      <div 
        className={`fixed top-0 left-0 h-full w-[85%] max-w-[340px] bg-white dark:bg-black z-[160] shadow-2xl transform transition-transform duration-300 ease-out xl:hidden flex flex-col border-r border-gold-100 dark:border-gray-800 ${
            isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
          {/* Drawer Header */}
          <div className="flex items-center justify-between p-5 border-b border-gray-100 dark:border-gray-800">
               <div className="flex items-center gap-2">
                   <img src="https://i.pinimg.com/1200x/47/be/6b/47be6b6e0f368886bbe1a588097469e3.jpg" className="w-8 h-8 rounded-full border border-gold-200" alt="Logo"/>
                   <span className="font-serif text-lg font-bold text-gray-900 dark:text-white">YCATE</span>
               </div>
               <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-gray-50 dark:bg-gray-900 rounded-full text-gray-500 hover:text-red-500 transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
               </button>
          </div>

          <div className="flex-1 overflow-y-auto py-6 px-5">
              
              {/* Recherche Mobile */}
              <div className="mb-8 relative">
                  <div className="relative">
                    <input 
                        type="text" 
                        placeholder={t.searchPlaceholder}
                        value={searchQuery}
                        onChange={handleSearchChange}
                        className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white text-sm rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:border-gold-500 focus:ring-1 focus:ring-gold-500 transition-all"
                    />
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    </div>
                  </div>
                  
                  {/* Résultats Mobile */}
                  {searchQuery.length > 2 && (
                      <div className="mt-2 bg-white dark:bg-gray-900 border border-gold-100 dark:border-gray-700 rounded-lg shadow-lg z-10">
                          {searchResults.length > 0 ? (
                              <ul>
                                  {searchResults.map(p => (
                                      <li key={p.id} onClick={() => handleProductClick(p)} className="p-3 border-b border-gray-100 dark:border-gray-800 flex items-center gap-3 active:bg-gold-50 dark:active:bg-gray-800">
                                          <img src={p.image} alt={p.name} className="w-10 h-10 object-cover rounded border border-gray-100 dark:border-gray-700"/>
                                          <div className="flex-1">
                                            <p className="text-sm font-medium text-gray-900 dark:text-white line-clamp-1">{p.name}</p>
                                            <p className="text-xs text-gold-500 font-bold">{p.price} €</p>
                                          </div>
                                      </li>
                                  ))}
                              </ul>
                          ) : (
                              <p className="p-4 text-sm text-gray-500 text-center">Aucun résultat.</p>
                          )}
                      </div>
                  )}
              </div>

              {/* Navigation Links Accordion */}
              <div className="space-y-2">
                  {menuItems.map((item) => (
                      <div key={item.id} className="border-b border-gray-50 dark:border-gray-800 last:border-0 pb-1">
                          {item.children ? (
                              <div>
                                  <button 
                                    onClick={() => toggleMobileSubMenu(item.id)}
                                    className="w-full flex items-center justify-between py-3 text-base font-bold uppercase text-gray-800 dark:text-gray-200 hover:text-gold-600 transition-colors"
                                  >
                                      {item.label}
                                      <div className={`transition-transform duration-300 ${openSubMenu === item.id ? 'rotate-180 text-gold-500' : 'text-gray-400'}`}>
                                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                                      </div>
                                  </button>
                                  <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openSubMenu === item.id ? 'max-h-96 opacity-100 mb-2' : 'max-h-0 opacity-0'}`}>
                                      <div className="pl-4 border-l-2 border-gold-200 dark:border-gold-900 ml-1 space-y-2 mt-1">
                                          {item.children.map(child => (
                                              <button 
                                                key={child.id}
                                                onClick={() => { onNavigate(child.id); setIsMobileMenuOpen(false); }}
                                                className="block w-full text-left py-2 px-3 text-sm text-gray-600 dark:text-gray-400 active:text-gold-600 hover:text-gold-600 transition-colors rounded-r-md hover:bg-gold-50 dark:hover:bg-gray-900"
                                              >
                                                  {child.label}
                                              </button>
                                          ))}
                                      </div>
                                  </div>
                              </div>
                          ) : (
                              <button 
                                onClick={() => { onNavigate(item.id); setIsMobileMenuOpen(false); }}
                                className="w-full text-left py-3 text-base font-bold uppercase text-gray-800 dark:text-gray-200 hover:text-gold-600 transition-colors"
                              >
                                  {item.label}
                              </button>
                          )}
                      </div>
                  ))}
              </div>
          </div>

          <div className="p-5 bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
              <button 
                onClick={() => { onNavigate('account'); setIsMobileMenuOpen(false); }}
                className="w-full bg-gold-500 text-white py-3.5 rounded-lg font-bold text-sm uppercase tracking-widest shadow-lg hover:bg-gold-600 active:scale-95 transition-all mb-4"
              >
                  {t.mobileLogin}
              </button>
              <div className="text-center">
                   <p className="text-[10px] text-gray-400 uppercase tracking-widest">© YCATE Sarl 2024</p>
              </div>
          </div>
      </div>
    </>
  );
};