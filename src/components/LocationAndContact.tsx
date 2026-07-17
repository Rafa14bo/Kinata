/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Instagram, Clock, Navigation, CheckCircle, AlertTriangle } from 'lucide-react';

interface LocationAndContactProps {
  isDarkMode: boolean;
}

export default function LocationAndContact({ isDarkMode }: LocationAndContactProps) {
  const [isOpenNow, setIsOpenNow] = useState(false);
  const [currentDayStr, setCurrentDayStr] = useState('');

  const phoneRaw = "17996585175";
  const phoneDisplay = "(17) 99658-5175";
  const addressDisplay = "Av. 19, 1025 - Centro, Barretos - SP, 14780-120";
  const igUrl = "https://www.instagram.com/sorveteriakinatabarretos/";
  const mapsSearchUrl = `https://www.google.com/maps/dir/?api=1&destination=Kinata+Sorvetes+Artesanais+Barretos`;
  const iframeUrl = "https://maps.google.com/maps?q=Kinata%20Sorvetes%20Artesanais%20Barretos%20Av%2019&t=&z=16&ie=UTF8&iwloc=&output=embed";

  useEffect(() => {
    const calculateStoreStatus = () => {
      const now = new Date();
      const day = now.getDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat
      const hour = now.getHours();
      
      const dayNames = [
        'Domingo', 'Segunda-feira', 'Terça-feira', 
        'Quarta-feira', 'Quinta-feira', 'Sexta-feira', 'Sábado'
      ];
      setCurrentDayStr(dayNames[day]);

      // All days open at 13h (1 PM)
      if (hour < 13) {
        setIsOpenNow(false);
        return;
      }

      // Mon-Thu (1 to 4) open until 22h (10 PM)
      if (day >= 1 && day <= 4) {
        setIsOpenNow(hour < 22);
      } else {
        // Fri-Sun (5, 6, 0) open until 23h (11 PM)
        setIsOpenNow(hour < 23);
      }
    };

    calculateStoreStatus();
    const interval = setInterval(calculateStoreStatus, 60000); // refresh status every minute
    return () => clearInterval(interval);
  }, []);

  return (
    <section 
      id="localizacao" 
      className={`py-20 md:py-32 relative overflow-hidden transition-colors duration-300 ${
        isDarkMode ? 'bg-neutral-900 text-neutral-100' : 'bg-brand-bg text-brand-text'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="font-display text-xs uppercase tracking-[0.25em] text-primary font-bold">
              Onde nos encontrar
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
            Venha nos fazer uma <span className="text-primary italic font-normal">visita</span>.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className={`font-sans text-sm md:text-base ${isDarkMode ? 'text-neutral-400' : 'text-neutral-500'}`}
          >
            Estamos localizados no coração de Barretos, com espaço climatizado interno e mesas agradáveis ao ar livre.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          
          {/* Left Column: Cards of Contact */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            
            {/* Real-time Open Status Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className={`p-6 rounded-3xl border flex items-center justify-between shadow ${
                isOpenNow
                  ? isDarkMode ? 'bg-primary/10 border-primary/30' : 'bg-primary/5 border-primary/20'
                  : 'bg-red-500/5 border-red-500/20'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-full ${isOpenNow ? 'bg-primary text-white' : 'bg-red-500 text-white'}`}>
                  {isOpenNow ? <CheckCircle className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold">
                    {isOpenNow ? 'Aberto Agora' : 'Fechado no momento'}
                  </h4>
                  <p className="font-sans text-xs text-neutral-500">
                    Hoje ({currentDayStr}) • {isOpenNow ? 'Vem se refrescar!' : 'Te esperamos amanhã!'}
                  </p>
                </div>
              </div>
              <span className={`relative flex h-3 w-3 ${!isOpenNow && 'hidden'}`}>
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
              </span>
            </motion.div>

            {/* Address & Navigation trigger Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className={`p-6 rounded-3xl border flex flex-col justify-between h-full ${
                isDarkMode ? 'bg-neutral-900/50 border-neutral-800' : 'bg-white border-accent/10'
              }`}
            >
              <div>
                <div className="flex items-center gap-3 text-primary mb-4">
                  <div className="p-2.5 rounded-2xl bg-primary/10 text-primary">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <h4 className="font-serif text-lg font-bold">Nosso Endereço</h4>
                </div>
                <p className="font-sans text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed mb-6">
                  {addressDisplay}
                  <span className="block text-xs text-neutral-400 mt-2">Esquina icônica com excelente área externa sombreada.</span>
                </p>
              </div>

              <a
                href={mapsSearchUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary hover:bg-hover text-white font-display text-xs font-semibold tracking-wide shadow transition-all duration-300 hover:scale-[1.01]"
              >
                <Navigation className="w-4 h-4" />
                <span>Como chegar pelo GPS</span>
              </a>
            </motion.div>

            {/* Contact channels Cards Group (WhatsApp, Phone, Instagram) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* WhatsApp Card */}
              <motion.a
                href={`https://wa.me/5517996585175?text=Ola%20Kinata!`}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, x: -15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`p-5 rounded-3xl border flex flex-col justify-between group transition-all duration-300 ${
                  isDarkMode ? 'bg-neutral-900/50 border-neutral-800 hover:border-primary/50' : 'bg-white border-accent/10 hover:border-primary/50 hover:shadow-md'
                }`}
              >
                <Phone className="w-5 h-5 text-primary mb-3" />
                <div>
                  <h5 className="font-serif text-sm font-bold">WhatsApp</h5>
                  <p className="font-mono text-xs text-neutral-400 mt-1">{phoneDisplay}</p>
                </div>
              </motion.a>

              {/* Instagram Card */}
              <motion.a
                href={igUrl}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, x: 15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`p-5 rounded-3xl border flex flex-col justify-between group transition-all duration-300 ${
                  isDarkMode ? 'bg-neutral-900/50 border-neutral-800 hover:border-primary/50' : 'bg-white border-accent/10 hover:border-primary/50 hover:shadow-md'
                }`}
              >
                <Instagram className="w-5 h-5 text-primary mb-3" />
                <div>
                  <h5 className="font-serif text-sm font-bold">Siga no Instagram</h5>
                  <p className="font-mono text-xs text-neutral-400 mt-1">@sorveteriakinata</p>
                </div>
              </motion.a>
            </div>

            {/* Horário de funcionamento detailed card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`p-6 rounded-3xl border ${
                isDarkMode ? 'bg-neutral-900/50 border-neutral-800' : 'bg-white border-accent/10'
              }`}
            >
              <div className="flex items-center gap-3 text-primary mb-4">
                <div className="p-2.5 rounded-2xl bg-primary/10 text-primary">
                  <Clock className="w-5 h-5" />
                </div>
                <h4 className="font-serif text-lg font-bold">Horário de Atendimento</h4>
              </div>

              <div className="space-y-2.5 font-sans text-xs">
                <div className="flex justify-between items-center pb-2 border-b border-accent/10">
                  <span className="text-neutral-500 font-medium">Segunda a Quinta:</span>
                  <span className="font-bold text-neutral-800 dark:text-neutral-200">13:00 às 22:00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-neutral-500 font-medium">Sexta, Sábado e Domingo:</span>
                  <span className="font-bold text-neutral-800 dark:text-neutral-200">13:00 às 23:00</span>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Google Maps embed iframe */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 h-full min-h-[400px] rounded-3xl overflow-hidden shadow-lg border border-accent/10 relative"
          >
            <iframe 
              src={iframeUrl} 
              width="100%" 
              height="100%" 
              style={{ border: 0, minHeight: '400px' }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Kinata Sorvetes Artesanais Barretos Map"
              className="grayscale-[20%] contrast-[110%] w-full h-full"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
