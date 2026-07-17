/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ShoppingBag, X, Check, Heart, Eye } from 'lucide-react';
import { PRODUCTS } from '../data';
import { Product } from '../types';

interface ProductsProps {
  isDarkMode: boolean;
}

export default function Products({ isDarkMode }: ProductsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('todos');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);

  // Category list
  const categories = [
    { id: 'todos', label: 'Tudo' },
    { id: 'sorvetes', label: 'Gelatos Artesanais' },
    { id: 'acais', label: 'Açaís Premium' },
    { id: 'shakes', label: 'Milk-Shakes' },
    { id: 'picoles', label: 'Picolés' },
    { id: 'sobremesas', label: 'Sobremesas' },
    { id: 'coberturas', label: 'Coberturas' }
  ];

  // Filtering products
  const filteredProducts = selectedCategory === 'todos' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === selectedCategory);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(fId => fId !== id) : [...prev, id]
    );
  };

  const phoneFormatted = "5517996585175";
  const getWhatsAppLink = (productName: string) => {
    const waMessage = encodeURIComponent(`Olá Kinata! Vi o cardápio oficial no site e gostaria de pedir o item: ${productName}. Poderia me informar os valores e sabores disponíveis hoje?`);
    return `https://wa.me/${phoneFormatted}?text=${waMessage}`;
  };

  return (
    <section 
      id="cardapio" 
      className={`py-20 md:py-32 relative overflow-hidden transition-colors duration-300 ${
        isDarkMode ? 'bg-neutral-900 text-neutral-100' : 'bg-brand-bg text-brand-text'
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
              Nosso Cardápio Gourmet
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
            Experiências geladas <span className="text-primary italic font-normal">inesquecíveis</span>.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className={`font-sans text-sm md:text-base ${isDarkMode ? 'text-neutral-400' : 'text-neutral-500'}`}
          >
            Navegue pelas nossas categorias e descubra sabores cuidadosamente balanceados para adoçar o seu dia.
          </motion.p>
        </div>

        {/* Filter Navigation Chips - scrollable on mobile */}
        <div className="flex justify-start md:justify-center overflow-x-auto pb-4 mb-12 scrollbar-none gap-2 px-2">
          <div className="flex md:flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-5 py-2.5 rounded-full font-display text-xs font-semibold tracking-wide whitespace-nowrap transition-all duration-300 cursor-pointer ${
                  selectedCategory === category.id
                    ? 'bg-primary text-white shadow-md scale-105'
                    : isDarkMode
                      ? 'bg-neutral-800 text-neutral-300 hover:bg-neutral-700 hover:text-white border border-neutral-700'
                      : 'bg-white text-brand-text hover:bg-primary/10 hover:text-primary border border-accent/20'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grid showing filtered cards with Smooth Motion Layout animation */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.div
                layout
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                whileHover={{ y: -6 }}
                className={`rounded-3xl overflow-hidden border transition-all duration-300 group cursor-pointer flex flex-col justify-between ${
                  isDarkMode 
                    ? 'bg-neutral-900/60 border-neutral-800/80 hover:border-primary/50' 
                    : 'bg-white border-accent/10 hover:shadow-xl hover:border-primary/50'
                }`}
                onClick={() => setActiveProduct(product)}
              >
                {/* Product Thumbnail Frame */}
                <div className="relative aspect-[4/3] overflow-hidden z-0">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* Subtle vignette */}
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/40 via-transparent to-transparent opacity-60" />
                  
                  {/* Premium Badge if true */}
                  {product.isPremium && (
                    <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary text-brand-text font-display text-[9px] uppercase tracking-widest font-bold shadow-md z-10 border border-gold/40">
                      <Sparkles className="w-3 h-3 text-gold" />
                      <span>Assinatura Premium</span>
                    </div>
                  )}

                  {/* Favorite Indicator */}
                  <button
                    onClick={(e) => toggleFavorite(product.id, e)}
                    className={`absolute top-4 right-4 p-2 rounded-full backdrop-blur-md shadow-md transition-all duration-300 border cursor-pointer z-10 ${
                      favorites.includes(product.id)
                        ? 'bg-red-500 border-red-400 text-white'
                        : 'bg-white/20 border-white/20 text-white hover:bg-white/40'
                    }`}
                    aria-label="Adicionar aos favoritos"
                  >
                    <Heart className={`w-3.5 h-3.5 ${favorites.includes(product.id) ? 'fill-current' : ''}`} />
                  </button>

                  {/* Eye Icon Hover Indicator */}
                  <div className="absolute inset-0 bg-primary/20 backdrop-blur-[2px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="flex items-center gap-2 bg-white text-brand-text px-4 py-2 rounded-full font-display text-xs font-semibold shadow-lg">
                      <Eye className="w-3.5 h-3.5 text-primary" />
                      Ver Detalhes
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-grow flex flex-col justify-between">
                  <div>
                    {/* Tags */}
                    {product.tags && product.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-3">
                        {product.tags.map(tag => (
                          <span 
                            key={tag} 
                            className={`text-[9px] uppercase tracking-wider font-semibold font-display px-2 py-0.5 rounded-full ${
                              isDarkMode ? 'bg-neutral-800 text-accent' : 'bg-primary/10 text-primary'
                            }`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    <h3 className="font-serif text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                      {product.name}
                    </h3>

                    <p className={`font-sans text-xs line-clamp-2 leading-relaxed ${
                      isDarkMode ? 'text-neutral-400' : 'text-neutral-600'
                    }`}>
                      {product.description}
                    </p>
                  </div>

                  {/* Ordering trigger button */}
                  <div className="mt-6 pt-4 border-t border-accent/10 flex items-center justify-between">
                    <span className="text-[10px] font-display uppercase tracking-wider text-neutral-400 font-medium">
                      Pedido Personalizável
                    </span>
                    <a
                      href={getWhatsAppLink(product.name)}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()} // stop parent click
                      className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary/10 hover:bg-primary text-primary hover:text-white transition-all duration-300 font-display text-xs font-semibold"
                    >
                      <ShoppingBag className="w-3.5 h-3.5" />
                      <span>Pedir</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic Detail Modal */}
        <AnimatePresence>
          {activeProduct && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
              onClick={() => setActiveProduct(null)}
            >
              <motion.div 
                initial={{ scale: 0.95, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 15 }}
                transition={{ duration: 0.3 }}
                className={`max-w-2xl w-full rounded-3xl overflow-hidden shadow-2xl relative border ${
                  isDarkMode ? 'bg-neutral-900 border-neutral-800 text-white' : 'bg-white border-accent/20 text-brand-text'
                }`}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button
                  onClick={() => setActiveProduct(null)}
                  className="absolute top-4 right-4 p-2.5 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors cursor-pointer z-35"
                  aria-label="Fechar"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="grid grid-cols-1 md:grid-cols-12">
                  {/* Large Product image left */}
                  <div className="md:col-span-5 relative aspect-[4/3] md:aspect-auto md:min-h-[380px]">
                    <img 
                      src={activeProduct.image} 
                      alt={activeProduct.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    {activeProduct.isPremium && (
                      <div className="absolute top-4 left-4 flex items-center gap-1 px-2 py-0.5 rounded bg-secondary text-brand-text font-display text-[8px] uppercase tracking-widest font-bold border border-gold/40">
                        <Sparkles className="w-2.5 h-2.5 text-gold" />
                        <span>Premium</span>
                      </div>
                    )}
                  </div>

                  {/* Details column right */}
                  <div className="md:col-span-7 p-6 md:p-8 flex flex-col justify-between">
                    <div>
                      {/* Section tag */}
                      <span className="font-display text-[10px] uppercase tracking-widest text-primary font-bold">
                        {activeProduct.category}
                      </span>
                      
                      <h3 className="font-serif text-2xl font-bold mt-1 mb-4 leading-tight">
                        {activeProduct.name}
                      </h3>

                      <p className={`font-sans text-xs md:text-sm leading-relaxed mb-6 ${
                        isDarkMode ? 'text-neutral-300' : 'text-neutral-600'
                      }`}>
                        {activeProduct.description}
                      </p>

                      {/* Highlighted differentiators or warnings */}
                      <div className={`p-4 rounded-2xl border mb-6 ${
                        isDarkMode ? 'bg-neutral-800/50 border-neutral-700/50' : 'bg-brand-bg/50 border-accent/10'
                      }`}>
                        <h4 className="font-display font-bold text-[10px] uppercase tracking-wide text-primary mb-2 flex items-center gap-1">
                          <Check className="w-3.5 h-3.5 text-gold" />
                          <span>Características Artesanais</span>
                        </h4>
                        <ul className="space-y-1.5 text-xs text-neutral-500 font-sans">
                          <li>• Sem aromatizantes sintéticos ou conservantes</li>
                          <li>• Receita balanceada com açúcares nobres</li>
                          <li>• Servido na temperatura ideal de cremosidade</li>
                        </ul>
                      </div>
                    </div>

                    {/* Footer CTA */}
                    <div className="flex flex-col sm:flex-row items-center gap-4 pt-4 border-t border-accent/10">
                      <a
                        href={getWhatsAppLink(activeProduct.name)}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary hover:bg-hover text-white font-display text-xs font-semibold tracking-wide shadow transition-all duration-300"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>Encomendar no WhatsApp</span>
                      </a>
                      <button
                        onClick={() => setActiveProduct(null)}
                        className={`w-full sm:w-auto px-5 py-3 rounded-full text-center font-display text-xs font-semibold transition-colors border cursor-pointer ${
                          isDarkMode 
                            ? 'bg-neutral-800 border-neutral-700 text-neutral-300 hover:bg-neutral-700 hover:text-white' 
                            : 'bg-neutral-100 border-neutral-200 text-brand-text hover:bg-neutral-200'
                        }`}
                      >
                        Fechar Janela
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
