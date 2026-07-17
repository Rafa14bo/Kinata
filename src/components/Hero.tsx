/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { ChevronDown, ArrowRight, ShoppingBag } from 'lucide-react';
import { IMAGES } from '../data';

interface HeroProps {
  isDarkMode: boolean;
}

export default function Hero({ isDarkMode }: HeroProps) {
  const phoneFormatted = "5517996585175";
  const waMessage = encodeURIComponent("Olá Kinata! Acessei o site oficial e gostaria de fazer um pedido.");
  const waUrl = `https://wa.me/${phoneFormatted}?text=${waMessage}`;

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="inicio" 
      className="relative min-h-[95vh] flex items-center justify-center overflow-hidden pt-20"
    >
      {/* Background Image with Dark Vignette/Green Overlay */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105"
          style={{ 
            backgroundImage: `url('${IMAGES.hero}')`,
          }}
        />
        {/* Color Gradient Overlay for branding consistency */}
        <div 
          className={`absolute inset-0 transition-opacity duration-500 ${
            isDarkMode 
              ? 'bg-gradient-to-r from-neutral-950/90 via-neutral-950/75 to-neutral-900/30' 
              : 'bg-gradient-to-r from-[#5D887E]/80 via-[#5D887E]/60 to-transparent'
          }`}
        />
        {/* Bottom subtle curve divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-full h-[40px] md:h-[60px]">
            <path 
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V0C26.9,8.75,57.05,18.3,91.33,26.49,158,42.44,243.68,70.93,321.39,56.44Z" 
              fill={isDarkMode ? "#171717" : "#F8F6F2"}
            />
          </svg>
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 flex flex-col justify-center h-full w-full">
        <div className="max-w-2xl text-left">
          {/* Subtle Label */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/20 border border-secondary/30 text-secondary mb-6"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-gold animate-ping" />
            <span className="font-display text-[10px] uppercase tracking-widest font-bold">
              Sorvete de Verdade • 100% Artesanal
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-[1.1] mb-6"
          >
            Momentos mais <br />
            <span className="text-secondary italic font-normal">doces</span> começam aqui.
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="font-sans text-base sm:text-lg md:text-xl text-brand-bg/90 leading-relaxed mb-8 max-w-xl"
          >
            Na Kinata Sorvetes Artesanais, cada sabor é preparado para transformar qualquer momento em uma experiência especial. Descubra a cremosidade perfeita.
          </motion.p>

          {/* Actions */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 mb-12"
          >
            <button
              onClick={() => scrollToSection('cardapio')}
              className="group flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-secondary hover:bg-gold text-brand-text font-display font-semibold tracking-wide transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02] cursor-pointer"
            >
              <span>Conheça o Cardápio</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            
            <a
              href={waUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-display font-semibold tracking-wide backdrop-blur-sm transition-all duration-300 hover:scale-[1.02]"
            >
              <ShoppingBag className="w-4 h-4 text-secondary" />
              <span>Peça Agora</span>
            </a>
          </motion.div>

          {/* Quick facts */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10 max-w-lg"
          >
            <div>
              <p className="font-serif text-2xl font-bold text-secondary">0%</p>
              <p className="font-display text-[9px] uppercase tracking-wider text-brand-bg/70">Gordura Hidrogenada</p>
            </div>
            <div>
              <p className="font-serif text-2xl font-bold text-secondary">100%</p>
              <p className="font-display text-[9px] uppercase tracking-wider text-brand-bg/70">Leite Fresco & Fruta</p>
            </div>
            <div>
              <p className="font-serif text-2xl font-bold text-secondary">Diário</p>
              <p className="font-display text-[9px] uppercase tracking-wider text-brand-bg/70">Preparo em Lotes</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Animated Scroll Down Button */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 z-20 hidden md:block">
        <motion.button
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          onClick={() => scrollToSection('sobre')}
          className="p-3 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 backdrop-blur-sm text-white/70 hover:text-white transition-all cursor-pointer"
          aria-label="Rolar para baixo"
        >
          <ChevronDown className="w-5 h-5" />
        </motion.button>
      </div>
    </section>
  );
}
