import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { fadeUp, viewportOnce } from '../utils/motion';

export default function FinalCTA({ onNavigate }) {
  return (
    <section className="relative py-20 lg:py-28 bg-[#061A38] text-white overflow-hidden">
      {/* Subtle architectural maritime grid */}
      <div
        className="absolute inset-0 maritime-grid-pattern opacity-80"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#041229]/60 via-transparent to-[#041229]/80"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
        >
          <p className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold uppercase tracking-[0.14em] text-blue-200 mb-6">
            Join Hansai. Move Beyond Borders.
          </p>

          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15]">
            Your Next Career Move Starts Here.
          </h2>

          <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Explore opportunities at Hansai Shipping Line and become part of a team
            moving businesses across borders.
          </p>

          <div className="mt-9 flex justify-center">
            <motion.a
              href="#open-positions"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#open-positions');
              }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-[#1D4ED8] hover:bg-[#2563EB] text-white font-semibold text-base shadow-lg shadow-[#041229]/50 transition-colors"
            >
              Explore Open Positions
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
