import React from 'react';
import { motion } from 'framer-motion';
import DynamicIcon from './DynamicIcon';
import { LIFE_BENEFITS, LIFE_GALLERY } from '../data/careerData';
import {
  fadeUp,
  staggerContainer,
  staggerItem,
  imageReveal,
  viewportOnce,
  EASE_CORPORATE,
} from '../utils/motion';

export default function LifeAtHansai() {
  return (
    <section id="life-at-hansai" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="max-w-2xl mb-12 lg:mb-14"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#1D4ED8] mb-3">
            Life at Hansai
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A244D]">
            More Than a Workplace
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Inside our offices and across port terminals, our people collaborate
            with precision, openness, and shared pride in keeping global trade
            moving.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12 lg:mb-14"
        >
          {LIFE_BENEFITS.map((benefit) => (
            <motion.div
              key={benefit.title}
              variants={staggerItem}
              whileHover={{
                y: -3,
                transition: { duration: 0.2, ease: EASE_CORPORATE },
              }}
              className="flex items-start gap-4 p-5 rounded-xl bg-slate-50 border border-slate-200/80 hover:border-blue-200 hover:bg-white hover:shadow-sm transition-all duration-200"
            >
              <div className="w-10 h-10 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0">
                <DynamicIcon name={benefit.icon} className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-display text-base font-bold text-[#0A244D]">
                  {benefit.title}
                </h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Editorial Visual Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
          {LIFE_GALLERY.map((item) => (
            <motion.figure
              key={item.id}
              variants={imageReveal}
              initial="hidden"
              whileInView="visible"
              viewport={viewportOnce}
              className={`${item.span} ${item.heightClass} group relative rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/80 shadow-sm`}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#041229]/85 via-[#041229]/20 to-transparent opacity-90 transition-opacity duration-300"
                aria-hidden="true"
              />
              <figcaption className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-white">
                <span className="inline-block px-2.5 py-1 rounded-md bg-white/15 backdrop-blur-sm border border-white/20 text-[11px] font-semibold uppercase tracking-wider text-blue-100 mb-2">
                  {item.tag}
                </span>
                <p className="font-display text-base sm:text-lg font-semibold leading-snug">
                  {item.caption}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
