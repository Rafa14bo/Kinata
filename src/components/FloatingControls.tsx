/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, ArrowUp } from 'lucide-react';

export default function FloatingControls() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const phoneFormatted = "5517996585175";
  const waMessage = encodeURIComponent("Olá Kinata! Acessei o site oficial e gostaria de fazer um pedido.");
  const waUrl = `https://wa.me/${phoneFormatted}?text=${waMessage}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
      {/* Back to Top Trigger Button */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 15 }}
            whileHover={{ scale: 1.05 }}
            onClick={scrollToTop}
            className="p-3.5 rounded-full bg-primary hover:bg-hover text-white shadow-lg cursor-pointer transition-all border border-white/10 flex items-center justify-center"
            aria-label="Voltar ao topo"
          >
            <ArrowUp className="w-4.5 h-4.5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Action Button */}
      <motion.a
        href={waUrl}
        target="_blank"
        rel="noreferrer"
        initial={{ scale: 0.9 }}
        animate={{ 
          scale: [1, 1.05, 1],
          y: [0, -4, 0]
        }}
        transition={{ 
          duration: 3, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        whileHover={{ scale: 1.1 }}
        className="p-4 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white shadow-xl hover:shadow-2xl transition-all flex items-center justify-center relative group"
        aria-label="Iniciar atendimento por WhatsApp"
      >
        <MessageSquare className="w-6 h-6 fill-current" />
        
        {/* Tooltip on Hover */}
        <span className="absolute right-14 bg-brand-text text-white text-xs font-semibold px-3 py-1.5 rounded-lg shadow-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none font-sans">
          Pedir pelo WhatsApp
        </span>
      </motion.a>
    </div>
  );
}
