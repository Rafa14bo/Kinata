/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Award, Leaf, ShieldCheck, Heart } from 'lucide-react';
import { IMAGES } from '../data';

interface AboutProps {
  isDarkMode: boolean;
}

export default function About({ isDarkMode }: AboutProps) {
  return (
    <section 
      id="sobre" 
      className={`py-20 md:py-32 relative overflow-hidden transition-colors duration-300 ${
        isDarkMode ? 'bg-neutral-900 text-neutral-100' : 'bg-brand-bg text-brand-text'
      }`}
    >
      {/* Decorative leaf background silhouettes */}
      <div className="absolute right-0 top-1/4 -translate-y-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute left-0 bottom-1/4 w-72 h-72 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Visual Assets with premium framing */}
          <div className="lg:col-span-5 relative">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/5 group"
            >
              <div className="aspect-[4/5] overflow-hidden">
                <img 
                  src={IMAGES.about} 
                  alt="Processo artesanal Kinata" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>

            {/* Overlapping Floating Stats Card */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.85, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="absolute bottom-6 -right-4 md:-right-8 p-6 rounded-2xl bg-white shadow-xl max-w-[240px] border border-accent/20 z-20 text-brand-text"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 rounded-full bg-secondary/30 text-primary">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-serif text-lg font-bold">100% Puro</h4>
                  <p className="text-[10px] uppercase tracking-wider text-neutral-500 font-semibold">Sem conservantes</p>
                </div>
              </div>
              <p className="text-xs text-neutral-600 leading-relaxed font-sans">
                Nossos produtos recebem apenas os melhores ingredientes naturais locais e importados.
              </p>
            </motion.div>
          </div>

          {/* Right Column: Institutional Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Header tags */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="mb-4"
            >
              <span className="font-display text-xs uppercase tracking-[0.25em] text-primary font-bold">
                Nossa História & Filosofia
              </span>
              <div className="h-[2px] w-12 bg-gold mt-2" />
            </motion.div>

            {/* Title */}
            <motion.h2 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="font-serif text-3xl sm:text-4xl font-bold text-stroke-primary tracking-tight leading-tight mb-6"
            >
              Inspirado na Tradição Italiana, <br />
              <span className="text-primary italic font-normal">Criado com Alma Brasileira.</span>
            </motion.h2>

            {/* Narrative text (clearly replaceable placeholder content) */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className={`space-y-4 font-sans text-sm md:text-base leading-relaxed ${
                isDarkMode ? 'text-neutral-300' : 'text-neutral-600'
              }`}
            >
              <p>
                Fundada com a premissa de criar a experiência de sorvete definitiva em Barretos, a <strong>Kinata Sorvetes Artesanais</strong> nasceu da paixão pela autêntica confeitaria e técnicas tradicionais de preparo. Nós acreditamos que sorvete não é apenas uma sobremesa, mas sim um catalisador de bons momentos.
              </p>
              <p>
                Diferente de sorveterias industriais que utilizam gorduras vegetais hidrogenadas e emulsificantes artificiais, nós criamos nossas bases do zero. Utilizamos <strong>leite integral fresco</strong> de alta qualidade, creme de leite fresco e açúcar orgânico balanceado com precisão matemática para garantir uma textura densa e sedosa, com menor incorporação de ar.
              </p>
              <p>
                Cada receita é desenvolvida de forma singular. Nossas frutas são processadas no ponto ideal de maturação e nossos chocolates são selecionados a partir de blends belgas ricos. Quando você prova um gelato Kinata, está experimentando respeito ao ingrediente e carinho artesanal.
              </p>
            </motion.div>

            {/* Features list */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.8 }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-8 mt-8 border-t border-accent/20"
            >
              <div className="flex items-start gap-3">
                <div className="p-1.5 rounded-full bg-primary/10 text-primary mt-1">
                  <Leaf className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-sm">Frutas e Polpas Reais</h4>
                  <p className="text-xs text-neutral-500">Nada de corantes ou aromatizantes artificiais.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="p-1.5 rounded-full bg-primary/10 text-primary mt-1">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-sm">Ingredientes de Origem</h4>
                  <p className="text-xs text-neutral-500">Pasta de pistache pura de qualidade garantida.</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
