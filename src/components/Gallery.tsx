/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { GALLERY } from '../data';
import { GalleryItem } from '../types';

interface GalleryProps {
  isDarkMode: boolean;
}

export default function Gallery({ isDarkMode }: GalleryProps) {
  const [selectedFilter, setSelectedFilter] = useState<string>('todos');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filters = [
    { id: 'todos', label: 'Tudo' },
    { id: 'produtos', label: 'Nossas Receitas' },
    { id: 'ambientes', label: 'Espaço Físico' },
    { id: 'detalhes', label: 'Ingredientes & Texturas' }
  ];

  // Filtered list
  const filteredGallery = selectedFilter === 'todos'
    ? GALLERY
    : GALLERY.filter(item => item.category === selectedFilter);

  const openLightbox = (item: GalleryItem) => {
    // Find absolute index inside the active filtered list for correct navigation slider
    const idx = filteredGallery.findIndex(g => g.id === item.id);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => {
        if (prev === null) return null;
        return prev === 0 ? filteredGallery.length - 1 : prev - 1;
      });
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(prev => {
        if (prev === null) return null;
        return prev === filteredGallery.length - 1 ? 0 : prev + 1;
      });
    }
  };

  return (
    <section 
      id="galeria" 
      className={`py-20 md:py-32 relative overflow-hidden transition-colors duration-300 ${
        isDarkMode ? 'bg-neutral-950 text-neutral-100' : 'bg-white text-brand-text'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="font-display text-xs uppercase tracking-[0.25em] text-primary font-bold">
              Galeria de Sensações
            </span>
            <div className="h-[2px] w-12 bg-gold mx-auto mt-2 mb-4" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="font-serif text-3xl sm:text-4xl font-bold tracking-tight mb-4"
          >
            Nossa arte em <span className="text-primary italic font-normal">imagens</span>.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className={`font-sans text-sm md:text-base ${isDarkMode ? 'text-neutral-400' : 'text-neutral-500'}`}
          >
            Registros reais do nosso ambiente aconchegante, detalhes de produção artesanal e sobremesas assinadas.
          </motion.p>
        </div>

        {/* Filter Navigation Chips */}
        <div className="flex justify-center flex-wrap gap-2 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`px-5 py-2 rounded-full font-display text-xs font-semibold tracking-wide transition-all duration-300 cursor-pointer ${
                selectedFilter === filter.id
                  ? 'bg-primary text-white shadow-sm scale-105'
                  : isDarkMode
                    ? 'bg-neutral-950 text-neutral-300 hover:bg-neutral-800 border border-neutral-800'
                    : 'bg-brand-bg text-brand-text hover:bg-primary/10 hover:text-primary border border-accent/20'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Grid of gallery items */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="relative aspect-square rounded-3xl overflow-hidden shadow-md group cursor-pointer border border-accent/10"
                onClick={() => openLightbox(item)}
              >
                {/* Image */}
                <img 
                  src={item.image} 
                  alt={item.title} 
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                {/* Dark Mask overlay with title on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex flex-col justify-end p-6 md:p-8 text-left z-10">
                  <span className="font-display text-[9px] uppercase tracking-widest text-secondary font-bold mb-1.5 flex items-center gap-1">
                    <ImageIcon className="w-3 h-3 text-gold" />
                    {item.category}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-white mb-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="font-sans text-xs text-brand-bg/80 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>

                {/* Glass trigger scale button */}
                <div className="absolute top-4 right-4 p-2 rounded-xl bg-white/20 border border-white/20 text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic Fullscreen Lightbox */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/95 z-[1000] flex items-center justify-center p-4 md:p-8"
              onClick={() => setLightboxIndex(null)}
            >
              {/* Close Control */}
              <button
                onClick={() => setLightboxIndex(null)}
                className="absolute top-6 right-6 p-3 rounded-full bg-neutral-900/50 border border-neutral-800 text-white hover:bg-neutral-800 transition-colors cursor-pointer z-[1010]"
                aria-label="Fechar"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Prev control */}
              <button
                onClick={handlePrev}
                className="absolute left-4 md:left-8 p-3 rounded-full bg-neutral-900/50 border border-neutral-800 text-white hover:bg-neutral-800 transition-colors cursor-pointer z-[1010] hover:scale-105"
                aria-label="Imagem anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Next control */}
              <button
                onClick={handleNext}
                className="absolute right-4 md:right-8 p-3 rounded-full bg-neutral-900/50 border border-neutral-800 text-white hover:bg-neutral-800 transition-colors cursor-pointer z-[1010] hover:scale-105"
                aria-label="Próxima imagem"
              >
                <ChevronRight className="w-5 h-5" />
              </button>

              {/* Image Frame Slide */}
              <div 
                className="max-w-4xl w-full max-h-[80vh] flex flex-col items-center justify-center relative"
                onClick={(e) => e.stopPropagation()}
              >
                <motion.img 
                  key={lightboxIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  src={filteredGallery[lightboxIndex].image} 
                  alt={filteredGallery[lightboxIndex].title}
                  className="max-w-full max-h-[70vh] object-contain rounded-xl shadow-2xl border border-neutral-800"
                  referrerPolicy="no-referrer"
                />

                {/* Subtitle bottom panel */}
                <div className="mt-6 text-center max-w-lg text-white">
                  <h3 className="font-serif text-xl font-bold">
                    {filteredGallery[lightboxIndex].title}
                  </h3>
                  <p className="font-sans text-sm text-neutral-400 mt-2 font-light">
                    {filteredGallery[lightboxIndex].description}
                  </p>
                  <span className="inline-block mt-4 text-[10px] uppercase font-display tracking-widest bg-primary/20 text-accent px-3 py-1 rounded-full font-bold">
                    Item {lightboxIndex + 1} de {filteredGallery.length} • {filteredGallery[lightboxIndex].category}
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
