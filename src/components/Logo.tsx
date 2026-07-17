/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import brandLogo from '../assets/images/kinata_logo_brand_1784328190199.jpg';

interface LogoProps {
  className?: string;
  light?: boolean;
  showSubtitle?: boolean;
}

export default function Logo({ className = "h-11", light = false, showSubtitle = true }: LogoProps) {
  return (
    <div className="flex items-center gap-3.5 select-none">
      {/* Brand Logo Image with Premium Cropping / Badge Style */}
      <div className="relative overflow-hidden rounded-xl bg-[#FAF6EE] p-0.5 shadow-sm border border-gold/20 flex items-center justify-center w-10 h-10">
        <img 
          src={brandLogo} 
          alt="Kinata Sorvetes Artesanais" 
          className="h-full w-full object-cover rounded-lg scale-125 translate-y-[-2px]"
          referrerPolicy="no-referrer"
        />
      </div>
      
      {/* Premium Typography */}
      <div className="flex flex-col leading-none">
        <span className={`font-serif text-2xl font-bold tracking-wide ${
          light ? 'text-brand-bg' : 'text-primary dark:text-brand-bg'
        }`}>
          Kinata
        </span>
        {showSubtitle && (
          <span className={`font-display text-[9px] uppercase tracking-[0.25em] mt-1 font-medium ${
            light ? 'text-secondary' : 'text-gold dark:text-secondary'
          }`}>
            Sorvetes Artesanais
          </span>
        )}
      </div>
    </div>
  );
}
