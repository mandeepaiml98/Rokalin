import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MODALITIES } from './constants';

const RokalinHero: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="w-full max-w-4xl mx-auto px-4">
      {/* Clean container representing the clinical raw inputs dashboard */}
      <div className="w-full border border-slate-200 bg-white/40 backdrop-blur-md rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.02)] p-6 lg:p-8 text-left transition-all duration-300">
        
        {/* Header introducing the clinical feeds */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4 mb-6">
          <div className="flex flex-col gap-1">
            <span className="text-[9px] font-bold tracking-[0.25em] text-slate-400 uppercase">
              Multimodal Inputs
            </span>
            <h3 className="text-base font-semibold text-slate-900 tracking-tight">
              Standardized Neurological Feeds
            </h3>
          </div>
          <span className="text-[10px] text-slate-400 font-mono">
            Active Modal Feeds: 4/4
          </span>
        </div>

        {/* 2x2 Grid on desktop, 1-column list on mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MODALITIES.map((modality) => {
            return (
              <div
                key={modality.id}
                className="border border-slate-200/50 bg-white/60 backdrop-blur-sm rounded-xl p-4 flex items-start gap-4 transition-all duration-300 hover:border-slate-300/80 hover:bg-white/80"
              >
                {/* Subtle active status pulse indicator */}
                <div className="mt-1 relative flex items-center justify-center h-2.5 w-2.5 shrink-0">
                  <div
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: '#18C3A4' }} // Theme teal active color
                  />
                  {!prefersReducedMotion && (
                    <motion.div
                      className="absolute inset-0 rounded-full"
                      style={{ border: `1.5px solid #18C3A4` }}
                      animate={{ scale: [1, 2.2, 1], opacity: [0.6, 0, 0.6] }}
                      transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                    />
                  )}
                </div>

                <div className="flex-1 flex flex-col min-w-0">
                  <span className="text-xs font-semibold tracking-wide text-slate-950">
                    {modality.label}
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono mt-1">
                    {modality.metric}
                  </span>
                  <p className="text-[10px] text-slate-400 mt-2 font-sans leading-normal">
                    Captured through standard clinical workflows for unified intelligence convergence.
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};

export default RokalinHero;
