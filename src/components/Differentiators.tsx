/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ChefHat, Users, Clock, Award, Heart } from 'lucide-react';
import { DIFFERENTIATORS } from '../data';

// Map icon string names to actual Lucide component instances safely
const iconMap: { [key: string]: React.ComponentType<any> } = {
  Sparkles: Sparkles,
  ChefHat: ChefHat,
  Users: Users,
  Clock: Clock,
  Award: Award,
  Heart: Heart,
};

interface DifferentiatorsProps {
  isDarkMode: boolean;
}

export default function Differentiators({ isDarkMode }: DifferentiatorsProps) {
  // Stagger animation container
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section 
      className={`py-20 relative overflow-hidden transition-colors duration-300 ${
        isDarkMode ? 'bg-neutral-950 text-neutral-100' : 'bg-white text-brand-text'
      }`}
    >
      {/* Decorative background shapes */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/2 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="font-display text-xs uppercase tracking-[0.25em] text-primary font-bold">
              Por que nos escolher?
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
            O que faz de nossa sorveteria <span className="text-primary italic font-normal">única</span>.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className={`font-sans text-sm md:text-base ${isDarkMode ? 'text-neutral-400' : 'text-neutral-500'}`}
          >
            Cuidamos de cada detalhe, da escolha meticulosa do leite fresco até o sorriso no momento de entregar o seu copinho ou taça.
          </motion.p>
        </div>

        {/* Grid of Differentiators */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {DIFFERENTIATORS.map((diff) => {
            const IconComponent = iconMap[diff.iconName] || Sparkles;
            return (
              <motion.div
                key={diff.id}
                variants={cardVariants}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                className={`p-8 rounded-3xl border transition-all duration-300 relative group overflow-hidden ${
                  isDarkMode 
                    ? 'bg-neutral-900/50 border-neutral-800 hover:border-primary/50' 
                    : 'bg-brand-bg/50 border-accent/10 hover:border-primary/50 hover:shadow-xl hover:bg-white'
                }`}
              >
                {/* Visual Accent Corner Bubble */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-primary/2 rounded-bl-full transition-transform duration-500 group-hover:scale-125 z-0" />

                {/* Animated icon container */}
                <div className="relative z-10 inline-flex items-center justify-center p-4 rounded-2xl bg-primary/10 text-primary mb-6 transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:scale-105">
                  <IconComponent className="w-6 h-6" />
                </div>

                <h3 className="relative z-10 font-serif text-lg md:text-xl font-bold mb-3">
                  {diff.title}
                </h3>

                <p className={`relative z-10 font-sans text-xs md:text-sm leading-relaxed ${
                  isDarkMode ? 'text-neutral-400' : 'text-neutral-600'
                }`}>
                  {diff.description}
                </p>
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
