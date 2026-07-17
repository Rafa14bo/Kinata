/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Instagram, Phone, MapPin, Heart, ChevronRight } from 'lucide-react';
import Logo from './Logo';

interface FooterProps {
  isDarkMode: boolean;
}

export default function Footer({ isDarkMode }: FooterProps) {
  const currentYear = new Date().getFullYear();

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
    <footer className={`transition-colors duration-300 ${
      isDarkMode 
        ? 'bg-neutral-950 text-neutral-300 border-t border-neutral-900' 
        : 'bg-primary text-brand-bg'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Upper Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 pb-12 border-b border-white/10">
          
          {/* Column 1: Brand details (occupies 4 grid columns) */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            <Logo light={true} showSubtitle={true} className="h-10" />
            <p className="font-sans text-xs md:text-sm text-brand-bg/80 leading-relaxed max-w-sm">
              Na Kinata Sorvetes Artesanais, resgatamos a verdadeira essência da produção de gelato. Sem conservantes artificiais, feito diariamente com as melhores polpas e ingredientes selecionados para proporcionar momentos de pura felicidade.
            </p>
            {/* Social channels */}
            <div className="flex items-center space-x-3">
              <a 
                href="https://www.instagram.com/sorveteriakinatabarretos/" 
                target="_blank" 
                rel="noreferrer"
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-all text-white hover:scale-105"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a 
                href="https://wa.me/5517996585175" 
                target="_blank" 
                rel="noreferrer"
                className="p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-all text-white hover:scale-105"
                aria-label="WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Fast Navigation (occupies 3 grid columns) */}
          <div className="lg:col-span-3 flex flex-col space-y-4">
            <h4 className="font-serif text-base font-bold text-secondary">Navegação</h4>
            <ul className="space-y-2.5 font-sans text-sm">
              {[
                { label: 'Início', target: 'inicio' },
                { label: 'Sobre Nós', target: 'sobre' },
                { label: 'Cardápio Gourmet', target: 'cardapio' },
                { label: 'Galeria', target: 'galeria' },
                { label: 'Localização & Contato', target: 'localizacao' }
              ].map((link) => (
                <li key={link.target}>
                  <a
                    href={`#${link.target}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.target);
                    }}
                    className="flex items-center gap-1.5 hover:text-secondary hover:translate-x-1 transition-all"
                  >
                    <ChevronRight className="w-3.5 h-3.5 text-secondary" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact coordinates (occupies 4 grid columns) */}
          <div className="lg:col-span-4 flex flex-col space-y-4">
            <h4 className="font-serif text-base font-bold text-secondary">Contato & Endereço</h4>
            <ul className="space-y-3.5 font-sans text-sm text-brand-bg/85">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                <span>Av. 19, 1025 - Centro, Barretos - SP, 14780-120</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-secondary flex-shrink-0" />
                <span className="font-mono">(17) 99658-5175</span>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="w-4 h-4 text-secondary flex-shrink-0" />
                <span className="font-mono">@sorveteriakinatabarretos</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Lower Column: Copyright & credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-brand-bg/60 font-sans gap-4">
          <p>
            &copy; {currentYear} Kinata Sorvetes Artesanais. Todos os direitos reservados.
          </p>
          <p className="flex items-center gap-1">
            Feito com <Heart className="w-3.5 h-3.5 text-red-400 fill-current" /> para Barretos.
          </p>
        </div>

      </div>
    </footer>
  );
}
