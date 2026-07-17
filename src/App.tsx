/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'motion/react';

// Modular component imports
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Differentiators from './components/Differentiators';
import Products from './components/Products';
import Gallery from './components/Gallery';
import InstagramSection from './components/InstagramSection';
import Reviews from './components/Reviews';
import LocationAndContact from './components/LocationAndContact';
import Footer from './components/Footer';
import FloatingControls from './components/FloatingControls';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  
  // Theme dark-mode state initialized with localstorage persistence
  const [isDarkMode, setIsDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('kinata_theme');
      return saved === 'dark';
    } catch {
      return false;
    }
  });

  // Handle document class injection for Tailwind v4 dark: rules
  useEffect(() => {
    try {
      const root = window.document.documentElement;
      if (isDarkMode) {
        root.classList.add('dark');
        localStorage.setItem('kinata_theme', 'dark');
      } else {
        root.classList.remove('dark');
        localStorage.setItem('kinata_theme', 'light');
      }
    } catch (e) {
      console.error("Erro ao alternar o tema do sistema", e);
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
  };

  return (
    <>
      {/* Premium Loader Screensheet */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <Loader onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main Website Wrapper */}
      <div 
        className={`min-h-screen flex flex-col font-sans transition-colors duration-500 overflow-x-hidden ${
          isDarkMode ? 'bg-neutral-950 text-neutral-100' : 'bg-brand-bg text-brand-text'
        }`}
      >
        {/* Navigation bar */}
        <Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />

        {/* Content sections wrapper */}
        <main className="flex-grow">
          {/* Hero segment */}
          <Hero isDarkMode={isDarkMode} />

          {/* About Us history segment */}
          <About isDarkMode={isDarkMode} />

          {/* Core values differentials list */}
          <Differentiators isDarkMode={isDarkMode} />

          {/* Dynamic product card grid with interactive categories and detailed modals */}
          <Products isDarkMode={isDarkMode} />

          {/* Image Portfolio section with category filtering and interactive sliding Lightbox */}
          <Gallery isDarkMode={isDarkMode} />

          {/* Social feed simulation grid linking to actual Instagram profile */}
          <InstagramSection isDarkMode={isDarkMode} />

          {/* Testimonial slider presenting client review data */}
          <Reviews isDarkMode={isDarkMode} />

          {/* Address details, dynamic open/closed state indicator and Google Map iframe */}
          <LocationAndContact isDarkMode={isDarkMode} />
        </main>

        {/* Brand matching footer */}
        <Footer isDarkMode={isDarkMode} />

        {/* Floating actions (WhatsApp speed dial & Back to Top) */}
        <FloatingControls />
      </div>
    </>
  );
}
