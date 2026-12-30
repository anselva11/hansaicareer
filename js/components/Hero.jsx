import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Compass, Globe2, Ship, Anchor, Container } from 'lucide-react';
import heroBg from '../../Assets/Background.png';
import { EASE_CORPORATE } from '../utils/motion';

const HERO_PILLARS = [
  { icon: Ship, label: 'Ocean Freight & Liner Operations' },
  { icon: Container, label: 'Port & Container Logistics' },
  { icon: Globe2, label: 'Export–Import & Customs' },
  { icon: Anchor, label: 'International Trade Network' },
];

export default function Hero({ onNavigate }) {
  return (
    <section
      id="home"
      className="relative pt-[68px] sm:pt-[72px] bg-[#041229] text-white overflow-hidden"
    >
      {/* Background visual with subtle motion */}
      <div className="relative min-h-[600px] lg:min-h-[680px] flex items-center">
        <motion.div
          initial={{ scale: 1.07, opacity: 0.7 }}
          animate={{ scale: 1.01, opacity: 1 }}
          transition={{ duration: 0.9, ease: EASE_CORPORATE }}
          className="absolute inset-0"
        >
          <img
            src={heroBg}
            alt="Hansai Shipping Line container vessel berthed at an international maritime port terminal"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        {/* Corporate Deep Navy Scrims for crisp readability */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#041229]/95 via-[#061A38]/82 to-[#061A38]/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#041229]/90 via-transparent to-[#041229]/45"
          aria-hidden="true"
        />

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: EASE_CORPORATE }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold tracking-[0.14em] uppercase text-blue-100 mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA]" aria-hidden="true" />
              CAREERS AT HANSAI SHIPPING LINE
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASE_CORPORATE }}
              className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight leading-[1.1] text-white"
            >
              Build Your Career Beyond Borders.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.25, ease: EASE_CORPORATE }}
              className="mt-6 text-base sm:text-lg lg:text-xl text-slate-200 leading-relaxed max-w-xl"
            >
              Join Hansai Shipping Line and grow with a team connecting businesses,
              people, and opportunities across the world.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.34, ease: EASE_CORPORATE }}
              className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5"
            >
              <motion.a
                href="#open-positions"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#open-positions');
                }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#1D4ED8] hover:bg-[#2563EB] text-white font-semibold text-sm sm:text-base shadow-lg shadow-[#041229]/40 transition-colors"
              >
                Explore Opportunities
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </motion.a>

              <motion.a
                href="#why-hansai"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#why-hansai');
                }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-white/10 hover:bg-white/18 backdrop-blur-md border border-white/25 text-white font-semibold text-sm sm:text-base transition-colors"
              >
                <Compass className="w-4 h-4 text-blue-200" aria-hidden="true" />
                Why Hansai
              </motion.a>
            </motion.div>
          </div>
        </div>

        {/* Bottom Maritime Capabilities Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.44, ease: EASE_CORPORATE }}
          className="absolute bottom-0 inset-x-0 z-10 border-t border-white/12 bg-[#041229]/75 backdrop-blur-md hidden md:block"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-4 gap-6">
            {HERO_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.label} className="flex items-center gap-3 text-slate-200">
                  <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4 text-blue-300" aria-hidden="true" />
                  </div>
                  <span className="text-xs lg:text-sm font-medium tracking-tight">
                    {pillar.label}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
