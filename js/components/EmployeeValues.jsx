import React from 'react';
import { motion } from 'framer-motion';
import DynamicIcon from './DynamicIcon';
import { EMPLOYEE_VALUES } from '../data/careerData';
import {
  fadeUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
  EASE_CORPORATE,
} from '../utils/motion';

export default function EmployeeValues() {
  return (
    <section
      id="values"
      className="py-20 lg:py-28 bg-slate-50 border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="text-center max-w-2xl mx-auto mb-12 lg:mb-16"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#1D4ED8] mb-3">
            Our Core Values
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A244D]">
            What We Value
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Five guiding principles that shape how we serve global clients,
            support colleagues, and grow together across borders.
          </p>
        </motion.div>

        {/* 5 Value Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5"
        >
          {EMPLOYEE_VALUES.map((val) => (
            <motion.article
              key={val.id}
              variants={staggerItem}
              whileHover={{
                y: -5,
                transition: { duration: 0.24, ease: EASE_CORPORATE },
              }}
              className="group bg-white rounded-2xl p-6 border border-slate-200/90 shadow-[0_2px_12px_-4px_rgba(10,36,77,0.05)] hover:shadow-[0_14px_28px_-10px_rgba(10,36,77,0.12)] hover:border-blue-200 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#EFF6FF] group-hover:bg-[#0A244D] text-[#1D4ED8] group-hover:text-white flex items-center justify-center transition-colors duration-300">
                    <DynamicIcon name={val.icon} className="w-5 h-5" />
                  </div>
                  <span className="font-display text-xs font-bold tracking-wider text-slate-300 group-hover:text-[#1D4ED8] transition-colors">
                    {val.number}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#0A244D] mb-2">
                  {val.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {val.description}
                </p>
              </div>
              <div className="mt-6 h-0.5 w-8 bg-slate-200 group-hover:w-full group-hover:bg-[#1D4ED8] rounded-full transition-all duration-300" />
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
