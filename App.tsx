import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Universes } from './components/Universes';
import { TopSales } from './components/TopSales';
import { ProductGrid } from './components/ProductGrid';
import { Philosophy } from './components/Philosophy';
import { Footer } from './components/Footer';
import { LegalNotice } from './components/LegalNotice';
import { AboutUs } from './components/AboutUs';
import { CGV } from './components/CGV';
import { Shipping } from './components/Shipping';
import { CookieConsent } from './components/CookieConsent';
import { ContactUs } from './components/ContactUs';
import { MyAccount } from './components/MyAccount';
import { CategoryPage } from './components/CategoryPage';
import { AllCategoriesPage } from './components/AllCategoriesPage';
import { Stores } from './components/Stores';
import { NotFound } from './components/NotFound';
import { ProductDetailPage } from './components/ProductDetailPage';
import { Product, Language, Theme } from './types';
import { getTranslation } from './utils/localization';
import { CATEGORY_DATA, ALL_PRODUCTS_FR, ALL_PRODUCTS_EN } from './data/products';

const STATIC_PAGES = ['legal', 'cgv', 'about', 'shipping', 'contact', 'account', 'reseller'];

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartCount, setCartCount] = useState(0);
  const [language, setLanguage] = useState<Language>('fr');
  const [theme, setTheme] = useState<Theme>('light');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    window.scrollTo(0, 0);

    // Re-initialize intersection observer on page change to re-trigger animations
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
            }
        });
    }, {
        threshold: 0.1
    });

    document.querySelectorAll('.animate-on-scroll').forEach(el => {
        el.classList.remove('is-visible');
        observer.observe(el);
    });

    return () => observer.disconnect();
  }, [currentPage, selectedProduct]);

  const handleNavigate = (page: string) => {
    setSelectedProduct(null);
    setCurrentPage(page);
  };
  
  const handleProductSelect = (product: Product) => {
    setSelectedProduct(product);
    window.scrollTo(0, 0);
  };

  const handleBack = () => {
    setSelectedProduct(null);
  };

  const addToCart = (product: Product) => {
    setCartCount(prev => prev + 1);
  };

  const currentProducts = language === 'fr' ? ALL_PRODUCTS_FR : ALL_PRODUCTS_EN;
  
  // Selection spécifique pour les Top Ventes : Danda (lotion-11), Héliotrope (lotion-2), Paissa (lotion-7), Réussite (lotion-25)
  const topSalesIds = ['lotion-11', 'lotion-2', 'lotion-7', 'lotion-25'];
  const topSalesProducts = currentProducts
    .filter(p => topSalesIds.includes(p.id))
    .sort((a, b) => topSalesIds.indexOf(a.id) - topSalesIds.indexOf(b.id));

  const renderContent = () => {
    if (selectedProduct) {
      return (
        <ProductDetailPage
          product={selectedProduct}
          allProducts={currentProducts}
          onAddToCart={addToCart}
          onProductSelect={handleProductSelect}
          onBack={handleBack}
          language={language}
        />
      );
    }
    
    if (currentPage === 'home') return (
        <>
            <Hero language={language} />
            <Universes language={language} />
            <TopSales products={topSalesProducts} onAddToCart={addToCart} onProductSelect={handleProductSelect} language={language} />
            <ProductGrid 
              products={currentProducts.slice(0, 10)} 
              onAddToCart={addToCart}
              onProductSelect={handleProductSelect}
              language={language}
              onNavigate={handleNavigate}
            />
            <Philosophy language={language} />
        </>
    );

    if (currentPage === 'all-categories') {
      return <AllCategoriesPage language={language} onNavigate={handleNavigate} />;
    }

    if (STATIC_PAGES.includes(currentPage)) {
        if (currentPage === 'legal') return <LegalNotice language={language} />;
        if (currentPage === 'cgv') return <CGV language={language} />;
        if (currentPage === 'about') return <AboutUs language={language} />;
        if (currentPage === 'shipping') return <Shipping language={language} />;
        if (currentPage === 'contact') return <ContactUs language={language} />;
        if (currentPage === 'account') return <MyAccount language={language} />;
        if (currentPage === 'reseller') return <Stores language={language} />;
    }

    if (CATEGORY_DATA[currentPage]) {
        const configData = CATEGORY_DATA[currentPage];
        const pageConfig = {
            id: currentPage,
            title: language === 'fr' ? configData.fr.title : configData.en.title,
            subtitle: language === 'fr' ? configData.fr.subtitle : configData.en.subtitle,
            image: configData.image
        };
        const categoryProducts = currentProducts.filter(p => p.categoryId === currentPage);
        
        return (
            <CategoryPage 
                config={pageConfig} 
                products={categoryProducts} 
                onAddToCart={addToCart} 
                onProductSelect={handleProductSelect}
                language={language} 
            />
        );
    }

    return <NotFound language={language} onNavigate={handleNavigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col font-sans transition-colors duration-500 bg-parchment dark:bg-gray-900">
      <Header 
        onNavigate={handleNavigate}
        onProductSelect={handleProductSelect}
        cartCount={cartCount} 
        language={language} 
        setLanguage={setLanguage}
        theme={theme}
        setTheme={setTheme}
      />
      
      <main className="flex-grow pt-24 md:pt-28">
        {renderContent()}
      </main>

      <Footer language={language} onNavigate={handleNavigate} />
      <CookieConsent language={language} />
    </div>
  );
}