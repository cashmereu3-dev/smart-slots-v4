import React from 'react';
import { motion } from 'motion/react';

interface PageTransitionProps {
  children: React.ReactNode;
}

export const PageTransition: React.FC<PageTransitionProps> = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98, filter: 'blur(20px)' }}
      animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
      exit={{ opacity: 0, scale: 1.02, filter: 'blur(20px)' }}
      transition={{ 
        duration: 0.8, 
        ease: [0.8, 0, 0.2, 1] 
      }}
      className="min-h-screen"
    >
      {children}
    </motion.div>
  );
};

export const CinematicLoader = () => {
  return (
    <div className="fixed inset-0 bg-bg-dark flex items-center justify-center z-[9999]">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative"
      >
        <div className="w-24 h-24 rounded-3xl glass-cyan animate-pulse-cyan flex items-center justify-center">
          <motion.div 
            animate={{ 
              rotate: 360,
              scale: [1, 1.2, 1],
            }}
            transition={{ 
              rotate: { duration: 4, repeat: Infinity, ease: "linear" },
              scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
            }}
            className="w-12 h-12 border-2 border-neon-cyan/20 border-t-neon-cyan rounded-full"
          />
        </div>
        <motion.p
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute -bottom-12 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] font-black uppercase tracking-[0.5em] text-neon-cyan italic"
        >
          Synchronizing Matrix
        </motion.p>
      </motion.div>
    </div>
  );
};
