import React, { useMemo } from 'react';
import { buildObjectiveCoverageMatrix } from '../data/matrix';
import { MEASUREMENT_TOPICS } from '../data/topics';
import { ALL_MEASUREMENT_SLIDES } from '../data/allSlides';
import { QUIZ_BANK } from '../data/quizzes';
import { OBJECTIVE_META } from './ObjectiveBadge';
import { ObjectiveId } from '../types';
import { Check } from 'lucide-react';

const OBJECTIVES: ObjectiveId[] = ['O1', 'O2', 'O3', 'O4', 'O5'];

export const CoverageMatrixView: React.FC<{
  onJumpToTopic?: (topicId: string) => void;
}> = ({ onJumpToTopic }) => {
  const { rows, totalsByObjective } = useMemo(
    () => buildObjectiveCoverageMatrix(MEASUREMENT_TOPICS, ALL_MEASUREMENT_SLIDES, QUIZ_BANK),
    []
  );

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
        {OBJECTIVES.map((o) => {
          const meta = OBJECTIVE_META[o];
          const tot = totalsByObjective[o];
          return (
            <div
              key={o}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-3 space-y-1"
            >
              <div className={`text-xs font-mono font-bold ${meta.colorCls}`}>{o}</div>
              <div className="text-xs text-slate-600 dark:text-slate-300 leading-snug">
                {meta.full}
              </div>
              <div className="pt-1 text-xs font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                {tot.slides} slides · {tot.questions} quiz Qs
              </div>
            </div>
          );
        })}
      </div>

      <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90">
        <table className="w-full text-left border-collapse text-xs sm:text-sm tabular-nums">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/80 text-slate-600 dark:text-slate-300">
              <th className="py-2.5 px-3 font-semibold">Topic</th>
              <th className="py-2.5 px-2 font-semibold text-center">Slides</th>
              <th className="py-2.5 px-2 font-semibold text-center">Quiz Qs</th>
              {OBJECTIVES.map((o) => (
                <th key={o} className="py-2.5 px-2 font-mono font-bold text-center">
                  {o}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
            {rows.map((r) => (
              <tr
                key={r.topicId}
                className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
              >
                <td className="py-2 px-3">
                  <button
                    type="button"
                    onClick={() => onJumpToTopic?.(r.topicId)}
                    className="text-left font-medium text-slate-900 dark:text-slate-100 hover:text-teal-600 dark:hover:text-teal-300 transition-colors"
                  >
                    <span className="font-mono font-bold text-teal-700 dark:text-teal-300 mr-2">
                      {r.topicId}
                    </span>
                    <span>{r.title}</span>
                  </button>
                </td>
                <td className="py-2 px-2 text-center font-mono">{r.slideCount}</td>
                <td className="py-2 px-2 text-center font-mono">{r.quizCount}</td>
                {OBJECTIVES.map((o) => (
                  <td key={o} className="py-2 px-2 text-center">
                    {r.coverage[o] > 0 ? (
                      <span className="inline-flex items-center justify-center gap-1 font-mono font-bold text-teal-600 dark:text-teal-300">
                        <Check className="w-3.5 h-3.5" />
                        {r.coverage[o]}
                      </span>
                    ) : (
                      <span className="text-slate-300 dark:text-slate-700">—</span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
