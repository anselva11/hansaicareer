import React from 'react';
import { motion } from 'framer-motion';
import DynamicIcon from './DynamicIcon';
import { WHY_HANSAI_CARDS } from '../data/careerData';
import {
  fadeUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
  EASE_CORPORATE,
} from '../utils/motion';

export default function WhyHansai() {
  return (
    <section id="why-hansai" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="max-w-2xl mb-12 lg:mb-16"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#1D4ED8] mb-3">
            Why Hansai
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A244D]">
            Why Build Your Career With Hansai?
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            At Hansai Shipping Line, every role contributes directly to seamless
            cross-border trade, dependable logistics, and long-term global partnerships.
          </p>
        </motion.div>

        {/* 6 Cards Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {WHY_HANSAI_CARDS.map((card) => (
            <motion.article
              key={card.id}
              variants={staggerItem}
              whileHover={{
                y: -5,
                transition: { duration: 0.25, ease: EASE_CORPORATE },
              }}
              className="group bg-white rounded-2xl p-7 border border-slate-200/90 shadow-[0_2px_12px_-4px_rgba(10,36,77,0.06)] hover:shadow-[0_14px_30px_-10px_rgba(10,36,77,0.12)] hover:border-blue-200 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-[#EFF6FF] group-hover:bg-[#0A244D] text-[#1D4ED8] group-hover:text-white flex items-center justify-center transition-colors duration-300 mb-5">
                <DynamicIcon name={card.icon} className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-[#0A244D] mb-2.5">
                {card.title}
              </h3>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {card.description}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
