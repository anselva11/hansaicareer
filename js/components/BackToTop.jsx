import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { EASE_CORPORATE } from '../utils/motion';

export default function BackToTop({ visible, onClick }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.3, ease: EASE_CORPORATE }}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClick}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-30 w-11 h-11 rounded-xl bg-[#0A244D] hover:bg-[#1D4ED8] text-white shadow-lg shadow-[#041229]/25 border border-white/15 flex items-center justify-center transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
        >
          <ArrowUp className="w-5 h-5" aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
