import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import { MathRenderer } from '../../../components/MathRenderer';
import { BackCalcExample } from '../types';
import { MeasurementWidget } from '../widgets/MeasurementWidgets';

export const BackCalcCard: React.FC<{
  title: string;
  plainStory?: string;
  chain: string[];
  tex: string[];
  example: BackCalcExample;
  widget?: string;
  mechanicalOnlyNote?: string;
}> = ({ title, plainStory, chain, tex, example, widget, mechanicalOnlyNote }) => {
  const [activeStep, setActiveStep] = useState<number>(0);

  if (mechanicalOnlyNote) {
    return (
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 p-4 flex items-center gap-3 text-sm text-slate-700 dark:text-slate-300">
        <Info className="w-4 h-4 text-slate-500 shrink-0" />
        <span>
          <strong className="text-slate-900 dark:text-slate-100">{title}:</strong>{' '}
          {mechanicalOnlyNote}
        </span>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-teal-500/40 dark:border-teal-500/30 bg-white dark:bg-slate-900/95 p-4 sm:p-5 space-y-4">
      <div className="flex items-center justify-between gap-3 flex-wrap border-b border-slate-200 dark:border-slate-800 pb-2.5">
        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
          How the Computer Reads It Backwards: {title}
        </h3>
        <span className="text-xs font-mono text-teal-700 dark:text-teal-300">
          ADC: V = code · Vref / (2^N − 1)
        </span>
      </div>

      {plainStory && (
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200/80 dark:border-teal-500/25 rounded-xl px-3.5 py-2.5 leading-relaxed">
          <strong className="text-teal-800 dark:text-teal-300">Why we work backwards: </strong>
          {plainStory}
        </p>
      )}

      {/* Clickable Signal Inversion Chain */}
      <div className="flex items-center flex-wrap gap-1.5">
        {chain.map((step, idx) => {
          const isCurrent = activeStep === idx;
          return (
            <React.Fragment key={idx}>
              {idx > 0 && (
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
              )}
              <button
                type="button"
                onClick={() => setActiveStep(idx)}
                className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  isCurrent
                    ? 'bg-teal-600 text-white border-teal-600'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-teal-400'
                }`}
              >
                {idx + 1}. {step}
              </button>
            </React.Fragment>
          );
        })}
      </div>

      {/* Inverse Formula Equations */}
      <div className="rounded-xl bg-slate-50 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 p-3 space-y-2 overflow-x-auto">
        {tex.map((eq, idx) => (
          <div
            key={idx}
            className={`transition-opacity ${
              tex.length > 1 && idx === activeStep
                ? 'opacity-100 ring-1 ring-teal-400/50 rounded-lg px-2'
                : 'opacity-90'
            }`}
          >
            <MathRenderer math={eq} display />
          </div>
        ))}
      </div>

      {/* Worked Numeric Example + Sanity Check */}
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/50 p-3.5 space-y-2 text-xs sm:text-sm tabular-nums">
        <div className="font-bold text-slate-900 dark:text-slate-100">Worked Example</div>
        <div className="flex flex-wrap gap-x-4 gap-y-1 font-mono text-slate-700 dark:text-slate-300">
          {Object.entries(example.given).map(([k, v]) => (
            <span key={k}>
              <strong className="text-slate-900 dark:text-slate-100">{k}:</strong> {v}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2 font-mono font-bold text-teal-700 dark:text-teal-300 pt-1">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>Result: {example.result}</span>
        </div>
        {example.sanityCheck && (
          <div className="text-xs text-amber-700 dark:text-amber-300">
            Sanity check: {example.sanityCheck}
          </div>
        )}
      </div>

      {/* Live Back-Calc Widget */}
      {widget && (
        <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
          <MeasurementWidget id={widget} />
        </div>
      )}
    </div>
  );
};
