import React from 'react';
import { motion } from 'framer-motion';
import { CAREER_PROCESS_STEPS } from '../data/careerData';
import {
  fadeUp,
  staggerContainer,
  staggerItem,
  viewportOnce,
  EASE_CORPORATE,
} from '../utils/motion';

export default function CareerProcess() {
  return (
    <section
      id="career-process"
      className="py-20 lg:py-28 bg-slate-50 border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="max-w-2xl mb-14 lg:mb-16"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-[0.14em] text-[#1D4ED8] mb-3">
            Recruitment Process
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A244D]">
            Your Journey With Hansai
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            A clear, structured hiring experience designed to help us get to know
            your strengths and align you with the right team.
          </p>
        </motion.div>

        {/* Desktop Horizontal Timeline */}
        <div className="hidden lg:block relative">
          {/* Connecting Line */}
          <div
            className="absolute top-7 left-[10%] right-[10%] h-0.5 bg-slate-200 overflow-hidden"
            aria-hidden="true"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={viewportOnce}
              transition={{ duration: 0.7, ease: EASE_CORPORATE }}
              style={{ transformOrigin: 'left' }}
              className="w-full h-full bg-gradient-to-r from-[#0A244D] via-[#1D4ED8] to-[#0A244D]"
            />
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="grid grid-cols-5 gap-6 relative z-10"
          >
            {CAREER_PROCESS_STEPS.map((stage) => (
              <motion.div
                key={stage.step}
                variants={staggerItem}
                whileHover={{
                  y: -4,
                  transition: { duration: 0.22, ease: EASE_CORPORATE },
                }}
                className="flex flex-col items-center text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#0A244D] text-white font-display font-bold text-lg flex items-center justify-center shadow-md ring-4 ring-slate-50 mb-6">
                  {stage.step}
                </div>
                <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-[0_2px_12px_-4px_rgba(10,36,77,0.05)] w-full flex-1">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#1D4ED8] mb-1.5">
                    {stage.step} — Stage
                  </p>
                  <h3 className="font-display text-lg font-bold text-[#0A244D] mb-2.5">
                    {stage.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {stage.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Mobile & Tablet Vertical Timeline */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="lg:hidden relative pl-8 sm:pl-10 space-y-6 before:content-[''] before:absolute before:left-[19px] sm:before:left-[23px] before:top-4 before:bottom-4 before:w-0.5 before:bg-slate-200"
        >
          {CAREER_PROCESS_STEPS.map((stage) => (
            <motion.div
              key={stage.step}
              variants={staggerItem}
              className="relative"
            >
              <div className="absolute -left-8 sm:-left-10 top-5 w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#0A244D] text-white font-display font-bold text-sm sm:text-base flex items-center justify-center shadow-sm ring-4 ring-slate-50">
                {stage.step}
              </div>
              <div className="ml-4 sm:ml-6 bg-white rounded-2xl p-5 sm:p-6 border border-slate-200/90 shadow-sm">
                <h3 className="font-display text-lg font-bold text-[#0A244D] mb-1.5">
                  {stage.step} — {stage.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {stage.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
