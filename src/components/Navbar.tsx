/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Instagram, Menu, X, Sun, Moon, Phone } from 'lucide-react';
import Logo from './Logo';

interface NavbarProps {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Navbar({ isDarkMode, toggleDarkMode }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');

  // WhatsApp link configuration
  const phoneFormatted = "5517996585175";
  const waMessage = encodeURIComponent("Olá Kinata! Acessei o site oficial e gostaria de conhecer as opções de hoje ou fazer um pedido.");
  const waUrl = `https://wa.me/${phoneFormatted}?text=${waMessage}`;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Simple active section detection based on viewport
      const sections = ['inicio', 'sobre', 'cardapio', 'galeria', 'localizacao'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { label: 'Início', target: 'inicio' },
    { label: 'Sobre', target: 'sobre' },
    { label: 'Cardápio', target: 'cardapio' },
    { label: 'Galeria', target: 'galeria' },
    { label: 'Contato', target: 'localizacao' }
  ];

  const scrollToSection = (id: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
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
    <>
      <nav 
        id="app-navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? isDarkMode 
              ? 'bg-neutral-900/90 border-b border-neutral-800 backdrop-blur-md shadow-lg py-3' 
              : 'bg-brand-bg/90 border-b border-accent/20 backdrop-blur-md shadow-md py-3' 
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#inicio" onClick={(e) => { e.preventDefault(); scrollToSection('inicio'); }} className="cursor-pointer">
              <Logo light={isDarkMode} className="h-10" />
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden md:flex items-center space-x-8">
              {menuItems.map((item) => (
                <a
                  key={item.target}
                  href={`#${item.target}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.target);
                  }}
                  className={`relative font-display text-sm font-medium tracking-wide transition-all duration-300 hover:text-primary ${
                    activeSection === item.target 
                      ? 'text-primary' 
                      : isDarkMode ? 'text-neutral-300' : 'text-brand-text'
                  }`}
                >
                  {item.label}
                  {activeSection === item.target && (
                    <motion.div 
                      layoutId="activeIndicator"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-primary rounded-full"
                    />
                  )}
                </a>
              ))}
            </div>

            {/* Actions (WhatsApp, Instagram, Theme Toggle) */}
            <div className="hidden lg:flex items-center space-x-4">
              {/* Instagram link */}
              <a 
                href="https://www.instagram.com/sorveteriakinatabarretos/"
                target="_blank"
                rel="noreferrer"
                className={`p-2 rounded-full border transition-all duration-300 hover:scale-105 ${
                  isDarkMode 
                    ? 'border-neutral-800 hover:bg-neutral-800 text-neutral-300 hover:text-white' 
                    : 'border-accent/40 hover:bg-accent/10 text-brand-text hover:text-primary'
                }`}
                aria-label="Instagram Kinata"
              >
                <Instagram className="w-4 h-4" />
              </a>

              {/* Theme toggle */}
              <button
                onClick={toggleDarkMode}
                className={`p-2 rounded-full border transition-all duration-300 hover:scale-105 cursor-pointer ${
                  isDarkMode 
                    ? 'border-neutral-800 hover:bg-neutral-800 text-yellow-400' 
                    : 'border-accent/40 hover:bg-accent/10 text-brand-text'
                }`}
                aria-label="Alternar tema"
              >
                {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* WhatsApp Button */}
              <a
                href={waUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary hover:bg-hover text-white font-display text-sm font-semibold tracking-wide shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
              >
                <Phone className="w-4 h-4" />
                <span>Pedir pelo WhatsApp</span>
              </a>
            </div>

            {/* Tablet/Mobile Control Group */}
            <div className="flex lg:hidden items-center space-x-3">
              {/* Theme toggle */}
              <button
                onClick={toggleDarkMode}
                className={`p-2 rounded-full border cursor-pointer ${
                  isDarkMode 
                    ? 'border-neutral-800 text-yellow-400' 
                    : 'border-accent/40 text-brand-text'
                }`}
                aria-label="Alternar tema"
              >
                {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              {/* WhatsApp icon only for small screens */}
              <a
                href={waUrl}
                target="_blank"
                rel="noreferrer"
                className="p-2.5 rounded-full bg-primary text-white hover:bg-hover shadow"
                aria-label="Pedir pelo WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>

              {/* Menu button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`p-2.5 rounded-full border transition-colors cursor-pointer ${
                  isDarkMode 
                    ? 'border-neutral-800 hover:bg-neutral-800 text-neutral-300' 
                    : 'border-accent/40 hover:bg-accent/10 text-brand-text'
                }`}
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className={`lg:hidden overflow-hidden ${
                isDarkMode ? 'bg-neutral-900 border-b border-neutral-800' : 'bg-brand-bg border-b border-accent/20'
              }`}
            >
              <div className="px-4 pt-2 pb-6 space-y-4">
                {menuItems.map((item) => (
                  <a
                    key={item.target}
                    href={`#${item.target}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.target);
                    }}
                    className={`block py-2.5 px-4 rounded-xl text-base font-display font-medium tracking-wide transition-colors ${
                      activeSection === item.target
                        ? 'bg-primary/10 text-primary font-semibold'
                        : isDarkMode 
                          ? 'text-neutral-300 hover:bg-neutral-800/50 hover:text-white' 
                          : 'text-brand-text hover:bg-accent/10 hover:text-primary'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
                
                <div className="pt-4 border-t border-accent/20 flex items-center justify-between px-4">
                  <span className={`text-sm ${isDarkMode ? 'text-neutral-400' : 'text-neutral-500'}`}>
                    Siga nas redes sociais:
                  </span>
                  <a 
                    href="https://www.instagram.com/sorveteriakinatabarretos/"
                    target="_blank"
                    rel="noreferrer"
                    className={`flex items-center gap-2 text-sm font-semibold transition-colors ${
                      isDarkMode ? 'text-neutral-300 hover:text-white' : 'text-brand-text hover:text-primary'
                    }`}
                  >
                    <Instagram className="w-4 h-4 text-primary" />
                    <span>@sorveteriakinatabarretos</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
