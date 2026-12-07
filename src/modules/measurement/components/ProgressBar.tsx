import React from 'react';
import { Slide, TopicInfo } from '../types';

export const ProgressBar: React.FC<{
  slides: Slide[];
  topics: TopicInfo[];
  currentIndex: number;
  onSelectSlide: (idx: number) => void;
}> = ({ slides, topics, currentIndex, onSelectSlide }) => {
  const pct = slides.length > 0 ? ((currentIndex + 1) / slides.length) * 100 : 0;

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-3 text-xs font-mono tabular-nums text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
          {topics.map((tp) => {
            const firstIdx = slides.findIndex((s) => s.topic === tp.id);
            if (firstIdx === -1) return null;
            const currentTopic = slides[currentIndex]?.topic;
            const isActiveTopic = currentTopic === tp.id;
            return (
              <button
                key={tp.id}
                type="button"
                onClick={() => onSelectSlide(firstIdx)}
                title={`${tp.id} ${tp.title}`}
                className={`px-2 py-0.5 rounded transition-colors whitespace-nowrap shrink-0 ${
                  isActiveTopic
                    ? 'bg-teal-600 text-white font-bold'
                    : 'hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                {tp.id}
              </button>
            );
          })}
        </div>

        <span className="shrink-0 font-semibold text-slate-700 dark:text-slate-200">
          Slide {currentIndex + 1} / {slides.length}
        </span>
      </div>

      <div className="h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
        <div
          className="h-full bg-teal-500 transition-all duration-200"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};
