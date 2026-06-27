import { useState, useEffect } from 'react';
import { NICHES, type NicheConfig } from './data/mockData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ValueProps } from './components/ValueProps';
import { Catalog } from './components/Catalog';
import { ContactForm } from './components/ContactForm';
import { SocialProof } from './components/SocialProof';
import { FAQ } from './components/FAQ';
import { Footer } from './components/Footer';

function App() {
  // State for theme and active niche
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem('theme');
    return saved === 'dark';
  });

  const [currentNiche, setCurrentNiche] = useState<NicheConfig>(() => {
    // Default initial niche is technology/SaaS
    return NICHES.tecnologia;
  });

  // State to pass product clicks from Catalog/Cards down to Contact Form
  const [selectedProduct, setSelectedProduct] = useState<string>('');

  useEffect(() => {
    const root = document.documentElement;
    let primary = currentNiche.primaryRGB;
    let primaryHover = currentNiche.primaryHoverRGB;

    if (darkMode) {
      if (currentNiche.id === 'tecnologia') {
        primary = "129 140 248"; // Vivid Indigo/Violet
        primaryHover = "165 180 252";
      } else if (currentNiche.id === 'imobiliaria') {
        primary = "212 180 135"; // Bright Champagne Gold
        primaryHover = "230 205 170";
      } else if (currentNiche.id === 'estetica') {
        primary = "244 114 182"; // Bright Rose Pink
        primaryHover = "249 168 212";
      }
    }

    root.style.setProperty('--primary', primary);
    root.style.setProperty('--primary-hover', primaryHover);
  }, [currentNiche, darkMode]);

  // 2. DARK MODE INJECTION
  // Handles adding/removing the 'dark' class on documentElement for Tailwind support
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const handleNicheChange = (nicheKey: string) => {
    if (NICHES[nicheKey]) {
      setCurrentNiche(NICHES[nicheKey]);
      setSelectedProduct(''); // Clear selection on niche swap
    }
  };

  const handleSelectProduct = (productName: string) => {
    setSelectedProduct(productName);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className="min-h-screen w-full bg-brand-bg text-txt-primary transition-colors duration-400 selection:bg-primary/20 selection:text-primary">
      {/* NAVBAR */}
      <Navbar
        currentNiche={currentNiche}
        setNiche={handleNicheChange}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />

      {/* HERO SECTION */}
      <Hero currentNiche={currentNiche} />

      {/* PROPOSTA DE VALOR */}
      <ValueProps currentNiche={currentNiche} />

      {/* VITRINE / CATÁLOGO DINÂMICO */}
      <Catalog
        currentNiche={currentNiche}
        onSelectProduct={handleSelectProduct}
      />

      {/* CAPTAÇÃO DE LEAD / CONTATO */}
      <ContactForm
        currentNiche={currentNiche}
        selectedProduct={selectedProduct}
      />

      {/* PROVA SOCIAL */}
      <SocialProof />

      {/* PERGUNTAS FREQUENTES */}
      <FAQ />

      {/* FOOTER */}
      <Footer currentNiche={currentNiche} />
    </div>
  );
}

export default App;
