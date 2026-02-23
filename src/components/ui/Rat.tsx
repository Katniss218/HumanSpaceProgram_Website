import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface RatProps {
  show: boolean;
}

const Rat: React.FC<RatProps> = ({ show }) => {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 100, opacity: 0 }}
          className="fixed bottom-4 right-4 z-50 pointer-events-none"
        >
          <div className="relative">
             <img 
              src="https://picsum.photos/seed/rat/100/100" 
              alt="Dev Rat" 
              className="w-24 h-24 rounded-full border-2 border-space-accent shadow-[0_0_20px_rgba(0,255,255,0.3)]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -top-8 right-0 bg-space-900 border border-space-accent px-3 py-1 rounded-lg text-xs text-space-accent whitespace-nowrap">
              Squeak! (Dev Mode)
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Rat;
