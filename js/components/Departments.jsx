import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import DynamicIcon from './DynamicIcon';
import { DEPARTMENTS, JOBS } from '../data/careerData';
import {
  fadeUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
  EASE_CORPORATE,
} from '../utils/motion';

export default function Departments({ onSelectDepartment }) {
  const getCountForDepartment = (departmentName) =>
    JOBS.filter((job) => job.department === departmentName).length;

  return (
    <section
      id="departments"
      className="py-20 lg:py-28 bg-slate-50 border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="max-w-2xl mb-12 lg:mb-16"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#1D4ED8] mb-3">
            Career Areas
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A244D]">
            Find Your Place at Hansai
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Explore opportunities across our key departments and discover where your
            skills can make an impact.
          </p>
        </motion.div>

        {/* Department Cards Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {DEPARTMENTS.map((dept) => {
            const count = getCountForDepartment(dept.id);
            return (
              <motion.button
                key={dept.id}
                type="button"
                variants={staggerItem}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.25, ease: EASE_CORPORATE },
                }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectDepartment(dept.id)}
                className="group text-left bg-white rounded-2xl p-6 border border-slate-200/90 shadow-[0_2px_12px_-4px_rgba(10,36,77,0.05)] hover:shadow-[0_16px_32px_-12px_rgba(10,36,77,0.14)] hover:border-[#1D4ED8]/40 transition-all duration-300 flex flex-col justify-between focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-xl bg-[#0A244D] text-white group-hover:bg-[#1D4ED8] flex items-center justify-center transition-colors duration-300 shrink-0">
                      <DynamicIcon name={dept.icon} className="w-5 h-5" />
                    </div>
                    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-[#EFF6FF] text-[#1D4ED8] border border-blue-100">
                      {count} {count === 1 ? 'Position' : 'Positions'}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#0A244D] mb-2 leading-snug">
                    {dept.id}
                  </h3>

                  <p className="text-sm text-slate-600 leading-relaxed mb-4">
                    {dept.description}
                  </p>

                  <ul className="space-y-1.5 mb-6">
                    {dept.focusAreas.map((area) => (
                      <li
                        key={area}
                        className="flex items-center gap-2 text-xs text-slate-500"
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#1D4ED8]/60 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{area}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-semibold text-[#0A244D] group-hover:text-[#1D4ED8] transition-colors">
                  <span>Explore Positions</span>
                  <ArrowRight
                    className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-200"
                    aria-hidden="true"
                  />
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
