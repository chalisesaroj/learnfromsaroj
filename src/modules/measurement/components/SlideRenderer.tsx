import React, { useState, useEffect } from 'react';
import { Block, Slide } from '../types';
import { ObjectiveBadge } from './ObjectiveBadge';
import { FigureFrame } from './FigureFrame';
import { FormulaCard } from './FormulaCard';
import { BackCalcCard } from './BackCalcCard';
import { SequenceStepper } from './SequenceStepper';
import { Callout } from './Callout';
import { MeasurementWidget } from '../widgets/MeasurementWidgets';
import { CoverageMatrixView } from './CoverageMatrixView';
import { HelpCircle, Compass } from 'lucide-react';

export const SlideRenderer: React.FC<{
  slide: Slide;
  activeStep: number;
  onStepChange: (step: number) => void;
  onOpenQuiz: (quizId: string) => void;
  onJumpToTopic: (topicId: string) => void;
}> = ({ slide, activeStep, onStepChange, onOpenQuiz, onJumpToTopic }) => {
  const [selectedPart, setSelectedPart] = useState<number | null>(null);

  const sequenceBlock = slide.blocks.find((b) => b.t === 'sequence');
  const intuitionBlock = slide.blocks.find((b) => b.t === 'intuition');
  const figureBlock = slide.blocks.find((b) => b.t === 'figure');
  const secondaryBlocks = slide.blocks.filter((b) => b.t !== 'figure' && b.t !== 'intuition');

  // Sync highlighted figure part with sequence stepper or manual part selection
  useEffect(() => {
    setSelectedPart(null);
  }, [slide.id]);

  const highlightedPart =
    selectedPart ??
    (sequenceBlock && sequenceBlock.t === 'sequence'
      ? sequenceBlock.steps[activeStep]?.highlightPart ?? null
      : null);

  const renderBlock = (block: Block, idx: number) => {
    switch (block.t) {
      case 'intuition':
        return (
          <div
            key={idx}
            className="rounded-2xl border border-amber-300/70 dark:border-amber-500/30 bg-amber-50/70 dark:bg-amber-950/20 p-4 sm:p-5 space-y-2.5"
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
              <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Big Picture — In Plain English</span>
            </div>
            <p className="text-base sm:text-lg font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
              {block.summary}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-1 text-sm sm:text-base">
              <div className="rounded-xl bg-white/80 dark:bg-slate-900/70 border border-amber-200/70 dark:border-amber-500/20 px-3.5 py-2.5 text-slate-700 dark:text-slate-200 leading-relaxed">
                <strong className="text-amber-800 dark:text-amber-300">Everyday Analogy: </strong>
                {block.analogy}
              </div>
              {block.takeaway && (
                <div className="rounded-xl bg-white/80 dark:bg-slate-900/70 border border-teal-200/70 dark:border-teal-500/20 px-3.5 py-2.5 text-slate-700 dark:text-slate-200 leading-relaxed">
                  <strong className="text-teal-700 dark:text-teal-300">Key Takeaway: </strong>
                  {block.takeaway}
                </div>
              )}
            </div>
          </div>
        );

      case 'figure':
        return (
          <FigureFrame
            key={idx}
            id={block.id}
            caption={block.caption}
            labels={block.labels}
            highlightPart={highlightedPart}
            onSelectPart={(n) => setSelectedPart((prev) => (prev === n ? null : n))}
          />
        );

      case 'construction':
        return (
          <div
            key={idx}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 space-y-2.5"
          >
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              Inside the Device — Part by Part (Click a row to spotlight it)
            </h3>
            <div className="divide-y divide-slate-200/70 dark:divide-slate-800/70 text-sm sm:text-base">
              {block.parts.map((p) => {
                const isActive = highlightedPart === p.n;
                return (
                  <button
                    key={p.n}
                    type="button"
                    onClick={() => setSelectedPart((prev) => (prev === p.n ? null : p.n))}
                    className={`w-full text-left py-2 px-2.5 rounded-lg flex items-baseline gap-3 transition-colors ${
                      isActive
                        ? 'bg-teal-50 dark:bg-teal-950/50 text-teal-900 dark:text-teal-100'
                        : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-900 dark:bg-teal-500 text-white dark:text-slate-950 shrink-0 tabular-nums">
                      {p.n}
                    </span>
                    <span className="font-bold text-slate-900 dark:text-slate-100 shrink-0">
                      {p.name}:
                    </span>
                    <span className="text-slate-700 dark:text-slate-300 text-sm">{p.role}</span>
                  </button>
                );
              })}
            </div>
          </div>
        );

      case 'principle':
        return (
          <div
            key={idx}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 sm:p-5 space-y-2.5"
          >
            <h3 className="text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-400">
              How It Actually Works
            </h3>
            <p className="text-base sm:text-lg text-slate-800 dark:text-slate-200 leading-relaxed">
              {block.text}
            </p>
            {block.law && (
              <div className="rounded-lg bg-slate-50 dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 px-3.5 py-2 font-mono text-xs sm:text-sm text-teal-700 dark:text-teal-300">
                {block.law}
              </div>
            )}
          </div>
        );

      case 'sequence':
        return (
          <SequenceStepper
            key={idx}
            steps={block.steps}
            activeStep={activeStep}
            onStepChange={(step) => {
              setSelectedPart(null);
              onStepChange(step);
            }}
          />
        );

      case 'formula':
        return (
          <FormulaCard
            key={idx}
            title={block.title}
            plainMeaning={block.plainMeaning}
            tex={block.tex}
            vars={block.vars}
            assumptions={block.assumptions}
          />
        );

      case 'backcalc':
        return (
          <BackCalcCard
            key={idx}
            title={block.title}
            plainStory={block.plainStory}
            chain={block.chain}
            tex={block.tex}
            example={block.example}
            widget={block.widget}
            mechanicalOnlyNote={block.mechanicalOnlyNote}
          />
        );

      case 'compare':
        return (
          <div
            key={idx}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 space-y-2.5 overflow-x-auto"
          >
            {block.caption && (
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                {block.caption}
              </h3>
            )}
            {block.plainMeaning && (
              <p className="text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 rounded-lg px-3 py-2">
                {block.plainMeaning}
              </p>
            )}
            <table className="w-full text-left border-collapse text-xs sm:text-sm tabular-nums">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                  {block.cols.map((c) => (
                    <th key={c} className="py-2 pr-3 font-semibold">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/70 dark:divide-slate-800/70">
                {block.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`py-2 pr-3 ${
                          cIdx === 0
                            ? 'font-semibold text-slate-900 dark:text-slate-100'
                            : 'text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case 'application':
        return (
          <div
            key={idx}
            className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4 sm:p-5 space-y-2"
          >
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
              {block.title || 'Applications & Engineering Limits'}
            </h3>
            <ul className="space-y-2 text-base text-slate-800 dark:text-slate-200 list-disc pl-5 leading-relaxed">
              {block.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        );

      case 'callout':
        return <Callout key={idx} kind={block.kind} text={block.text} />;

      case 'widget':
        return (
          <div
            key={idx}
            className="rounded-2xl border border-teal-500/30 bg-white dark:bg-slate-900/90 p-4 sm:p-5 space-y-3"
          >
            {block.title && (
              <h3 className="text-sm font-bold text-teal-700 dark:text-teal-300">
                {block.title}
              </h3>
            )}
            <MeasurementWidget id={block.id} />
          </div>
        );

      case 'quizlink':
        return (
          <div key={idx} className="pt-1">
            <button
              type="button"
              onClick={() => onOpenQuiz(block.quizId)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <HelpCircle className="w-4 h-4" />
              <span>{block.label || 'Launch Topic Quiz'}</span>
            </button>
          </div>
        );

      case 'matrix':
        return <CoverageMatrixView key={idx} onJumpToTopic={onJumpToTopic} />;

      default:
        return null;
    }
  };

  return (
    <div className="space-y-4">
      {/* Slide Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-3 space-y-1.5">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-500 dark:text-slate-400">
            <span className="text-teal-700 dark:text-teal-400">Unit IV · Measurement Systems</span>
            <span aria-hidden="true">·</span>
            <span>Topic {slide.topic === 'matrix' ? 'Coverage' : slide.topic}</span>
          </div>
          <ObjectiveBadge objectives={slide.objective} />
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white text-balance">
          {slide.title}
        </h2>
        {slide.subtitle && (
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {slide.subtitle}
          </p>
        )}
      </div>

      {/* Plain-English Intuition Anchor (always top of stage when present) */}
      {intuitionBlock && renderBlock(intuitionBlock, -1)}

      {/* Stage Grid: on desktop side-by-side when a figure is present; on mobile figure stacks first */}
      {figureBlock ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-6">{renderBlock(figureBlock, 0)}</div>
          <div className="lg:col-span-6 space-y-4">
            {secondaryBlocks.map((b, i) => renderBlock(b, i + 1))}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {secondaryBlocks.map((b, i) => renderBlock(b, i))}
        </div>
      )}

      {slide.notes && (
        <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800/70 text-xs text-slate-500 dark:text-slate-400">
          <strong className="text-slate-700 dark:text-slate-300">Instructor Note:</strong>{' '}
          {slide.notes}
        </div>
      )}
    </div>
  );
};
