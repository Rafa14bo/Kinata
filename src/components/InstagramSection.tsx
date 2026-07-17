/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Heart, MessageCircle } from 'lucide-react';
import { INSTAGRAM_FEED } from '../data';

interface InstagramSectionProps {
  isDarkMode: boolean;
}

export default function InstagramSection({ isDarkMode }: InstagramSectionProps) {
  return (
    <section 
      className={`py-20 md:py-28 relative overflow-hidden transition-colors duration-300 ${
        isDarkMode ? 'bg-neutral-900 text-neutral-100' : 'bg-brand-bg text-brand-text'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Header */}
        <div className="max-w-xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex p-3 rounded-full bg-primary/10 text-primary mb-4"
          >
            <Instagram className="w-6 h-6" />
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-serif text-3xl md:text-4xl font-bold tracking-tight mb-4"
          >
            Siga a Kinata no Instagram
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className={`font-sans text-sm md:text-base ${isDarkMode ? 'text-neutral-400' : 'text-neutral-500'}`}
          >
            Participe da nossa comunidade digital. Acompanhe os bastidores de Barretos, novidades exclusivas e promoções semanais!
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="mt-3"
          >
            <a 
              href="https://www.instagram.com/sorveteriakinatabarretos/"
              target="_blank"
              rel="noreferrer"
              className="font-mono text-sm font-semibold tracking-wide text-primary hover:text-hover hover:underline transition-colors"
            >
              @sorveteriakinatabarretos
            </a>
          </motion.div>
        </div>

        {/* Responsive Feed Mockup Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-12">
          {INSTAGRAM_FEED.map((post) => (
            <motion.a
              key={post.id}
              href={post.link}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
              className="relative aspect-square rounded-2xl overflow-hidden shadow border border-accent/10 group bg-neutral-800"
            >
              {/* Instagram Image */}
              <img 
                src={post.imageUrl} 
                alt={post.caption} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />

              {/* Engagement Stats Hover Mask */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3 text-white z-10 px-3">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5 font-display text-sm font-bold">
                    <Heart className="w-4 h-4 text-red-500 fill-current" />
                    <span>{post.likes}</span>
                  </div>
                  <div className="flex items-center gap-1.5 font-display text-sm font-bold">
                    <MessageCircle className="w-4 h-4" />
                    <span>{post.comments}</span>
                  </div>
                </div>
                
                {/* Shortened caption snippet */}
                <p className="text-[10px] text-brand-bg/85 line-clamp-2 text-center font-sans px-2 leading-relaxed">
                  {post.caption}
                </p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Button CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <a
            href="https://www.instagram.com/sorveteriakinatabarretos/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-primary hover:bg-hover text-white font-display text-sm font-semibold tracking-wide shadow-md hover:shadow-lg transition-all duration-300"
          >
            <Instagram className="w-4 h-4" />
            <span>Ver Instagram Oficial</span>
          </a>
        </motion.div>

      </div>
    </section>
  );
}
