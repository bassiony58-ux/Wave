import React from 'react';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Onboarding() {
  const navigate = useNavigate();

  return (
    <div className="relative flex h-screen w-full flex-col overflow-x-hidden max-w-[480px] mx-auto bg-white shadow-xl">
      <div className="flex w-full flex-row items-center justify-center gap-3 py-6">
        <div className="h-2 w-6 rounded-full bg-primary" />
        <div className="h-2 w-2 rounded-full bg-primary/20" />
        <div className="h-2 w-2 rounded-full bg-primary/20" />
      </div>

      <div className="flex-grow flex flex-col justify-center px-6">
        <div className="w-full flex justify-center mb-8">
          <div className="w-64 h-64 bg-primary/10 rounded-full flex items-center justify-center relative shadow-inner">
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Activity className="text-primary w-20 h-20" />
            </motion.div>
            {/* Decorative sound waves */}
            <motion.div 
              animate={{ scale: [1, 1.2], opacity: [0.5, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 border-4 border-primary/20 rounded-full" 
            />
            <motion.div 
              animate={{ scale: [1, 1.4], opacity: [0.3, 0] }}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
              className="absolute inset-0 border-2 border-secondary/30 rounded-full" 
            />
          </div>
        </div>
        <h1 className="text-slate-900 tracking-tight text-[28px] font-bold leading-tight text-center pb-4 pt-6">Sound Wave Analysis</h1>
        <p className="text-slate-500 text-base font-normal leading-relaxed text-center px-4 mb-8">
          Easily monitor your child's respiratory health with advanced sound analysis to detect wheezing and track lung health.
        </p>
      </div>

      <div className="flex flex-col items-center justify-end pb-8 px-6 mt-auto">
        <div className="flex flex-col w-full gap-4 items-stretch">
          <button 
            onClick={() => navigate('/auth-landing')}
            className="flex items-center justify-center overflow-hidden rounded-xl h-14 px-6 bg-primary hover:bg-primary/90 transition-colors text-white text-lg font-bold shadow-lg shadow-primary/30 w-full"
          >
            <span className="truncate">Next</span>
          </button>
          <button 
            onClick={() => navigate('/auth-landing')}
            className="flex items-center justify-center overflow-hidden rounded-xl h-14 px-6 bg-transparent hover:bg-slate-100 transition-colors text-slate-500 text-base font-medium w-full"
          >
            <span className="truncate">Skip for now</span>
          </button>
        </div>
      </div>
      {/* Safe area spacing for iOS */}
      <div className="h-6 w-full bg-transparent" />
    </div>
  );
}
