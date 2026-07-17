/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote, Info } from 'lucide-react';
import { REVIEWS } from '../data';

interface ReviewsProps {
  isDarkMode: boolean;
}

export default function Reviews({ isDarkMode }: ReviewsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 8000); // Autoplay slide every 8 seconds
    return () => clearInterval(timer);
  }, [currentIndex]);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeInOut" }
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 100 : -100,
      opacity: 0,
      transition: { duration: 0.5, ease: "easeInOut" }
    })
  };

  return (
    <section 
      className={`py-20 md:py-32 relative overflow-hidden transition-colors duration-300 ${
        isDarkMode ? 'bg-neutral-950 text-neutral-100' : 'bg-white text-brand-text'
      }`}
    >
      {/* Visual styling background elements */}
      <div className="absolute right-12 bottom-12 text-primary/5 pointer-events-none">
        <Quote className="w-64 h-64 rotate-180" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 md:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="font-display text-xs uppercase tracking-[0.25em] text-primary font-bold">
              Avaliações de Clientes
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
            O que dizem sobre a <span className="text-primary italic font-normal">Kinata</span>.
          </motion.h2>

          {/* Guidelines disclaimer label */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-accent/10 border border-accent/20 text-xs text-primary/80 font-medium font-sans"
          >
            <Info className="w-3.5 h-3.5" />
            <span>Avaliações demonstrativas ilustradas</span>
          </motion.div>
        </div>

        {/* Testimonial Active Slide Container */}
        <div className="relative min-h-[280px] sm:min-h-[220px] flex items-center justify-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="text-center max-w-2xl px-6"
            >
              {/* Star Rating Grid */}
              <div className="flex justify-center items-center gap-1 mb-6">
                {[...Array(REVIEWS[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-gold fill-current" />
                ))}
              </div>

              {/* Quote text */}
              <p className="font-serif text-base sm:text-lg md:text-xl italic leading-relaxed text-stroke-primary text-neutral-700 dark:text-neutral-200 mb-8">
                "{REVIEWS[currentIndex].comment}"
              </p>

              {/* Author name and tag */}
              <h4 className="font-display font-bold text-sm tracking-wide text-primary">
                {REVIEWS[currentIndex].name}
              </h4>
              <p className="font-display text-[10px] uppercase tracking-widest text-neutral-400 mt-1">
                {REVIEWS[currentIndex].role} • {REVIEWS[currentIndex].date}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Sliding Navigation Controls */}
        <div className="flex items-center justify-center gap-4 mt-8">
          <button
            onClick={handlePrev}
            className={`p-3 rounded-full border cursor-pointer transition-all ${
              isDarkMode 
                ? 'border-neutral-800 bg-neutral-900/50 hover:bg-neutral-800 text-white' 
                : 'border-accent/20 bg-brand-bg hover:bg-primary/10 text-brand-text hover:text-primary hover:border-primary/35 shadow-sm'
            }`}
            aria-label="Avaliação anterior"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Dots Indicator Grid */}
          <div className="flex items-center gap-2">
            {REVIEWS.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                  currentIndex === index 
                    ? 'bg-primary w-6' 
                    : isDarkMode ? 'bg-neutral-800' : 'bg-accent/40'
                }`}
                aria-label={`Ir para o slide ${index + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className={`p-3 rounded-full border cursor-pointer transition-all ${
              isDarkMode 
                ? 'border-neutral-800 bg-neutral-900/50 hover:bg-neutral-800 text-white' 
                : 'border-accent/20 bg-brand-bg hover:bg-primary/10 text-brand-text hover:text-primary hover:border-primary/35 shadow-sm'
            }`}
            aria-label="Próxima avaliação"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
