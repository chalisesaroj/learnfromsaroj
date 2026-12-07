import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  Maximize2,
  Minimize2,
  Sun,
  Moon,
  Printer,
  ClipboardCheck,
  Grid
} from 'lucide-react';
import { ALL_MEASUREMENT_SLIDES } from './data/allSlides';
import { MEASUREMENT_TOPICS } from './data/topics';
import { SlideRenderer } from './components/SlideRenderer';
import { ProgressBar } from './components/ProgressBar';
import { QuizEngine } from './components/QuizEngine';

function parseHashToSlideIndex(): number | null {
  if (typeof window === 'undefined') return null;
  const match = window.location.hash.match(/^#\/measurement\/([^/]+)\/slide\/(\d+)$/);
  if (!match) return null;
  const [, topicId, numStr] = match;
  const localIdx = Math.max(1, parseInt(numStr, 10)) - 1;
  const topicSlides = ALL_MEASUREMENT_SLIDES.filter((s) => s.topic === topicId);
  const target = topicSlides[localIdx] || topicSlides[0];
  if (!target) return null;
  const globalIdx = ALL_MEASUREMENT_SLIDES.findIndex((s) => s.id === target.id);
  return globalIdx >= 0 ? globalIdx : null;
}

function buildHashForSlide(globalIdx: number): string {
  const slide = ALL_MEASUREMENT_SLIDES[globalIdx];
  if (!slide) return '#/measurement/3.1/slide/1';
  const topicSlides = ALL_MEASUREMENT_SLIDES.filter((s) => s.topic === slide.topic);
  const localNum = Math.max(1, topicSlides.findIndex((s) => s.id === slide.id) + 1);
  return `#/measurement/${slide.topic}/slide/${localNum}`;
}

export const MeasurementModule: React.FC = () => {
  const [slideIdx, setSlideIdx] = useState<number>(() => parseHashToSlideIndex() ?? 0);
  const [activeStep, setActiveStep] = useState<number>(0);
  const [isDarkStage, setIsDarkStage] = useState<boolean>(true);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(false);
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);

  const currentSlide = ALL_MEASUREMENT_SLIDES[slideIdx] || ALL_MEASUREMENT_SLIDES[0];

  const groupedTopics = useMemo(() => {
    return MEASUREMENT_TOPICS.map((tp) => ({
      topic: tp,
      slides: ALL_MEASUREMENT_SLIDES.map((s, idx) => ({ slide: s, idx })).filter(
        (item) => item.slide.topic === tp.id
      )
    }));
  }, []);

  // Sync hash URL cleanly (GitHub Pages compatible)
  useEffect(() => {
    const targetHash = buildHashForSlide(slideIdx);
    if (window.location.hash.startsWith('#/measurement') || slideIdx > 0) {
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash);
      }
    }
    setActiveStep(0);
  }, [slideIdx]);

  // Listen to browser hashchange for deep linking (#/measurement/3.2.2/slide/4)
  useEffect(() => {
    const onHash = () => {
      const idx = parseHashToSlideIndex();
      if (idx !== null) setSlideIdx(idx);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Keyboard navigation: ArrowLeft, ArrowRight, Space ("reveal step")
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (activeQuizId) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        setSlideIdx((i) => Math.min(ALL_MEASUREMENT_SLIDES.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSlideIdx((i) => Math.max(0, i - 1));
      } else if (e.key === ' ') {
        const seqBlock = currentSlide.blocks.find((b) => b.t === 'sequence');
        if (seqBlock && seqBlock.t === 'sequence') {
          e.preventDefault();
          setActiveStep((st) => (st + 1) % seqBlock.steps.length);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentSlide, activeQuizId]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const toggleFullscreen = async () => {
    if (!stageRef.current) return;
    try {
      if (!document.fullscreenElement) {
        await stageRef.current.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore fullscreen denial in restricted iframe
    }
  };

  const jumpToTopic = (topicId: string) => {
    const first = ALL_MEASUREMENT_SLIDES.findIndex((s) => s.topic === topicId);
    if (first >= 0) {
      setSlideIdx(first);
      setDrawerOpen(false);
    }
  };

  return (
    <div
      ref={stageRef}
      className={`${isDarkStage ? 'dark' : ''} rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 print:border-0`}
    >
      <div className="bg-slate-50 dark:bg-[#0B1220] text-slate-900 dark:text-slate-100 p-4 sm:p-6 space-y-5 min-h-[78vh] flex flex-col">
        {/* Top Module Toolbar */}
        <div className="flex items-center justify-between gap-3 flex-wrap border-b border-slate-200 dark:border-slate-800 pb-3 print:hidden">
          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              type="button"
              onClick={() => setDrawerOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold hover:border-teal-400 whitespace-nowrap shrink-0"
            >
              {drawerOpen ? <X className="w-3.5 h-3.5" /> : <Menu className="w-3.5 h-3.5" />}
              <span>Index (3.1–3.7)</span>
            </button>

            <button
              type="button"
              onClick={() => jumpToTopic('3.2.2')}
              className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-mono font-semibold text-teal-700 dark:text-teal-300 hover:border-teal-400 whitespace-nowrap shrink-0"
            >
              3.2.2 Strain Gauge
            </button>

            <button
              type="button"
              onClick={() => jumpToTopic('matrix')}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold hover:border-teal-400 whitespace-nowrap shrink-0"
            >
              <Grid className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
              <span>O1–O5 Matrix</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveQuizId(activeQuizId ? null : 'quiz-unit4')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold whitespace-nowrap shrink-0"
            >
              <ClipboardCheck className="w-3.5 h-3.5" />
              <span>{activeQuizId ? 'Back to Slides' : 'Unit IV Quiz (20Q)'}</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsDarkStage((d) => !d)}
              aria-label="Toggle dark/light stage theme"
              className="p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-teal-400"
            >
              {isDarkStage ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              aria-label="Print slide to PDF"
              className="p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-teal-400"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label="Toggle fullscreen"
              className="p-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-teal-400"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Slide Index Drawer */}
        {drawerOpen && (
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[420px] overflow-y-auto print:hidden">
            {groupedTopics.map(({ topic, slides }) => (
              <div
                key={topic.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 space-y-1.5"
              >
                <div className="text-xs font-mono font-bold text-teal-700 dark:text-teal-300">
                  {topic.id === 'matrix' ? 'Coverage Matrix' : `Topic ${topic.id}`} · {topic.objectives.join(', ')}
                </div>
                <div className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  {topic.title}
                </div>
                <div className="space-y-1 pt-1">
                  {slides.map(({ slide, idx }) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => {
                        setSlideIdx(idx);
                        setActiveQuizId(null);
                        setDrawerOpen(false);
                      }}
                      className={`w-full text-left px-2 py-1 rounded text-xs truncate transition-colors ${
                        idx === slideIdx
                          ? 'bg-teal-600 text-white font-semibold'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {idx + 1}. {slide.title}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Progress Bar with Topic Ticks */}
        {!activeQuizId && (
          <div className="print:hidden">
            <ProgressBar
              slides={ALL_MEASUREMENT_SLIDES}
              topics={MEASUREMENT_TOPICS}
              currentIndex={slideIdx}
              onSelectSlide={(idx) => setSlideIdx(idx)}
            />
          </div>
        )}

        {/* Stage Body: Quiz Engine OR Active 16:9-Friendly Slide Stage */}
        <div
          className="flex-1"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null || activeQuizId) return;
            const dx = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
            if (dx < -60) setSlideIdx((i) => Math.min(ALL_MEASUREMENT_SLIDES.length - 1, i + 1));
            if (dx > 60) setSlideIdx((i) => Math.max(0, i - 1));
            touchStartX.current = null;
          }}
        >
          {activeQuizId ? (
            <QuizEngine quizId={activeQuizId} onClose={() => setActiveQuizId(null)} />
          ) : (
            <SlideRenderer
              slide={currentSlide}
              activeStep={activeStep}
              onStepChange={setActiveStep}
              onOpenQuiz={(qId) => setActiveQuizId(qId)}
              onJumpToTopic={jumpToTopic}
            />
          )}
        </div>

        {/* Bottom Prev/Next Navigation */}
        {!activeQuizId && (
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 print:hidden">
            <button
              type="button"
              disabled={slideIdx === 0}
              onClick={() => setSlideIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm font-semibold disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Previous Slide</span>
            </button>

            <span className="hidden sm:inline text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
              {buildHashForSlide(slideIdx)} · Keys: ← / → · Space (next step)
            </span>

            <button
              type="button"
              disabled={slideIdx >= ALL_MEASUREMENT_SLIDES.length - 1}
              onClick={() => setSlideIdx((i) => Math.min(ALL_MEASUREMENT_SLIDES.length - 1, i + 1))}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold disabled:opacity-40 whitespace-nowrap shrink-0"
            >
              <span>Next Slide</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MeasurementModule;
