import React from 'react';
import { MeasurementFigure } from '../figures/MeasurementFigures';

export const FigureFrame: React.FC<{
  id: string;
  caption: string;
  labels?: string[];
  highlightPart?: number | null;
  onSelectPart?: (n: number) => void;
}> = ({ id, caption, labels, highlightPart = null, onSelectPart }) => {
  return (
    <figure className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/80 p-3 sm:p-4 space-y-3">
      <MeasurementFigure
        id={id}
        highlightPart={highlightPart}
        onSelectPart={onSelectPart}
        title={caption}
      />
      <figcaption className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300 px-1">
        <span>{caption}</span>
        {labels && labels.length > 0 && (
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
            {labels.join(' · ')}
          </span>
        )}
      </figcaption>
    </figure>
  );
};
