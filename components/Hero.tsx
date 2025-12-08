import React, { useState, useEffect } from 'react';
import { Language } from '../types';
import { getTranslation } from '../utils/localization';

interface HeroProps {
  language: Language;
}

const SLIDES = [
    { 
        id: 1, 
        image: 'https://images.unsplash.com/photo-1515233519889-a5e22709292a?q=80&w=2070&auto=format&fit=crop', 
        alt: 'Encensoir et fumée sacrée', 
        title: 'Illuminez Votre Chemin', 
        subtitle: "Purification et élévation de l'esprit" 
    },
    { 
        id: 2, 
        image: 'https://images.unsplash.com/photo-1592398579089-7e56b461875c?q=80&w=2070&auto=format&fit=crop', 
        alt: 'Boule de cristal', 
        title: 'Vision et Clairvoyance', 
        subtitle: "Lisez les signes du destin" 
    },
    { 
        id: 3, 
        image: 'https://images.unsplash.com/photo-1565611484214-3a7891280386?q=80&w=2070&auto=format&fit=crop', 
        alt: 'Statuette Bouddha Doré', 
        title: 'Sérénité Intérieure', 
        subtitle: "Trouvez la paix et l'harmonie" 
    },
    { 
        id: 4, 
        image: 'https://images.unsplash.com/photo-1519682577862-22b62b24e493?q=80&w=2070&auto=format&fit=crop', 
        alt: 'Livre ouvert et savoir', 
        title: 'La Sagesse des Anciens', 
        subtitle: "Explorez les secrets de la connaissance" 
    },
    { 
        id: 5, 
        image: 'https://images.unsplash.com/photo-1570534571987-a36c5b967664?q=80&w=2070&auto=format&fit=crop', 
        alt: 'Bougies de toutes les couleurs', 
        title: 'Rituels et Intentions', 
        subtitle: "La magie des couleurs et du feu" 
    },
];

export const Hero: React.FC<HeroProps> = ({ language }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      handleSlideChange((currentSlide + 1) % SLIDES.length);
    }, 7000);

    return () => clearInterval(timer);
  }, [currentSlide]);

  const handleSlideChange = (index: number) => {
    if (isAnimating || index === currentSlide) return;
    setIsAnimating(true);
    setCurrentSlide(index);
    setTimeout(() => setIsAnimating(false), 1500);
  };

  const content = { title: SLIDES[currentSlide].title, subtitle: SLIDES[currentSlide].subtitle };

  return (
    <div className="relative h-[35vh] md:h-[55vh] w-full flex items-center justify-center overflow-hidden bg-gray-900 transition-all duration-500">
      
      {SLIDES.map((slide, index) => (
        <div 
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
        >
            <img 
              src={slide.image} 
              alt={slide.alt} 
              className={`w-full h-full object-cover object-center transition-transform duration-[10000ms] ease-linear ${index === currentSlide ? 'scale-110' : 'scale-100'}`}
            />
            
            {/* Dégradé complexe pour meilleure lisibilité */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-black/70 md:bg-gradient-to-r md:from-black/60 md:via-transparent md:to-black/30"></div>
        </div>
      ))}

      {/* Contenu textuel */}
      <div className="relative z-20 text-center text-white p-4 max-w-7xl mx-auto w-full flex flex-col items-center justify-center h-full pointer-events-none pb-8 md:pb-0">
        <div key={currentSlide} className="flex flex-col items-center">
           <div className="overflow-hidden mb-2 md:mb-4">
             <p className="text-gold-300 font-sans tracking-[0.2em] md:tracking-[0.4em] uppercase text-[10px] md:text-sm font-bold drop-shadow-md animate-fade-in-up" style={{ animationDelay: '100ms' }}>
               {content.subtitle}
             </p>
           </div>
           
           <h1 className="text-2xl sm:text-4xl md:text-6xl font-serif font-bold mb-2 drop-shadow-2xl leading-tight text-white animate-fade-in-up" style={{ animationDelay: '300ms' }}>
             {content.title}
           </h1>
        </div>
      </div>

      {/* Indicateurs de slide */}
      <div className="absolute bottom-4 left-0 right-0 z-20 flex justify-center space-x-2 md:space-x-4">
          {SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => handleSlideChange(idx)}
                className={`h-1 rounded-full transition-all duration-500 shadow-lg ${idx === currentSlide ? 'bg-gold-500 w-8 md:w-12' : 'bg-white/30 w-4 md:w-6 hover:bg-white hover:w-8'}`}
                aria-label={`Go to slide ${idx + 1}`}
              />
          ))}
      </div>
      
    </div>
  );
};