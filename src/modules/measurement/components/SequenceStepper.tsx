import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { SequenceStep } from '../types';

export const SequenceStepper: React.FC<{
  steps: SequenceStep[];
  activeStep: number;
  onStepChange: (idx: number) => void;
}> = ({ steps, activeStep, onStepChange }) => {
  const prefersReducedMotion = useReducedMotion();
  const safeIndex = Math.max(0, Math.min(activeStep, steps.length - 1));
  const current = steps[safeIndex];

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 sm:p-5 space-y-4">
      <div className="flex items-center justify-between gap-3 flex-wrap border-b border-slate-200 dark:border-slate-800 pb-2.5">
        <div className="space-y-0.5">
          <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
            Working Sequence ({safeIndex + 1} / {steps.length})
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Step through or press Space to highlight the corresponding component
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onStepChange(Math.max(0, safeIndex - 1))}
            disabled={safeIndex === 0}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 disabled:opacity-40 whitespace-nowrap shrink-0"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Prev</span>
          </button>
          <button
            type="button"
            onClick={() => onStepChange((safeIndex + 1) % steps.length)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold whitespace-nowrap shrink-0"
          >
            <span>{safeIndex === steps.length - 1 ? 'Restart' : 'Next Step'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onStepChange(0)}
            aria-label="Reset sequence"
            className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Step selector strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
        {steps.map((st, idx) => {
          const active = idx === safeIndex;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => onStepChange(idx)}
              className={`text-left px-2.5 py-2 rounded-lg border text-xs transition-colors ${
                active
                  ? 'border-teal-500 bg-teal-50 dark:bg-teal-950/40 text-teal-800 dark:text-teal-200 font-bold'
                  : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-300'
              }`}
            >
              <span className="font-mono text-[11px] block opacity-75">Step {idx + 1}</span>
              <span className="truncate block">{st.title}</span>
            </button>
          );
        })}
      </div>

      {/* Active step detail */}
      {current && (
        <motion.div
          key={safeIndex}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
          className="rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 p-3.5 space-y-1.5"
        >
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
              {safeIndex + 1}. {current.title}
            </div>
            {current.signal && (
              <span className="font-mono text-xs font-semibold text-teal-700 dark:text-teal-300">
                Signal: {current.signal}
              </span>
            )}
          </div>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {current.detail}
          </p>
        </motion.div>
      )}
    </div>
  );
};
