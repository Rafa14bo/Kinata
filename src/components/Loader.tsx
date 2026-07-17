/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Logo from './Logo';

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 300);
          return 100;
        }
        return prev + 2;
      });
    }, 25);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-brand-bg flex items-center justify-center z-[9999]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center max-w-xs text-center px-4"
      >
        {/* Animated Gold Ring around the Logo */}
        <div className="relative mb-6">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[-16px] rounded-full border border-dashed border-gold/30"
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[-8px] rounded-full border border-primary/20"
          />
          <Logo showSubtitle={false} className="relative z-10" />
        </div>

        {/* Subtitle with gold leaf/spark character */}
        <motion.p 
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-serif text-sm italic text-primary tracking-wide mb-8"
        >
          Experiência Gelato Artesanal Premium
        </motion.p>

        {/* Minimal Progress Bar */}
        <div className="w-48 h-[2px] bg-accent/20 rounded-full overflow-hidden relative">
          <motion.div 
            className="h-full bg-primary"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "easeInOut" }}
          />
        </div>

        {/* Percentage Counter */}
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          className="font-mono text-[10px] uppercase tracking-widest text-primary mt-2"
        >
          Carregando {progress}%
        </motion.span>
      </motion.div>
    </div>
  );
}
