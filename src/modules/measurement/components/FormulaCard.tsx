import React from 'react';
import { MathRenderer } from '../../../components/MathRenderer';
import { FormulaVariable } from '../types';

export const FormulaCard: React.FC<{
  title: string;
  plainMeaning?: string;
  tex: string;
  vars: FormulaVariable[];
  assumptions?: string;
}> = ({ title, plainMeaning, tex, vars, assumptions }) => {
  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 sm:p-5 space-y-3">
      <div className="flex items-baseline justify-between gap-3 flex-wrap border-b border-slate-200 dark:border-slate-800 pb-2">
        <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-slate-100">
          {title}
        </h3>
        {assumptions && (
          <span className="text-xs text-slate-500 dark:text-slate-400">
            {assumptions}
          </span>
        )}
      </div>

      {plainMeaning && (
        <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 bg-teal-50/70 dark:bg-teal-950/30 border border-teal-200/80 dark:border-teal-500/25 rounded-xl px-3.5 py-2.5 leading-relaxed">
          <strong className="text-teal-800 dark:text-teal-300">What this says in plain English: </strong>
          {plainMeaning}
        </p>
      )}

      <div className="rounded-xl bg-slate-50 dark:bg-slate-950/70 border border-slate-200/80 dark:border-slate-800 px-3 py-2 overflow-x-auto">
        <MathRenderer math={tex} display />
      </div>

      {vars.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm tabular-nums">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                <th className="py-1.5 pr-3 font-semibold">Symbol</th>
                <th className="py-1.5 px-2 font-semibold">Quantity</th>
                <th className="py-1.5 pl-2 font-semibold text-right">SI Unit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
              {vars.map((v, idx) => (
                <tr key={idx}>
                  <td className="py-1.5 pr-3 font-mono font-bold text-teal-700 dark:text-teal-300">
                    <MathRenderer math={v.sym} display={false} />
                  </td>
                  <td className="py-1.5 px-2 text-slate-700 dark:text-slate-200">
                    {v.meaning}
                  </td>
                  <td className="py-1.5 pl-2 text-right font-mono text-slate-600 dark:text-slate-400">
                    {v.unit}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
