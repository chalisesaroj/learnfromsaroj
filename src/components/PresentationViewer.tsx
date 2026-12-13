import React, { useState, useEffect, useRef } from 'react';
import { CHAPTERS, ChapterId } from '../data/chaptersData';
import { SlideData, TypeItem } from '../types/chapterDeck';
import { FormattedMathText } from './FormattedMathText';
import { MathRenderer } from './MathRenderer';
import { DspInteractiveDemos, DspDemoTab } from './DspInteractiveDemos';
import { Unit4InteractiveSims, Unit4SimType } from './Unit4InteractiveSims';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  BookOpen,
  Menu,
  X,
  Sun,
  Moon,
  Clock,
  HelpCircle,
  Layers,
  FileText,
  UserCheck,
  Users,
  Eye,
  Info,
  BookOpenCheck,
  Sparkles,
  Upload,
  FileDown,
  ExternalLink,
  Camera,
  Presentation,
  Download,
  LayoutGrid,
  MoreVertical,
  PlayCircle,
  EyeOff,
  RotateCcw
} from 'lucide-react';
import { ChapterConfig } from '../data/chaptersData';
import { exportChapterToPptx, svgToPngDataUrlBrowser } from '../utils/pptxExport';
import { resolvePublicAssetUrl } from '../utils/assetUrl';
import { SlideYoutubeCard } from './SlideYoutubeCard';

export interface PresentationViewerProps {
  currentChapterId?: ChapterId | string;
  activeChapterConfig?: ChapterConfig;
  availableChapters?: ChapterConfig[];
  onChapterChange?: (id: any) => void;
  onOpenUploadStudio?: () => void;
  onOpenPdfModal?: () => void;
}

const InteractiveQuizSlide: React.FC<{ quiz: any; title: string; strict18To22?: boolean }> = ({
  quiz,
  title,
  strict18To22 = false
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  return (
    <div className="space-y-4 md:space-y-5 max-w-5xl mx-auto my-auto w-full">
      <h2
        className={`${
          strict18To22 ? 'text-[22px]' : 'text-xl sm:text-3xl md:text-5xl'
        } font-extrabold text-slate-900 dark:text-white border-b pb-2.5 border-slate-200/50 dark:border-slate-800/40 tracking-tight`}
      >
        {title}
      </h2>

      <div className="p-4 sm:p-5 md:p-6 rounded-2xl bg-slate-50/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 shadow-md space-y-4">
        <div
          className={`${
            strict18To22 ? 'text-[20px]' : 'text-lg sm:text-xl md:text-3xl'
          } font-semibold text-slate-900 dark:text-white leading-relaxed`}
        >
          <FormattedMathText text={quiz.question} />
        </div>

        <div className="space-y-2.5">
          {quiz.options.map((opt: string, idx: number) => {
            const isSelected = selectedIdx === idx;
            const isCorrect = idx === quiz.correctIndex;
            let btnClass =
              'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-800 dark:text-slate-200';
            if (showExplanation) {
              if (isCorrect) {
                btnClass =
                  'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-100 font-bold';
              } else if (isSelected) {
                btnClass =
                  'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-900 dark:text-rose-100 line-through';
              }
            } else if (isSelected) {
              btnClass =
                'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-500 text-indigo-900 dark:text-indigo-100 font-bold';
            }

            return (
              <button
                key={idx}
                onClick={() => {
                  setSelectedIdx(idx);
                  setShowExplanation(true);
                }}
                className={`w-full text-left p-3.5 min-h-[52px] rounded-xl border ${
                  strict18To22 ? 'text-[18px]' : 'text-base sm:text-lg md:text-[22px]'
                } transition-all flex items-center justify-between gap-2 ${btnClass}`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 flex items-center justify-center ${
                      strict18To22 ? 'text-[18px]' : 'text-sm sm:text-base'
                    } font-bold shrink-0`}
                  >
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="break-words">
                    <FormattedMathText text={opt} />
                  </span>
                </div>
                {showExplanation && isCorrect && (
                  <span
                    className={`text-emerald-600 dark:text-emerald-400 font-bold ${
                      strict18To22 ? 'text-[18px]' : 'text-xs sm:text-sm md:text-base'
                    } shrink-0`}
                  >
                    ✓ Correct
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {showExplanation && (
          <div
            className={`p-3.5 sm:p-4 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 ${
              strict18To22 ? 'text-[18px]' : 'text-sm sm:text-base md:text-xl'
            } text-slate-800 dark:text-slate-200 space-y-1`}
          >
            <strong className="text-indigo-600 dark:text-indigo-400 block mb-1">Explanation:</strong>
            <FormattedMathText text={quiz.explanation} />
          </div>
        )}
      </div>
    </div>
  );
};

const SmartWorkedText: React.FC<{ value: string }> = ({ value }) => {
  if (!value) return null;
  const trimmed = value.trim();
  if (trimmed.includes('$') || trimmed.includes('\\(')) {
    return <FormattedMathText text={trimmed} />;
  }
  const hasLatexCmd = /\\[a-zA-Z]+|[_^]\{/.test(trimmed);
  const isSimpleMathSymbol = /^[A-Za-z](_[A-Za-z0-9]+)?$/.test(trimmed);
  const withoutLatexText = trimmed.replace(/\\text\{[^}]*\}/g, '').replace(/\\[a-zA-Z]+/g, '');
  const hasMultiWordProse = /[A-Za-z]{2,}\s+[A-Za-z]{2,}/.test(withoutLatexText);
  if ((hasLatexCmd && !hasMultiWordProse) || isSimpleMathSymbol) {
    return <MathRenderer math={trimmed} display={false} />;
  }
  return <FormattedMathText text={trimmed} />;
};

const GivenKeyText: React.FC<{ rawKey: string }> = ({ rawKey }) => {
  const trimmed = rawKey.trim();
  const parenMatch = trimmed.match(/^([^(]+?)\s*\(([^()]+)\)$/);
  if (parenMatch && /\s/.test(parenMatch[1].trim())) {
    const label = parenMatch[1].trim();
    const inner = parenMatch[2].trim();
    return (
      <>
        <FormattedMathText text={label} /> (<SmartWorkedText value={inner} />)
      </>
    );
  }
  return <SmartWorkedText value={trimmed} />;
};

const StructuredWorkedExampleSlide: React.FC<{
  example: any;
  title: string;
  strict18To22?: boolean;
  revealStep: number;
  onRevealStepChange: (next: number) => void;
  imageUrl?: string;
  imageCaption?: string;
}> = ({
  example,
  title,
  strict18To22 = false,
  revealStep,
  onRevealStepChange,
  imageUrl,
  imageCaption
}) => {
  const steps: any[] = Array.isArray(example.steps) ? example.steps : [];
  const totalPhases = 1 + steps.length + 1; // 1 = Given, 2..N+1 = Steps, N+2 = Final Answer
  const givenEntries = example.given ? Object.entries(example.given) : [];
  const visibleStepsCount = Math.max(0, Math.min(steps.length, revealStep - 1));
  const showGiven = revealStep >= 1;
  const showFinalAnswer = revealStep >= totalPhases;
  const finalAnsStr = String(example.finalAnswer || '').trim();
  const needsPeriod = finalAnsStr.length > 0 && !/[.!?]$/.test(finalAnsStr);

  return (
    <div className="space-y-4 md:space-y-5 max-w-5xl mx-auto my-auto w-full text-left">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b pb-2.5 border-slate-200/70 dark:border-slate-800/60">
        <h2
          className={`${
            strict18To22 ? 'text-[22px]' : 'text-xl sm:text-3xl md:text-4xl'
          } font-extrabold text-slate-900 dark:text-white tracking-tight`}
        >
          {title}
        </h2>
        <span className="text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0">
          {revealStep === 0
            ? 'Question Only · Ask Students to Solve'
            : showFinalAnswer
            ? 'Complete Solution'
            : `Step ${Math.max(0, visibleStepsCount)} of ${steps.length}`}
        </span>
      </div>

      {/* Problem Statement Section (Always visible first so students read & attempt first) */}
      <div
        className={`grid grid-cols-1 ${
          imageUrl && revealStep === 0 ? 'lg:grid-cols-12 gap-5 items-center' : 'gap-3'
        }`}
      >
        <div
          className={`${
            imageUrl && revealStep === 0 ? 'lg:col-span-7' : ''
          } p-5 sm:p-6 rounded-2xl bg-slate-50/90 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-3`}
        >
          <div className="text-xs sm:text-sm font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
            Numerical Problem
          </div>
          <div
            className={`${
              strict18To22
                ? 'text-[20px]'
                : revealStep === 0
                ? 'text-lg sm:text-xl md:text-2xl'
                : 'text-base sm:text-lg md:text-xl'
            } text-slate-900 dark:text-slate-100 leading-relaxed font-medium`}
          >
            <FormattedMathText text={example.problem} />
          </div>

          {/* Instructor Reveal Controls */}
          <div className="pt-3 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              {!showFinalAnswer ? (
                <>
                  <button
                    type="button"
                    onClick={() => onRevealStepChange(Math.min(totalPhases, revealStep + 1))}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                    <span>
                      {revealStep === 0
                        ? 'Reveal Given & Start Solution'
                        : revealStep === 1
                        ? 'Reveal Step 1'
                        : visibleStepsCount < steps.length
                        ? `Reveal Step ${visibleStepsCount + 1}`
                        : 'Reveal Final Answer'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onRevealStepChange(totalPhases)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <Eye className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                    <span>Show Full Solution</span>
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => onRevealStepChange(0)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                >
                  <EyeOff className="w-4 h-4 text-slate-500" />
                  <span>Hide Solution (Reset to Question)</span>
                </button>
              )}

              {revealStep > 0 && !showFinalAnswer && (
                <button
                  type="button"
                  onClick={() => onRevealStepChange(0)}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer"
                  title="Hide solution back to question only"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>

            <span className="text-[11px] sm:text-xs font-mono text-slate-500 dark:text-slate-400">
              Shortcuts: Enter (Next Step) · R (Show/Hide All)
            </span>
          </div>
        </div>

        {imageUrl && revealStep === 0 && (
          <div className="lg:col-span-5 flex justify-center">
            <SlideImageCard
              imageUrl={imageUrl}
              imageCaption={imageCaption}
              maxHeight="max-h-[34vh] sm:max-h-[42vh]"
            />
          </div>
        )}
      </div>

      {/* Book-Style Analytical Solution (Hidden until Instructor triggers reveal) */}
      {showGiven && (
        <div className="p-5 sm:p-7 rounded-2xl bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-5 md:max-h-[54vh] md:overflow-y-auto">
          <div className="font-serif text-lg sm:text-xl font-bold text-slate-900 dark:text-white border-b border-slate-200/80 dark:border-slate-800 pb-2">
            Solution:
          </div>

          {/* Flowing Book-Style "Given that," Sentence (No Table Rows) */}
          {givenEntries.length > 0 && (
            <p
              className={`${
                strict18To22 ? 'text-[18px]' : 'text-base sm:text-lg'
              } text-slate-800 dark:text-slate-200 leading-relaxed`}
            >
              <strong className="font-semibold text-slate-900 dark:text-white mr-1.5">
                Given that,
              </strong>
              {givenEntries.map(([key, val], idx) => {
                const vStr = String(val || '').trim();
                const hasEqInKey = key.includes('=');
                return (
                  <React.Fragment key={key}>
                    {idx > 0 && idx === givenEntries.length - 1
                      ? givenEntries.length > 2
                        ? ', and '
                        : ' and '
                      : idx > 0
                      ? ', '
                      : ''}
                    <span className="inline">
                      <GivenKeyText rawKey={key} />
                      {vStr ? (hasEqInKey ? ' (' : ' = ') : ''}
                      {vStr ? <SmartWorkedText value={vStr} /> : null}
                      {vStr && hasEqInKey ? ')' : ''}
                    </span>
                  </React.Fragment>
                );
              })}
              .
            </p>
          )}

          {/* Book-Style Articulated Steps (No Table Rows or Nested Boxes) */}
          {visibleStepsCount > 0 && (
            <div className="space-y-5 pt-1">
              {steps.slice(0, visibleStepsCount).map((st: any, idx: number) => (
                <div
                  key={idx}
                  className="space-y-2.5 pt-3 border-t border-slate-100 dark:border-slate-900 first:border-t-0 first:pt-0"
                >
                  <p
                    className={`${
                      strict18To22 ? 'text-[18px]' : 'text-base sm:text-lg'
                    } text-slate-800 dark:text-slate-200 leading-relaxed`}
                  >
                    <strong className="text-indigo-700 dark:text-indigo-400 mr-1.5">
                      Step {st.stepNumber || idx + 1} ({st.title}):
                    </strong>
                    {st.explanation ? <FormattedMathText text={st.explanation} /> : null}
                  </p>
                  {st.math && (
                    <div className="py-1 overflow-x-auto max-w-full">
                      <MathRenderer math={st.math} display />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Book-Style Conclusion ("Therefore, ...") */}
          {showFinalAnswer && (
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
              <div
                className={`${
                  strict18To22 ? 'text-[19px]' : 'text-base sm:text-xl'
                } text-emerald-900 dark:text-emerald-200 leading-relaxed font-semibold`}
              >
                <span className="font-bold text-emerald-700 dark:text-emerald-400 mr-1.5">
                  Therefore,
                </span>
                <SmartWorkedText value={finalAnsStr} />
                {needsPeriod ? '.' : ''}
              </div>
              {example.practicalInsight && (
                <p
                  className={`${
                    strict18To22 ? 'text-[18px]' : 'text-sm sm:text-base'
                  } text-slate-600 dark:text-slate-400 italic leading-relaxed`}
                >
                  <strong className="not-italic text-slate-800 dark:text-slate-200 mr-1">
                    Engineering Insight:
                  </strong>
                  <FormattedMathText text={example.practicalInsight} />
                </p>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

function triggerBlobDownload(href: string, filename: string) {
  const link = document.createElement('a');
  link.href = href;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

async function downloadPhotoHighRes(imageUrl: string, caption?: string) {
  const resolvedUrl = resolvePublicAssetUrl(imageUrl);
  const safeBase = (caption || 'instrumentation_photo')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '')
    .slice(0, 48);
  const ext = resolvedUrl.toLowerCase().includes('.png') ? 'png' : 'jpg';
  const filename = `${safeBase || 'lab_photo'}.${ext}`;

  try {
    const res = await fetch(resolvedUrl);
    if (res.ok) {
      const blob = await res.blob();
      const objUrl = URL.createObjectURL(blob);
      triggerBlobDownload(objUrl, filename);
      setTimeout(() => URL.revokeObjectURL(objUrl), 2500);
      return;
    }
  } catch {
    // Fallback to direct anchor download
  }
  triggerBlobDownload(resolvedUrl, filename);
}

const SlideImageCard: React.FC<{
  imageUrl: string;
  imageCaption?: string;
  className?: string;
  maxHeight?: string;
}> = ({ imageUrl, imageCaption, className = '', maxHeight = 'max-h-[70vh]' }) => {
  const [isZoomed, setIsZoomed] = useState(false);
  const [imgError, setImgError] = useState(false);
  const resolvedUrl = resolvePublicAssetUrl(imageUrl);

  useEffect(() => {
    setImgError(false);
  }, [imageUrl]);

  return (
    <>
      <div className={`flex flex-col h-full justify-center w-full ${className}`}>
        <div
          onClick={() => !imgError && setIsZoomed(true)}
          className={`relative group ${imgError ? 'cursor-default' : 'cursor-zoom-in'} overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 shadow-lg transition-all hover:shadow-2xl hover:border-blue-500/50 flex flex-col items-center justify-center ${maxHeight}`}
        >
          {imgError ? (
            <div className="w-full min-h-[200px] p-6 flex flex-col items-center justify-center text-center gap-2 bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300">
              <Camera className="w-8 h-8 text-blue-500" />
              <span className="text-[18px] font-semibold">{imageCaption || 'Sensor Hardware Visual'}</span>
            </div>
          ) : (
            <img
              src={resolvedUrl}
              alt={imageCaption || 'Technical presentation visual'}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
              loading="eager"
            />
          )}
          <div className="absolute top-3 right-3 flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                downloadPhotoHighRes(imageUrl, imageCaption);
              }}
              className="px-2.5 py-1 rounded-md bg-slate-900/85 hover:bg-blue-600 backdrop-blur-sm text-[18px] font-semibold text-white flex items-center gap-1.5 shadow-md transition-colors cursor-pointer"
              title="Download High-Resolution Image"
            >
              <Download className="w-4 h-4" />
              <span>Save</span>
            </button>
            <div className="px-2.5 py-1 rounded-md bg-black/65 backdrop-blur-sm text-[18px] font-medium text-white/90 flex items-center gap-1.5 pointer-events-none">
              <Eye className="w-4 h-4" />
              <span>Zoom</span>
            </div>
          </div>
        </div>
        {imageCaption && (
          <div className="mt-2.5 px-1 flex items-start gap-2 text-[18px] text-slate-700 dark:text-slate-300">
            <Camera className="w-5 h-5 text-blue-500 shrink-0 mt-1" />
            <span className="leading-snug">{imageCaption}</span>
          </div>
        )}
      </div>

      {/* Lightbox / Zoom modal */}
      {isZoomed && (
        <div
          onClick={() => setIsZoomed(false)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4 cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl max-h-[90vh] flex flex-col items-center cursor-default"
          >
            <img
              src={resolvedUrl}
              alt={imageCaption || 'Zoomed view'}
              referrerPolicy="no-referrer"
              className="max-w-full max-h-[80vh] object-contain rounded-xl shadow-2xl border border-white/20"
            />
            {imageCaption && (
              <p className="mt-3 text-center text-[18px] text-slate-200 max-w-3xl bg-black/50 px-4 py-2 rounded-lg">
                {imageCaption}
              </p>
            )}
            <div className="absolute -top-12 right-0 flex items-center gap-2">
              <button
                type="button"
                onClick={() => downloadPhotoHighRes(imageUrl, imageCaption)}
                className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[18px] font-semibold flex items-center gap-1.5 shadow-lg transition-colors"
                title="Download original high-resolution photograph"
              >
                <Download className="w-4 h-4" />
                <span>Download HD</span>
              </button>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                className="p-2 text-white/80 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export const PresentationViewer: React.FC<PresentationViewerProps> = ({
  currentChapterId,
  activeChapterConfig,
  availableChapters,
  onChapterChange,
  onOpenUploadStudio,
  onOpenPdfModal
}) => {
  const [internalChapterId, setInternalChapterId] = useState<string>(currentChapterId || 'unit1');
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const activeChapterId = currentChapterId || internalChapterId;

  const handleSelectChapter = (id: string) => {
    setInternalChapterId(id);
    setCurrentSlideIndex(0);
    if (onChapterChange) {
      onChapterChange(id);
    }
  };

  useEffect(() => {
    if (currentChapterId && currentChapterId !== internalChapterId) {
      setInternalChapterId(currentChapterId);
      setCurrentSlideIndex(0);
    }
  }, [currentChapterId, internalChapterId]);

  // Use activeChapterConfig if provided, otherwise fallback to registry
  const chapter = activeChapterConfig || CHAPTERS[activeChapterId as ChapterId] || CHAPTERS.unit1;
  const slides = chapter.slides || [];
  const figures = chapter.figures || {};

  useEffect(() => {
    if (slides.length > 0 && currentSlideIndex >= slides.length) {
      setCurrentSlideIndex(0);
    }
  }, [slides.length, currentSlideIndex]);

  const [showNotes, setShowNotes] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showOverview, setShowOverview] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false); // Quarto defaults to clean light theme
  const [showNotesExplainer, setShowNotesExplainer] = useState(false);
  const [presenterMode, setPresenterMode] = useState(false); // Dual window / split presenter view
  const [figureViewMode, setFigureViewMode] = useState<'schematic' | 'photo' | 'video'>('schematic');
  const [isSvgZoomed, setIsSvgZoomed] = useState(false);
  const [isPptxExporting, setIsPptxExporting] = useState(false);
  const [showMobileActions, setShowMobileActions] = useState(false);
  const [showEmbeddedDemo, setShowEmbeddedDemo] = useState(false);
  const [numericalRevealStep, setNumericalRevealStep] = useState(0);

  const handleDownloadPptx = async () => {
    const staticPptxFiles: Record<string, string> = {
      unit1: 'Unit1_Fundamentals_of_Measurement_Systems.pptx',
      unit2: 'Unit2_Digital_Signal_Processing.pptx',
      unit3: 'Unit3_Strain_Gauges.pptx',
    };
    const staticFile = staticPptxFiles[chapter.id];
    if (staticFile) {
      const link = document.createElement('a');
      link.href = resolvePublicAssetUrl(staticFile);
      link.download = staticFile;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      return;
    }
    try {
      setIsPptxExporting(true);
      await exportChapterToPptx(chapter);
    } catch (err) {
      console.error('PPTX export error:', err);
    } finally {
      setIsPptxExporting(false);
    }
  };

  const [showFloatingControls, setShowFloatingControls] = useState(false);
  const [showFullscreenHint, setShowFullscreenHint] = useState(false);
  const [isPortraitMobile, setIsPortraitMobile] = useState(false);
  const hideControlsTimerRef = useRef<NodeJS.Timeout | null>(null);
  const hintTimerRef = useRef<NodeJS.Timeout | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  const totalSlides = slides.length;
  const currentSlide: SlideData = slides[currentSlideIndex] || slides[0];
  const nextSlide: SlideData | undefined = slides[currentSlideIndex + 1];

  const isCssLandscapeRotated = isFullscreen && isPortraitMobile;

  useEffect(() => {
    const updateViewportOrientation = () => {
      if (typeof window === 'undefined') return;
      const isPortrait = window.innerHeight > window.innerWidth;
      const isTouchOrSmall =
        window.matchMedia('(pointer: coarse)').matches ||
        /iphone|ipad|ipod|android/i.test(window.navigator.userAgent) ||
        Math.min(window.innerWidth, window.innerHeight) < 768;
      setIsPortraitMobile(isPortrait && isTouchOrSmall);
    };

    updateViewportOrientation();
    window.addEventListener('resize', updateViewportOrientation);
    window.addEventListener('orientationchange', updateViewportOrientation);
    return () => {
      window.removeEventListener('resize', updateViewportOrientation);
      window.removeEventListener('orientationchange', updateViewportOrientation);
    };
  }, [isFullscreen]);

  // Prevent background page scrolling while slide deck is in fullscreen
  useEffect(() => {
    if (!isFullscreen) return;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }, [isFullscreen]);

  // Sync with native fullscreen changes (e.g. user presses Esc in browser)
  useEffect(() => {
    const handleFullscreenChange = () => {
      const docWithWebkit = document as Document & { webkitFullscreenElement?: Element | null };
      const isNowFullscreen = !!(document.fullscreenElement || docWithWebkit.webkitFullscreenElement);
      setIsFullscreen(isNowFullscreen);
      if (isNowFullscreen) {
        setShowFloatingControls(true);
        setShowFullscreenHint(true);
        if (hintTimerRef.current) clearTimeout(hintTimerRef.current);
        hintTimerRef.current = setTimeout(() => setShowFullscreenHint(false), 3000);
        try {
          const orientationApi = screen.orientation as unknown as {
            lock?: (orientation: string) => Promise<void>;
          };
          orientationApi?.lock?.('landscape')?.catch(() => {});
        } catch {
          // Orientation lock unsupported on iOS/desktop; CSS rotation covers portrait mobile
        }
      } else {
        setShowFullscreenHint(false);
        try {
          const orientationApi = screen.orientation as unknown as { unlock?: () => void };
          orientationApi?.unlock?.();
        } catch {
          // ignore
        }
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
    };
  }, []);

  // Reset figure view toggle and worked-example reveal whenever navigating to another slide or chapter
  useEffect(() => {
    setFigureViewMode('schematic');
    setIsSvgZoomed(false);
    setShowEmbeddedDemo(false);
    setNumericalRevealStep(0);
  }, [currentSlideIndex, activeChapterId]);

  const handleMouseMove = () => {
    if (isFullscreen) {
      setShowFloatingControls(true);
      if (hideControlsTimerRef.current) clearTimeout(hideControlsTimerRef.current);
      hideControlsTimerRef.current = setTimeout(() => {
        setShowFloatingControls(false);
      }, 2500);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    if (isFullscreen) {
      setShowFloatingControls(true);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const diffX = e.changedTouches[0].clientX - touchStartX.current;
    const diffY = e.changedTouches[0].clientY - touchStartY.current;
    // When container is CSS-rotated +90deg clockwise, visual horizontal axis is screen Y
    const primaryDelta = isCssLandscapeRotated ? diffY : diffX;
    const crossDelta = isCssLandscapeRotated ? diffX : diffY;

    if (Math.abs(primaryDelta) > 50 && Math.abs(primaryDelta) > Math.abs(crossDelta) * 1.15) {
      if (primaryDelta < 0) {
        setCurrentSlideIndex((prev) => Math.min(prev + 1, totalSlides - 1));
      } else {
        setCurrentSlideIndex((prev) => Math.max(prev - 1, 0));
      }
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  // Keyboard navigation matching Reveal.js hotkeys + worked numerical reveal controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) {
        return;
      }

      const isWorkedSlide = currentSlide?.type === 'worked-example' && Boolean(currentSlide?.workedExample);
      const totalNumericalPhases = isWorkedSlide
        ? 1 + (currentSlide.workedExample?.steps?.length || 0) + 1
        : 0;

      if (isWorkedSlide && (e.key === 'Enter' || e.key === 'ArrowDown')) {
        e.preventDefault();
        setNumericalRevealStep((prev) => Math.min(totalNumericalPhases, prev + 1));
        return;
      }
      if (isWorkedSlide && e.key.toLowerCase() === 'r') {
        e.preventDefault();
        setNumericalRevealStep((prev) => (prev >= totalNumericalPhases ? 0 : totalNumericalPhases));
        return;
      }
      if (isWorkedSlide && e.key === 'Backspace') {
        e.preventDefault();
        setNumericalRevealStep((prev) => Math.max(0, prev - 1));
        return;
      }

      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        setCurrentSlideIndex((prev) => Math.min(prev + 1, totalSlides - 1));
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        setCurrentSlideIndex((prev) => Math.max(prev - 1, 0));
      } else if (e.key === 'Home') {
        e.preventDefault();
        setCurrentSlideIndex(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        setCurrentSlideIndex(totalSlides - 1);
      } else if (e.key.toLowerCase() === 's') {
        e.preventDefault();
        setShowNotes((prev) => !prev);
      } else if (e.key.toLowerCase() === 'p') {
        e.preventDefault();
        setPresenterMode((prev) => !prev);
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        if (isSvgZoomed) {
          setIsSvgZoomed(false);
        } else if (isFullscreen) {
          toggleFullscreen();
        } else if (showOverview) {
          setShowOverview(false);
        } else if (showMenu) {
          setShowMenu(false);
        } else {
          setShowOverview(true);
        }
      } else if (e.key.toLowerCase() === 'o') {
        e.preventDefault();
        setShowOverview((prev) => !prev);
      } else if (e.key.toLowerCase() === 'm') {
        e.preventDefault();
        setShowMenu((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [totalSlides, isFullscreen, showOverview, showMenu, isSvgZoomed, currentSlide]);

  const toggleFullscreen = async () => {
    const docWithWebkit = document as Document & {
      webkitFullscreenElement?: Element | null;
      webkitExitFullscreen?: () => Promise<void>;
    };
    const elWithWebkit = containerRef.current as (HTMLDivElement & {
      webkitRequestFullscreen?: () => Promise<void> | void;
    }) | null;
    const orientationApi = screen.orientation as unknown as {
      lock?: (orientation: string) => Promise<void>;
      unlock?: () => void;
    };

    if (!document.fullscreenElement && !docWithWebkit.webkitFullscreenElement && !isFullscreen) {
      try {
        if (elWithWebkit?.requestFullscreen) {
          await elWithWebkit.requestFullscreen();
        } else if (elWithWebkit?.webkitRequestFullscreen) {
          await elWithWebkit.webkitRequestFullscreen();
        }
      } catch {
        // Fallback to fixed viewport fullscreen (e.g. iOS Safari)
      }
      setIsFullscreen(true);
      try {
        if (orientationApi?.lock) {
          await orientationApi.lock('landscape');
        }
      } catch {
        // iOS Safari & desktop browsers throw; CSS .pwa-landscape-rotated handles portrait phones
      }
      setShowFloatingControls(true);
      setShowFullscreenHint(true);
      if (hintTimerRef.current) clearTimeout(hintTimerRef.current);
      hintTimerRef.current = setTimeout(() => setShowFullscreenHint(false), 3000);
    } else {
      try {
        if (document.fullscreenElement) {
          await document.exitFullscreen();
        } else if (docWithWebkit.webkitExitFullscreen) {
          await docWithWebkit.webkitExitFullscreen();
        }
      } catch {
        // ignore
      }
      try {
        orientationApi?.unlock?.();
      } catch {
        // ignore
      }
      setIsFullscreen(false);
      setShowFullscreenHint(false);
    }
  };

  const currentFigure = currentSlide.figureKey ? figures[currentSlide.figureKey] : null;
  const svgToRender = currentSlide.figureSvg || (currentFigure ? currentFigure.svgContent : null);
  const isStrict18To22 = chapter.id === 'unit4';

  const chapterList = availableChapters && availableChapters.length > 0 ? availableChapters : Object.values(CHAPTERS);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className={`font-sans transition-colors ${
        isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-900'
      } ${
        isCssLandscapeRotated
          ? 'pwa-landscape-rotated overflow-hidden flex flex-col justify-between'
          : isFullscreen
          ? 'fixed inset-0 z-[9999] h-[100dvh] w-[100dvw] p-0 m-0 overflow-hidden flex flex-col justify-between'
          : 'relative flex flex-col rounded-xl border border-slate-300 dark:border-slate-800 shadow-2xl overflow-hidden'
      }`}
    >
      {/* Mobile Compact Header Bar (<768px only) */}
      {!isFullscreen && (
        <div className={`md:hidden border-b select-none transition-colors ${
          isDarkMode ? 'bg-slate-900/95 border-slate-800' : 'bg-white/95 border-slate-200'
        }`}>
          <div className="flex items-center justify-between px-2.5 py-1.5 gap-1.5">
            <div className="flex items-center gap-1.5 min-w-0">
              <button
                onClick={() => {
                  setShowMobileActions(false);
                  setShowMenu(!showMenu);
                }}
                className={`min-h-[42px] min-w-[42px] flex items-center justify-center rounded-lg transition-colors ${
                  showMenu
                    ? 'bg-blue-600 text-white'
                    : isDarkMode
                    ? 'hover:bg-slate-800 text-slate-300'
                    : 'hover:bg-slate-100 text-slate-700'
                }`}
                aria-label="Slide Menu"
                title="Slide Menu [M]"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <div className="text-xs font-bold truncate">
                  {chapter.unitNumber}
                </div>
                <div className="text-[11px] text-slate-500 font-mono">
                  Slide {currentSlideIndex + 1} / {totalSlides}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`min-h-[42px] min-w-[42px] flex items-center justify-center rounded-lg transition-colors ${
                  isDarkMode ? 'hover:bg-slate-800 text-amber-300' : 'hover:bg-slate-100 text-slate-700'
                }`}
                aria-label="Toggle Light / Dark Theme"
              >
                {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                onClick={() => {
                  setShowMobileActions(false);
                  setShowOverview(!showOverview);
                }}
                className={`min-h-[42px] min-w-[42px] flex items-center justify-center rounded-lg transition-colors ${
                  showOverview
                    ? 'bg-blue-600 text-white'
                    : isDarkMode
                    ? 'hover:bg-slate-800 text-slate-300'
                    : 'hover:bg-slate-100 text-slate-700'
                }`}
                aria-label="Slide Overview"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>

              <button
                onClick={() => setShowNotes(!showNotes)}
                className={`min-h-[42px] min-w-[42px] flex items-center justify-center rounded-lg transition-colors ${
                  showNotes
                    ? 'bg-amber-600 text-white'
                    : isDarkMode
                    ? 'hover:bg-slate-800 text-slate-300'
                    : 'hover:bg-slate-100 text-slate-700'
                }`}
                aria-label="Toggle Speaker Notes"
              >
                <BookOpen className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  setShowMobileActions(false);
                  toggleFullscreen();
                }}
                className={`min-h-[42px] min-w-[42px] flex items-center justify-center rounded-lg transition-colors ${
                  isDarkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-700'
                }`}
                aria-label="Fullscreen"
              >
                <Maximize2 className="w-4 h-4" />
              </button>

              <button
                onClick={() => setShowMobileActions((prev) => !prev)}
                className={`min-h-[42px] min-w-[42px] flex items-center justify-center rounded-lg transition-colors ${
                  showMobileActions
                    ? 'bg-indigo-600 text-white'
                    : isDarkMode
                    ? 'hover:bg-slate-800 text-slate-300'
                    : 'hover:bg-slate-100 text-slate-700'
                }`}
                aria-label="More Deck Tools"
              >
                {showMobileActions ? <X className="w-4 h-4" /> : <MoreVertical className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {showMobileActions && (
            <div className={`px-3 pb-3 pt-2 border-t space-y-2.5 ${
              isDarkMode ? 'border-slate-800 bg-slate-900' : 'border-slate-200 bg-slate-50/90'
            }`}>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                {chapterList.map((ch) => {
                  const isSelected = ch.id === chapter.id;
                  return (
                    <button
                      key={ch.id}
                      onClick={() => {
                        handleSelectChapter(ch.id);
                        setShowMobileActions(false);
                      }}
                      className={`px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 min-h-[38px] transition-all ${
                        isSelected
                          ? 'bg-blue-600 text-white shadow-xs'
                          : isDarkMode
                          ? 'bg-slate-800 text-slate-300'
                          : 'bg-white border border-slate-200 text-slate-700'
                      }`}
                    >
                      {ch.unitNumber}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    setPresenterMode(!presenterMode);
                    setShowMobileActions(false);
                  }}
                  className={`min-h-[42px] px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 border ${
                    presenterMode
                      ? 'bg-indigo-600 border-indigo-600 text-white'
                      : isDarkMode
                      ? 'bg-slate-800 border-slate-700 text-slate-200'
                      : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>{presenterMode ? 'Audience View' : 'Presenter View'}</span>
                </button>

                {onOpenPdfModal && (
                  <button
                    onClick={() => {
                      setShowMobileActions(false);
                      onOpenPdfModal();
                    }}
                    className={`min-h-[42px] px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 border ${
                      isDarkMode
                        ? 'bg-rose-950/60 border-rose-800 text-rose-300'
                        : 'bg-rose-50 border-rose-200 text-rose-700'
                    }`}
                  >
                    <FileDown className="w-3.5 h-3.5 text-rose-500" />
                    <span>PDF Handout</span>
                  </button>
                )}

                <button
                  onClick={() => {
                    setShowMobileActions(false);
                    handleDownloadPptx();
                  }}
                  disabled={isPptxExporting}
                  className={`min-h-[42px] px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 border ${
                    isDarkMode
                      ? 'bg-amber-950/60 border-amber-800 text-amber-300'
                      : 'bg-amber-50 border-amber-200 text-amber-800'
                  }`}
                >
                  <Presentation className="w-3.5 h-3.5 text-amber-500" />
                  <span>{isPptxExporting ? 'Generating...' : 'PPT (.pptx)'}</span>
                </button>

                {chapter.id === 'unit1' && (
                  <a
                    href={resolvePublicAssetUrl('chapter1_presentation.html')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`min-h-[42px] px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 border ${
                      isDarkMode
                        ? 'bg-cyan-950/60 border-cyan-800 text-cyan-300'
                        : 'bg-cyan-50 border-cyan-200 text-cyan-800'
                    }`}
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-cyan-500" />
                    <span>HTML Deck</span>
                  </a>
                )}

                {chapter.id === 'unit3' && (
                  <a
                    href={resolvePublicAssetUrl('strain_gauges_presentation.html')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`min-h-[42px] px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 border ${
                      isDarkMode
                        ? 'bg-teal-950/60 border-teal-800 text-teal-300'
                        : 'bg-teal-50 border-teal-200 text-teal-800'
                    }`}
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-teal-500" />
                    <span>HTML Deck</span>
                  </a>
                )}

                {onOpenUploadStudio && (
                  <button
                    onClick={() => {
                      setShowMobileActions(false);
                      onOpenUploadStudio();
                    }}
                    className={`min-h-[42px] px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 border ${
                      isDarkMode
                        ? 'bg-slate-800 border-slate-700 text-indigo-300'
                        : 'bg-white border-slate-200 text-indigo-600'
                    }`}
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload JSON</span>
                  </button>
                )}

                <button
                  onClick={() => {
                    setShowNotesExplainer(!showNotesExplainer);
                    setShowMobileActions(false);
                  }}
                  className={`min-h-[42px] px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 border ${
                    isDarkMode
                      ? 'bg-emerald-950/40 border-emerald-800 text-emerald-300'
                      : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  }`}
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Notes Info</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Top Reveal.js Header Controls Strip (Desktop/Laptop >=768px untouched) */}
      {!isFullscreen && (
        <div className={`hidden md:flex items-center justify-between px-4 py-2 border-b select-none transition-colors ${
          isDarkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/95 border-slate-200'
        }`}>
          <div className="flex items-center gap-3">
          {/* Hamburger Menu Toggle (identical to Reveal Menu in chalisesaroj.github.io/slide) */}
          <button
            onClick={() => setShowMenu(!showMenu)}
            className={`p-1.5 rounded transition-colors ${
              showMenu
                ? 'bg-blue-600 text-white'
                : isDarkMode
                ? 'hover:bg-slate-800 text-slate-300'
                : 'hover:bg-slate-100 text-slate-700'
            }`}
            title="Slide Menu [M]"
          >
            <Menu className="w-4 h-4" />
          </button>

          <span className="font-semibold text-xs tracking-tight">
            Quarto Reveal.js · {chapter.instructor}
          </span>
          <span className="text-slate-400">/</span>
          <span className="text-xs text-slate-500 font-mono">
            slide {currentSlideIndex + 1} of {totalSlides}
          </span>
        </div>

        {/* Center: Dynamic Chapter Switcher Buttons */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700/60 shadow-xs max-w-full overflow-x-auto">
          {chapterList.map((ch) => {
            const isSelected = ch.id === chapter.id;
            return (
              <button
                key={ch.id}
                onClick={() => handleSelectChapter(ch.id)}
                className={`px-2.5 py-1 rounded text-xs font-semibold whitespace-nowrap transition-all ${
                  isSelected
                    ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                {ch.unitNumber}
              </button>
            );
          })}
          {onOpenUploadStudio && (
            <button
              onClick={onOpenUploadStudio}
              className="px-2 py-1 rounded text-xs font-bold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/50 flex items-center gap-1 transition-colors whitespace-nowrap"
              title="Upload new chapter JSON"
            >
              <Upload className="w-3 h-3" />
              Upload JSON
            </button>
          )}
        </div>

        {/* Section title tag */}
        <div className="hidden lg:flex items-center gap-2 text-xs font-medium text-slate-500">
          <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-mono text-[11px]">
            {currentSlide.sectionTag}
          </span>
        </div>

        {/* Right utility buttons */}
        <div className="flex items-center gap-1.5">
          {/* Speaker notes privacy explainer badge */}
          <button
            onClick={() => setShowNotesExplainer(!showNotesExplainer)}
            className="flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 transition-colors"
            title="Click to learn how Speaker Notes work"
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Notes: Presenter-Only</span>
          </button>

          {/* Presenter Mode Toggle */}
          <button
            onClick={() => setPresenterMode(!presenterMode)}
            className={`px-2.5 py-1 rounded text-xs font-medium transition-colors flex items-center gap-1 ${
              presenterMode
                ? 'bg-indigo-600 text-white'
                : isDarkMode
                ? 'hover:bg-slate-800 text-slate-300'
                : 'hover:bg-slate-100 text-slate-700'
            }`}
            title="Toggle Presenter Console Mode [Hotkey: P]"
          >
            <Eye className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{presenterMode ? 'Audience View' : 'Presenter View'}</span>
          </button>

          {/* Theme switcher */}
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`p-1.5 rounded transition-colors ${
              isDarkMode ? 'hover:bg-slate-800 text-amber-300' : 'hover:bg-slate-100 text-slate-700'
            }`}
            title="Toggle Light / Dark Presentation Theme"
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Overview button */}
          <button
            onClick={() => setShowOverview(!showOverview)}
            className={`px-2.5 py-1 rounded text-xs font-medium transition-colors ${
              showOverview
                ? 'bg-blue-600 text-white'
                : isDarkMode
                ? 'hover:bg-slate-800 text-slate-300'
                : 'hover:bg-slate-100 text-slate-700'
            }`}
            title="Slide Overview [Hotkey: O]"
          >
            Overview
          </button>

          {/* Speaker notes drawer button */}
          <button
            onClick={() => setShowNotes(!showNotes)}
            className={`px-2.5 py-1 rounded text-xs font-medium transition-colors flex items-center gap-1 ${
              showNotes
                ? 'bg-amber-600 text-white'
                : isDarkMode
                ? 'hover:bg-slate-800 text-slate-300'
                : 'hover:bg-slate-100 text-slate-700'
            }`}
            title="Toggle Notes Drawer [Hotkey: S]"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Notes</span>
          </button>

          {/* PDF Download button */}
          {onOpenPdfModal && (
            <button
              onClick={onOpenPdfModal}
              className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                isDarkMode
                  ? 'bg-rose-950/60 hover:bg-rose-900/80 border border-rose-800 text-rose-300'
                  : 'bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700'
              }`}
              title="Download Chapter as PDF (Slides or Handout)"
            >
              <FileDown className="w-3.5 h-3.5 text-rose-500" />
              <span>PDF</span>
            </button>
          )}

          {/* PowerPoint (.pptx) Download button */}
          <button
            onClick={handleDownloadPptx}
            disabled={isPptxExporting}
            className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors flex items-center gap-1.5 ${
              isDarkMode
                ? 'bg-amber-950/60 hover:bg-amber-900/80 border border-amber-800 text-amber-300'
                : 'bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800'
            }`}
            title="Download Chapter as genuine Microsoft PowerPoint presentation (.pptx)"
          >
            <Presentation className="w-3.5 h-3.5 text-amber-500" />
            <span>{isPptxExporting ? 'Generating PPT...' : 'PPT (.pptx)'}</span>
          </button>

          {/* Standalone HTML Presentation for Unit 1 */}
          {chapter.id === 'unit1' && (
            <a
              href={resolvePublicAssetUrl('chapter1_presentation.html')}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                isDarkMode
                  ? 'bg-cyan-950/60 hover:bg-cyan-900/80 border border-cyan-800 text-cyan-300'
                  : 'bg-cyan-50 hover:bg-cyan-100 border border-cyan-200 text-cyan-800'
              }`}
              title="Open Standalone Interactive HTML Presentation (Unit I Master Deck)"
            >
              <ExternalLink className="w-3.5 h-3.5 text-cyan-500" />
              <span>HTML Deck</span>
            </a>
          )}

          {/* Standalone HTML Presentation for Unit 3 */}
          {chapter.id === 'unit3' && (
            <a
              href={resolvePublicAssetUrl('strain_gauges_presentation.html')}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors flex items-center gap-1.5 ${
                isDarkMode
                  ? 'bg-teal-950/60 hover:bg-teal-900/80 border border-teal-800 text-teal-300'
                  : 'bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-800'
              }`}
              title="Open Standalone Interactive HTML Presentation (Pokhara University Master Deck)"
            >
              <ExternalLink className="w-3.5 h-3.5 text-teal-500" />
              <span>HTML Deck</span>
            </a>
          )}

          {/* Fullscreen button */}
          <button
            onClick={toggleFullscreen}
            className={`p-1.5 rounded transition-colors ${
              isDarkMode ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-700'
            }`}
            title="Fullscreen [Hotkey: F]"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>
      )}

      {/* Floating HUD in Fullscreen (Always reachable on mobile touch; auto-hiding on mouse move on desktop) */}
      {isFullscreen && (
        <div
          className={`absolute top-3 right-3 md:top-4 md:right-4 z-40 flex items-center gap-2 p-1.5 px-2.5 md:px-3 rounded-full bg-slate-900/85 dark:bg-black/85 backdrop-blur-md border border-slate-700/60 text-white text-xs shadow-2xl transition-all duration-300 ${
            showFloatingControls
              ? 'opacity-100 translate-y-0'
              : 'opacity-100 translate-y-0 md:opacity-0 md:-translate-y-2 md:pointer-events-none'
          }`}
        >
          <span className="font-mono text-slate-300 font-semibold px-1 text-[11px]">
            {currentSlideIndex + 1} / {totalSlides}
          </span>
          <div className="w-px h-3.5 bg-slate-700" />
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="min-h-[36px] min-w-[36px] md:min-h-0 md:min-w-0 flex items-center justify-center p-1 rounded-full hover:bg-slate-800 text-slate-300 hover:text-white transition-colors"
            title="Toggle presentation theme"
          >
            {isDarkMode ? <Sun className="w-3.5 h-3.5 text-amber-300" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
          <div className="w-px h-3.5 bg-slate-700" />
          <button
            onClick={toggleFullscreen}
            className="flex items-center gap-1 min-h-[36px] md:min-h-0 px-2.5 py-1 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white transition-colors font-semibold text-[11px] shadow-sm"
            title="Exit Fullscreen [Esc or F]"
          >
            <Minimize2 className="w-3.5 h-3.5" />
            <span>Exit <span className="hidden sm:inline">Fullscreen</span></span>
          </button>
        </div>
      )}

      {/* Floating onboarding hint when entering fullscreen */}
      {isFullscreen && showFullscreenHint && (
        <div className="absolute bottom-16 md:bottom-6 left-1/2 -translate-x-1/2 z-30 pointer-events-none bg-slate-950/85 backdrop-blur-md text-white text-xs px-4 py-2 rounded-full border border-slate-700/60 shadow-xl flex items-center gap-2 whitespace-nowrap">
          <span className="md:hidden">Swipe left / right or tap arrows to navigate</span>
          <span className="hidden md:inline">Navigate with <kbd className="px-1.5 py-0.5 rounded bg-slate-800 font-mono text-[10px]">Space</kbd> or <kbd className="px-1.5 py-0.5 rounded bg-slate-800 font-mono text-[10px]">←</kbd> <kbd className="px-1.5 py-0.5 rounded bg-slate-800 font-mono text-[10px]">→</kbd></span>
          <span className="hidden md:inline text-slate-400">•</span>
          <span className="hidden md:inline"><kbd className="px-1.5 py-0.5 rounded bg-slate-800 font-mono text-[10px]">Esc</kbd> to exit</span>
        </div>
      )}

      {/* Speaker Notes Explainer Banner (Answers the user's question directly!) */}
      {showNotesExplainer && (
        <div className="p-3 px-5 bg-emerald-50 dark:bg-emerald-950/60 border-b border-emerald-200 dark:border-emerald-800 text-xs text-emerald-950 dark:text-emerald-200 flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <Info className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 shrink-0" />
            <div className="space-y-1">
              <strong className="font-semibold block text-emerald-900 dark:text-emerald-300">
                How Speaker Notes Work in Quarto Reveal.js:
              </strong>
              <p className="leading-relaxed">
                <strong>Speaker notes display ONLY to you as the presenter.</strong> The audience seeing your projected slides or shared screen will <strong>never</strong> see them.
              </p>
              <p className="text-emerald-800 dark:text-emerald-300/90 leading-relaxed">
                When you press <kbd className="px-1 py-0.5 rounded bg-emerald-200 dark:bg-emerald-900 font-mono font-bold">S</kbd> in a real classroom projection setup, Reveal.js opens a separate private window on your laptop screen showing the notes, elapsed timer, and upcoming slide preview, while the projector shows only the pristine slide.
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowNotesExplainer(false)}
            className="text-emerald-700 dark:text-emerald-400 hover:text-emerald-900 p-1"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Slide Menu Drawer (Left Sliding Panel matching Reveal Menu plugin) */}
      {showMenu && (
        <div
          className={`absolute left-0 top-0 md:top-10 bottom-0 w-[86vw] max-w-80 md:w-80 z-40 border-r shadow-2xl flex flex-col p-4 overflow-hidden backdrop-blur-md transition-all ${
            isDarkMode ? 'bg-slate-900/98 border-slate-800 text-slate-200' : 'bg-white/98 border-slate-200 text-slate-800'
          }`}
        >
          <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 mb-2">
            <span className="font-bold text-xs uppercase tracking-wider text-blue-600 dark:text-blue-400 truncate">
              {chapter.unitNumber}: {chapter.shortTitle}
            </span>
            <button onClick={() => setShowMenu(false)} className="min-h-[36px] min-w-[36px] flex items-center justify-center p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800">
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chapter Quick Switcher in Drawer */}
          <div className="flex flex-wrap gap-1 p-1 mb-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-center text-xs font-semibold">
            {chapterList.map((ch) => (
              <button
                key={ch.id}
                onClick={() => handleSelectChapter(ch.id)}
                className={`py-1.5 px-2.5 rounded transition-colors flex-1 min-w-[70px] ${
                  activeChapterId === ch.id
                    ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                {ch.unitNumber}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto space-y-1 pr-1 scrollbar-thin text-xs">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => {
                  setCurrentSlideIndex(idx);
                  setShowMenu(false);
                }}
                className={`w-full text-left py-2.5 px-2.5 md:p-2 rounded transition-colors flex items-start gap-2 ${
                  idx === currentSlideIndex
                    ? 'bg-blue-600 text-white font-semibold'
                    : isDarkMode
                    ? 'hover:bg-slate-800 text-slate-300'
                    : 'hover:bg-slate-100 text-slate-700'
                }`}
              >
                <span className="font-mono text-[11px] opacity-70 shrink-0 w-6">
                  {idx + 1}.
                </span>
                <span className="truncate flex-1">{s.title}</span>
                {s.youtubeVideo && (
                  <PlayCircle className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${idx === currentSlideIndex ? 'text-white' : 'text-rose-500'}`} />
                )}
              </button>
            ))}
          </div>

          <div className="hidden md:block pt-3 border-t border-slate-200 dark:border-slate-800 text-[11px] text-slate-500 space-y-1">
            <div className="flex justify-between"><span>Next / Prev</span><span className="font-mono font-bold">Space / ← / →</span></div>
            <div className="flex justify-between"><span>Fullscreen</span><span className="font-mono font-bold">F</span></div>
            <div className="flex justify-between"><span>Presenter Notes</span><span className="font-mono font-bold">S</span></div>
            <div className="flex justify-between"><span>Presenter View</span><span className="font-mono font-bold">P</span></div>
            <div className="flex justify-between"><span>Overview</span><span className="font-mono font-bold">O / Esc</span></div>
          </div>

          {onOpenPdfModal && (
            <button
              onClick={() => {
                setShowMenu(false);
                onOpenPdfModal();
              }}
              className="mt-3 w-full min-h-[42px] md:min-h-0 flex items-center justify-center gap-2 p-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs shadow-sm transition-colors"
            >
              <FileDown className="w-4 h-4" />
              <span>Download Chapter PDF</span>
            </button>
          )}
        </div>
      )}

      {/* Slide Overview Grid (when overview is active) */}
      {showOverview && (
        <div className={`absolute inset-0 top-0 md:top-10 z-30 p-3 sm:p-4 md:p-6 overflow-y-auto backdrop-blur-md ${
          isDarkMode ? 'bg-slate-950/95' : 'bg-slate-100/95'
        }`}>
          <div className="flex md:hidden items-center justify-between pb-2.5 mb-3 border-b border-slate-300/60 dark:border-slate-800">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
              All Slides ({totalSlides})
            </span>
            <button
              onClick={() => setShowOverview(false)}
              className="min-h-[38px] px-3 py-1 rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" />
              <span>Close</span>
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => {
                  setCurrentSlideIndex(idx);
                  setShowOverview(false);
                }}
                className={`min-h-[84px] sm:min-h-0 sm:aspect-[16/9] p-3 rounded-lg border text-left flex flex-col justify-between transition-all ${
                  idx === currentSlideIndex
                    ? 'border-blue-600 ring-2 ring-blue-600 bg-blue-50 dark:bg-blue-950/40'
                    : isDarkMode
                    ? 'border-slate-800 bg-slate-900 hover:border-slate-700'
                    : 'border-slate-200 bg-white hover:border-slate-300 shadow-sm'
                }`}
              >
                <div className="flex justify-between text-[11px] text-slate-400 font-mono w-full">
                  <span>#{idx + 1}</span>
                  <span className="truncate max-w-[120px] sm:max-w-[80px]">{s.sectionTag}</span>
                </div>
                <p className="text-xs font-semibold line-clamp-2 leading-tight">
                  {s.title}
                </p>
                <div className="text-[10px] text-slate-500 flex items-center justify-between gap-1">
                  <span>
                    {s.type === 'figure'
                      ? '🖼 Figure'
                      : s.type === 'simulation'
                      ? '⚡ Simulation'
                      : s.type === 'section-divider'
                      ? '📌 Section'
                      : '📄 Slide'}
                  </span>
                  {s.youtubeVideo && (
                    <span className="text-rose-600 dark:text-rose-400 font-semibold">▶ Video</span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 
        MAIN PRESENTATION STAGE:
        If Presenter Mode is ON:
        Shows side-by-side: Left = Current Slide (as seen by audience), Right = Presenter Console with Private Notes and Next Slide Preview!
      */}
      <div 
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className={`relative flex-1 flex flex-col items-center justify-center transition-colors ${
          isFullscreen ? 'p-0 w-full h-full' : 'p-1.5 sm:p-4 md:p-6'
        } ${
          isDarkMode ? 'bg-slate-950' : 'bg-slate-200/80'
        }`}
      >
        {presenterMode ? (
          /* ================= PRESENTER VIEW (PRESENTER SCREEN) ================= */
          <div className="w-full max-w-[96vw] grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 my-auto">
            {/* Left: What the Audience Sees */}
            <div className="lg:col-span-8 flex flex-col gap-2">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold flex items-center gap-1.5 text-blue-600 dark:text-blue-400">
                  <Users className="w-3.5 h-3.5" /> Audience Screen (Projector)
                </span>
                <span>Slide {currentSlideIndex + 1} of {totalSlides}</span>
              </div>
              <div className={`w-full min-h-[260px] md:min-h-0 md:aspect-[16/9] rounded-xl border shadow-xl flex flex-col justify-between overflow-hidden ${
                isStrict18To22 ? 'unit4-projector-strict ' : ''
              }${
                isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-300 text-slate-900'
              }`}>
                {/* Render Slide */}
                <div className={`flex-1 ${currentSlide.type === 'figure' ? 'p-2 md:p-3' : 'p-4 sm:p-6'} flex flex-col justify-center overflow-y-auto`}>
                  {currentSlide.type === 'figure' && currentFigure ? (
                    <div className="h-full flex flex-col items-center justify-center w-full">
                      <div
                        role="img"
                        aria-label={currentFigure.title || currentSlide.figureCaption || currentSlide.title}
                        className="w-full h-full aspect-[16/9] md:aspect-auto flex items-center justify-center [&>svg]:w-full [&>svg]:h-full [&>svg]:object-contain cursor-zoom-in"
                        onClick={() => setIsSvgZoomed(true)}
                        dangerouslySetInnerHTML={{ __html: currentFigure.svgContent }}
                      />
                    </div>
                  ) : currentSlide.type === 'title' ? (
                    <div className="text-center my-auto space-y-3 md:space-y-4">
                      <h1 className={`${isStrict18To22 ? 'text-[22px]' : 'text-2xl sm:text-3xl md:text-4xl'} font-bold`}>{currentSlide.title}</h1>
                      <p className={`${isStrict18To22 ? 'text-[19px]' : 'text-sm sm:text-base md:text-lg'} text-slate-600 dark:text-slate-300`}>{currentSlide.subtitle}</p>
                      <div className={`${isStrict18To22 ? 'text-[18px]' : 'text-sm'} text-blue-600 font-semibold`}>Er. Saroj Chalise</div>
                    </div>
                  ) : currentSlide.type === 'simulation' && currentSlide.interactiveLabRef?.startsWith('u4_') ? (
                    <div className="space-y-2 my-auto w-full">
                      <h2 className="text-[22px] font-bold border-b pb-1.5 border-slate-200 dark:border-slate-800">
                        {currentSlide.title}
                      </h2>
                      <Unit4InteractiveSims
                        key={currentSlide.interactiveLabRef}
                        simType={currentSlide.interactiveLabRef.replace('u4_', '') as Unit4SimType}
                      />
                    </div>
                  ) : (
                    <div className="space-y-3 md:space-y-4 my-auto">
                      <h2 className={`${isStrict18To22 ? 'text-[22px]' : 'text-xl sm:text-2xl md:text-3xl'} font-bold border-b pb-2 border-slate-200 dark:border-slate-800`}>
                        {currentSlide.title}
                      </h2>
                      <div className={`space-y-2.5 md:space-y-3 ${isStrict18To22 ? 'text-[19px]' : 'text-sm sm:text-base md:text-lg'} leading-relaxed text-slate-700 dark:text-slate-300`}>
                        {currentSlide.bullets?.map((b, i) => (
                          <div key={i} className="leading-relaxed">
                            <FormattedMathText text={b} />
                          </div>
                        ))}
                      </div>
                      {currentSlide.equation && (
                        <div className="py-2 text-center overflow-x-auto max-w-full">
                          <MathRenderer math={currentSlide.equation} display />
                        </div>
                      )}
                      {currentSlide.imageUrl && (
                        <div className="pt-1 flex justify-center">
                          <img
                            src={resolvePublicAssetUrl(currentSlide.imageUrl)}
                            alt={currentSlide.imageCaption || 'Slide visual'}
                            referrerPolicy="no-referrer"
                            className="max-h-28 w-auto object-cover rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm"
                          />
                        </div>
                      )}
                      {currentSlide.youtubeVideo && (
                        <div className="pt-2">
                          <SlideYoutubeCard video={currentSlide.youtubeVideo} compact />
                        </div>
                      )}
                    </div>
                  )}
                </div>
                {/* Slide Footer */}
                <div className={`px-4 py-2 border-t ${isStrict18To22 ? 'text-[18px]' : 'text-xs'} text-slate-500 flex justify-between`}>
                  <span>{chapter.unitNumber || 'Unit I'} · Er. Saroj Chalise</span>
                  <span>{currentSlideIndex + 1} / {totalSlides}</span>
                </div>
              </div>
            </div>

            {/* Right: Instructor's Private Presenter Console */}
            <div className="lg:col-span-4 flex flex-col gap-4">
              {/* Private Notes Panel */}
              <div className="p-4 sm:p-5 rounded-xl border bg-amber-50 dark:bg-amber-950/30 border-amber-300 dark:border-amber-800/60 shadow-lg flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 pb-2 border-b border-amber-200 dark:border-amber-800 text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-3">
                    <UserCheck className="w-4 h-4 text-emerald-600" />
                    <span>Your Private Speaker Notes (Visible ONLY to you)</span>
                  </div>
                  <div className="text-sm text-slate-800 dark:text-slate-100 leading-relaxed space-y-2">
                    <FormattedMathText text={currentSlide.speakerNotes} />
                  </div>
                </div>

                {currentSlide.takeaway && (
                  <div className="mt-4 p-3 bg-white dark:bg-slate-900 rounded-lg border border-amber-200 dark:border-amber-800/40 text-xs">
                    <strong className="text-amber-700 dark:text-amber-400 block mb-0.5">Core Pedagogical Takeaway:</strong>
                    <FormattedMathText text={currentSlide.takeaway} />
                  </div>
                )}
              </div>

              {/* Next Slide Preview */}
              {nextSlide && (
                <div className="p-4 rounded-xl border bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-800 text-xs space-y-1">
                  <span className="font-semibold text-slate-400 uppercase tracking-wider text-[10px] block">
                    Upcoming Slide #{currentSlideIndex + 2}
                  </span>
                  <div className="font-bold text-slate-800 dark:text-slate-100 text-sm truncate">
                    {nextSlide.title}
                  </div>
                  <div className="text-slate-500 line-clamp-2">
                    {nextSlide.bullets?.[0] || nextSlide.subtitle || nextSlide.sectionTag}
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          /* ================= STANDARD FULL 16:9 SLIDE CANVAS (Fluid height on mobile, crisp 16:9 on md+) ================= */
          <div className={`w-full ${
            isFullscreen
              ? 'h-full max-w-none rounded-none border-0 shadow-none'
              : 'max-w-7xl min-h-[60vh] md:min-h-0 md:aspect-[16/9] rounded-xl border shadow-2xl'
          } relative flex flex-col justify-between overflow-hidden transition-colors ${
            isStrict18To22 ? 'unit4-projector-strict ' : ''
          }${
            isDarkMode
              ? 'bg-slate-900 border-slate-800 text-slate-100'
              : 'bg-white border-slate-300 text-slate-900'
          }`}>
            {/* Fullscreen Edge Navigation Zones (Desktop hover chevrons + Mobile touch pills) */}
            {isFullscreen && (
              <>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentSlideIndex((p) => Math.max(p - 1, 0));
                  }}
                  disabled={currentSlideIndex === 0}
                  className="hidden md:flex absolute left-0 top-0 bottom-0 w-16 md:w-24 z-20 items-center justify-start pl-3 opacity-0 hover:opacity-100 transition-opacity disabled:opacity-0 disabled:pointer-events-none group cursor-pointer select-none"
                  title="Previous slide [Left Arrow]"
                  aria-label="Previous slide"
                >
                  <div className="p-3 rounded-full bg-slate-900/75 text-white backdrop-blur-md shadow-xl group-hover:scale-110 transition-transform">
                    <ChevronLeft className="w-6 h-6" />
                  </div>
                </button>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setCurrentSlideIndex((p) => Math.min(p + 1, totalSlides - 1));
                  }}
                  disabled={currentSlideIndex === totalSlides - 1}
                  className="hidden md:flex absolute right-0 top-0 bottom-0 w-16 md:w-24 z-20 items-center justify-end pr-3 opacity-0 hover:opacity-100 transition-opacity disabled:opacity-0 disabled:pointer-events-none group cursor-pointer select-none"
                  title="Next slide [Right Arrow or Space]"
                  aria-label="Next slide"
                >
                  <div className="p-3 rounded-full bg-slate-900/75 text-white backdrop-blur-md shadow-xl group-hover:scale-110 transition-transform">
                    <ChevronRight className="w-6 h-6" />
                  </div>
                </button>

                {/* Mobile Touch Fullscreen Prev / Next Bar */}
                <div className="md:hidden fixed bottom-4 left-3 right-3 z-40 flex items-center justify-between pointer-events-none">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentSlideIndex((p) => Math.max(p - 1, 0));
                    }}
                    disabled={currentSlideIndex === 0}
                    className={`pointer-events-auto min-h-[44px] min-w-[44px] px-3 rounded-full bg-slate-900/80 text-white backdrop-blur-md shadow-lg border border-white/15 flex items-center gap-1 ${isStrict18To22 ? 'text-[18px]' : 'text-xs'} font-semibold disabled:opacity-30`}
                    aria-label="Previous slide"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Prev</span>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentSlideIndex((p) => Math.min(p + 1, totalSlides - 1));
                    }}
                    disabled={currentSlideIndex === totalSlides - 1}
                    className={`pointer-events-auto min-h-[44px] min-w-[44px] px-3 rounded-full bg-blue-600/90 text-white backdrop-blur-md shadow-lg border border-white/15 flex items-center gap-1 ${isStrict18To22 ? 'text-[18px]' : 'text-xs'} font-semibold disabled:opacity-30`}
                    aria-label="Next slide"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </>
            )}

            {/* SLIDE CONTENT AREA (Responsive mobile sizing, laptop md:22px+ untouched) */}
            <div className={`flex-1 ${
              isCssLandscapeRotated
                ? 'p-3 sm:p-4 pb-14'
                : currentSlide.type === 'figure'
                ? isFullscreen ? 'p-2.5 sm:p-4 md:p-6 pb-16 md:pb-6' : 'p-3 sm:p-4 md:p-5'
                : isStrict18To22
                ? isFullscreen ? 'p-4 sm:p-6 md:p-8 pb-20 md:pb-8' : 'p-4 sm:p-5 md:p-7'
                : isFullscreen ? 'p-4 sm:p-8 md:p-14 lg:p-16 pb-20 md:pb-16' : 'p-4 sm:p-6 md:p-11'
            } flex flex-col justify-center overflow-y-auto overflow-x-hidden`}>
              {/* 1. Title Slide */}
              {currentSlide.type === 'title' && (
                currentSlide.imageUrl ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-8 items-center max-w-6xl mx-auto my-auto w-full">
                    <div className="lg:col-span-7 space-y-4 md:space-y-5 text-left">
                      {currentSlide.sectionTag && (
                        <span className={`${isStrict18To22 ? 'text-[18px]' : 'text-xs md:text-sm'} font-mono font-bold tracking-widest text-blue-600 dark:text-cyan-400 uppercase`}>
                          {currentSlide.sectionTag}
                        </span>
                      )}
                      <h1 className={`${isStrict18To22 ? 'text-[22px]' : 'text-2xl sm:text-4xl md:text-6xl'} font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight`}>
                        {currentSlide.title}
                      </h1>
                      <p className={`${isStrict18To22 ? 'text-[20px]' : 'text-base sm:text-xl md:text-2xl'} text-amber-600 dark:text-amber-400 font-semibold leading-relaxed`}>
                        <FormattedMathText text={currentSlide.subtitle || ''} />
                      </p>

                      {currentSlide.bullets && currentSlide.bullets.length > 0 && (
                        <div className="space-y-2 md:space-y-2.5 pt-2 border-t border-slate-200/60 dark:border-slate-800">
                          {currentSlide.bullets.map((b, i) => (
                            <div key={i} className={`${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-base md:text-lg'} text-slate-700 dark:text-slate-300 leading-snug`}>
                              <FormattedMathText text={b} />
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="pt-2">
                        <div className={`${isStrict18To22 ? 'text-[19px]' : 'text-base sm:text-lg md:text-xl'} font-bold text-blue-600 dark:text-blue-400`}>
                          Er. Saroj Chalise
                        </div>
                        <div className={`${isStrict18To22 ? 'text-[18px]' : 'text-xs md:text-sm'} text-slate-500 dark:text-slate-400`}>
                          IOE Pulchowk · Department of Mechanical &amp; Hydropower Engineering
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-5 flex justify-center">
                      <SlideImageCard
                        imageUrl={currentSlide.imageUrl}
                        imageCaption={currentSlide.imageCaption}
                        maxHeight="max-h-[36vh] sm:max-h-[45vh] lg:max-h-[55vh]"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="text-center max-w-5xl mx-auto my-auto space-y-5 md:space-y-8">
                    <h1 className={`${isStrict18To22 ? 'text-[22px]' : 'text-2xl sm:text-4xl md:text-6xl'} font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight`}>
                      {currentSlide.title}
                    </h1>
                    <p className={`${isStrict18To22 ? 'text-[20px]' : 'text-lg sm:text-2xl md:text-[28px]'} text-slate-600 dark:text-slate-300 font-normal leading-relaxed max-w-4xl mx-auto`}>
                      <FormattedMathText text={currentSlide.subtitle || ''} />
                    </p>
                    <div className="pt-2 md:pt-4 space-y-1.5 md:space-y-2">
                      <div className={`${isStrict18To22 ? 'text-[20px]' : 'text-xl sm:text-[24px] md:text-[28px]'} font-bold text-blue-600 dark:text-blue-400`}>
                        Er. Saroj Chalise
                      </div>
                      <div className={`${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-base md:text-[20px]'} text-slate-500 dark:text-slate-400`}>
                        2026-10-21 · Department of Electrical &amp; Instrumentation Engineering
                      </div>
                    </div>
                  </div>
                )
              )}

              {/* 2. Lecture Roadmap */}
              {currentSlide.type === 'roadmap' && currentSlide.columns && (
                <div className="space-y-4 md:space-y-6 max-w-6xl mx-auto my-auto w-full">
                  <h2 className={`${isStrict18To22 ? 'text-[22px]' : 'text-xl sm:text-3xl md:text-5xl'} font-extrabold text-slate-900 dark:text-white border-b pb-3 md:pb-4 border-slate-200/50 dark:border-slate-800/40 tracking-tight`}>
                    {currentSlide.title}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-10">
                    {/* Left Column */}
                    <div className="space-y-3 md:space-y-4">
                      {currentSlide.columns.left.map((item, i) => (
                        <div key={i} className={`flex items-start gap-2.5 md:gap-3.5 ${isStrict18To22 ? 'text-[19px]' : 'text-base sm:text-lg md:text-[25px]'} text-slate-700 dark:text-slate-200 leading-relaxed`}>
                          <span className="text-blue-600 dark:text-blue-400 font-bold shrink-0 mt-0.5">•</span>
                          <FormattedMathText text={item} />
                        </div>
                      ))}
                    </div>
                    {/* Right Column */}
                    <div className="space-y-3 md:space-y-4">
                      {currentSlide.columns.right.map((item, i) => (
                        <div key={i} className={`flex items-start gap-2.5 md:gap-3.5 ${isStrict18To22 ? 'text-[19px]' : 'text-base sm:text-lg md:text-[25px]'} text-slate-700 dark:text-slate-200 leading-relaxed`}>
                          <span className="text-blue-600 dark:text-blue-400 font-bold shrink-0 mt-0.5">•</span>
                          <FormattedMathText text={item} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* 3. Section Title Slide (Level 1 heading center) */}
              {currentSlide.type === 'section-divider' && (
                <div className="text-center my-auto space-y-4 md:space-y-6 max-w-5xl mx-auto">
                  <span className={`${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-lg md:text-[22px]'} uppercase tracking-widest text-blue-600 dark:text-blue-400 font-bold block`}>
                    {chapter.unitNumber} Section Divider
                  </span>
                  <h1 className={`${isStrict18To22 ? 'text-[22px]' : 'text-3xl sm:text-5xl md:text-7xl'} font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight`}>
                    {currentSlide.title}
                  </h1>
                  <p className={`${isStrict18To22 ? 'text-[19px]' : 'text-base sm:text-xl md:text-[28px]'} text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed`}>
                    <FormattedMathText text={currentSlide.takeaway || ''} />
                  </p>
                </div>
              )}

              {/* 4. Why This Chapter Matters */}
              {currentSlide.type === 'why-matters' && (
                currentSlide.youtubeVideo ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-8 items-center max-w-6xl mx-auto my-auto w-full">
                    <div className="lg:col-span-6 space-y-3.5 md:space-y-4 text-left">
                      <h2 className={`${isStrict18To22 ? 'text-[22px]' : 'text-xl sm:text-3xl md:text-4xl'} font-extrabold text-slate-900 dark:text-white border-b pb-2.5 md:pb-3 border-slate-200/50 dark:border-slate-800/40 tracking-tight`}>
                        {currentSlide.title}
                      </h2>
                      <div className={`space-y-2.5 md:space-y-3 ${isStrict18To22 ? 'text-[19px]' : 'text-[15px] sm:text-lg md:text-[21px]'} text-slate-700 dark:text-slate-200 leading-relaxed`}>
                        {currentSlide.bullets?.map((b, i) => (
                          <div key={i} className="leading-relaxed">
                            <FormattedMathText text={b} />
                          </div>
                        ))}
                      </div>
                      {currentSlide.equation && (
                        <div className="my-3 overflow-x-auto max-w-full">
                          <MathRenderer math={currentSlide.equation} display />
                        </div>
                      )}
                      {currentSlide.takeaway && (
                        <div className={`p-3 sm:p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60 ${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-base md:text-lg'} font-semibold text-indigo-950 dark:text-indigo-200`}>
                          <FormattedMathText text={currentSlide.takeaway} />
                        </div>
                      )}
                    </div>
                    <div className="lg:col-span-6 flex items-center justify-center">
                      <SlideYoutubeCard video={currentSlide.youtubeVideo} />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 md:space-y-5 max-w-5xl mx-auto my-auto w-full">
                    <h2 className={`${isStrict18To22 ? 'text-[22px]' : 'text-xl sm:text-3xl md:text-5xl'} font-extrabold text-slate-900 dark:text-white border-b pb-3 md:pb-4 border-slate-200/50 dark:border-slate-800/40 tracking-tight`}>
                      {currentSlide.title}
                    </h2>
                    <div className={`space-y-3 md:space-y-4 ${isStrict18To22 ? 'text-[19px]' : 'text-base sm:text-lg md:text-[25px]'} text-slate-700 dark:text-slate-200 leading-relaxed text-left`}>
                      {currentSlide.bullets?.map((b, i) => (
                        <div key={i} className="leading-relaxed">
                          <FormattedMathText text={b} />
                        </div>
                      ))}
                    </div>
                    {currentSlide.equation && (
                      <div className="my-4 md:my-6 overflow-x-auto max-w-full">
                        <MathRenderer math={currentSlide.equation} display />
                      </div>
                    )}
                    <p className={`${isStrict18To22 ? 'text-[19px]' : 'text-lg sm:text-xl md:text-[26px]'} font-bold text-slate-900 dark:text-white pt-1 md:pt-2`}>
                      {currentSlide.takeaway ? (
                        <FormattedMathText text={currentSlide.takeaway} />
                      ) : (
                        'This chapter is about that fundamental chain.'
                      )}
                    </p>
                  </div>
                )
              )}

              {/* 5. Standard Content, Concept & Objectives Slides */}
              {(currentSlide.type === 'content' || currentSlide.type === 'objectives' || currentSlide.type === 'concept') && (
                currentSlide.imageUrl ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-7 items-center max-w-6xl mx-auto my-auto w-full">
                    <div className="lg:col-span-7 space-y-3 md:space-y-4 text-left">
                      <div className="border-b pb-2 md:pb-2.5 border-slate-200/50 dark:border-slate-800/40">
                        <span className={`${isStrict18To22 ? 'text-[18px]' : 'text-xs sm:text-sm'} font-mono font-bold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase`}>
                          {currentSlide.sectionTag || 'Topic Content'}
                        </span>
                        <h2 className={`${isStrict18To22 ? 'text-[22px]' : 'text-xl sm:text-3xl md:text-4xl'} font-extrabold text-slate-900 dark:text-white tracking-tight mt-1`}>
                          {currentSlide.title}
                        </h2>
                        {currentSlide.subtitle && (
                          <p className={`${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-lg md:text-xl'} text-slate-600 dark:text-slate-300 mt-1`}>
                            <FormattedMathText text={currentSlide.subtitle} />
                          </p>
                        )}
                      </div>

                      {currentSlide.equation && (
                        <MathRenderer
                          math={currentSlide.equation}
                          display
                          label={currentSlide.formulaBlock?.label}
                          description={currentSlide.equationDescription}
                          symbols={currentSlide.symbols || currentSlide.formulaBlock?.symbols}
                        />
                      )}

                      {currentSlide.bullets && (
                        <div className={`space-y-2 md:space-y-3 ${isStrict18To22 ? 'text-[19px]' : 'text-[15px] sm:text-lg md:text-[22px]'} text-slate-800 dark:text-slate-100 leading-relaxed text-left`}>
                          {currentSlide.bullets.map((b, i) => (
                            <div key={i} className="leading-relaxed">
                              <FormattedMathText text={b} />
                            </div>
                          ))}
                        </div>
                      )}

                      {currentSlide.takeaway && (
                        <div className={`p-3 sm:p-3.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60 ${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-base md:text-xl'} text-indigo-950 dark:text-indigo-200 flex items-start gap-2.5`}>
                          <strong className="text-indigo-600 dark:text-indigo-400 shrink-0 font-bold">Key Takeaway:</strong>
                          <FormattedMathText text={currentSlide.takeaway} />
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-5 flex flex-col gap-3 justify-center">
                      <SlideImageCard
                        imageUrl={currentSlide.imageUrl}
                        imageCaption={currentSlide.imageCaption}
                        maxHeight="max-h-[38vh] sm:max-h-[48vh] lg:max-h-[58vh]"
                      />
                      {currentSlide.youtubeVideo && (
                        <SlideYoutubeCard video={currentSlide.youtubeVideo} compact />
                      )}
                    </div>
                  </div>
                ) : currentSlide.youtubeVideo ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-7 items-center max-w-6xl mx-auto my-auto w-full">
                    <div className="lg:col-span-6 space-y-3 md:space-y-4 text-left">
                      <div className="border-b pb-2 md:pb-2.5 border-slate-200/50 dark:border-slate-800/40">
                        <span className={`${isStrict18To22 ? 'text-[18px]' : 'text-xs sm:text-sm'} font-mono font-bold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase`}>
                          {currentSlide.sectionTag || 'Topic Content'}
                        </span>
                        <h2 className={`${isStrict18To22 ? 'text-[22px]' : 'text-xl sm:text-3xl md:text-4xl'} font-extrabold text-slate-900 dark:text-white tracking-tight mt-1`}>
                          {currentSlide.title}
                        </h2>
                        {currentSlide.subtitle && (
                          <p className={`${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-lg md:text-xl'} text-slate-600 dark:text-slate-300 mt-1`}>
                            <FormattedMathText text={currentSlide.subtitle} />
                          </p>
                        )}
                      </div>

                      {currentSlide.equation && (
                        <MathRenderer
                          math={currentSlide.equation}
                          display
                          label={currentSlide.formulaBlock?.label}
                          description={currentSlide.equationDescription}
                          symbols={currentSlide.symbols || currentSlide.formulaBlock?.symbols}
                        />
                      )}

                      {currentSlide.bullets && (
                        <div className={`space-y-2 md:space-y-3 ${
                          isStrict18To22
                            ? 'text-[18px]'
                            : currentSlide.bullets.length > 6
                            ? 'text-xs sm:text-sm md:text-[16px]'
                            : 'text-sm sm:text-base md:text-[20px]'
                        } text-slate-800 dark:text-slate-100 leading-snug text-left`}>
                          {currentSlide.bullets.map((b, i) => (
                            <div key={i} className="leading-snug">
                              <FormattedMathText text={b} />
                            </div>
                          ))}
                        </div>
                      )}

                      {currentSlide.takeaway && (
                        <div className={`p-3 sm:p-3.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60 ${isStrict18To22 ? 'text-[18px]' : 'text-xs sm:text-sm md:text-lg'} text-indigo-950 dark:text-indigo-200 flex items-start gap-2`}>
                          <strong className="text-indigo-600 dark:text-indigo-400 shrink-0 font-bold">Key Takeaway:</strong>
                          <FormattedMathText text={currentSlide.takeaway} />
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-6 flex justify-center">
                      <SlideYoutubeCard video={currentSlide.youtubeVideo} />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3.5 md:space-y-5 max-w-6xl mx-auto my-auto w-full">
                    <div className="border-b pb-2.5 md:pb-3 border-slate-200/50 dark:border-slate-800/40">
                      <span className={`${isStrict18To22 ? 'text-[18px]' : 'text-xs sm:text-sm'} font-mono font-bold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase`}>
                        {currentSlide.sectionTag || 'Topic Content'}
                      </span>
                      <h2 className={`${isStrict18To22 ? 'text-[22px]' : 'text-xl sm:text-3xl md:text-5xl'} font-extrabold text-slate-900 dark:text-white tracking-tight mt-1`}>
                        {currentSlide.title}
                      </h2>
                      {currentSlide.subtitle && (
                        <p className={`${isStrict18To22 ? 'text-[18px]' : 'text-base sm:text-xl md:text-2xl'} text-slate-600 dark:text-slate-300 mt-1`}>
                          <FormattedMathText text={currentSlide.subtitle} />
                        </p>
                      )}
                    </div>

                    {/* If slide has an equation, render it prominently in a standard textbook plaque */}
                    {currentSlide.equation && (
                      <MathRenderer
                        math={currentSlide.equation}
                        display
                        label={currentSlide.formulaBlock?.label}
                        description={currentSlide.equationDescription}
                        symbols={currentSlide.symbols || currentSlide.formulaBlock?.symbols}
                      />
                    )}

                    {currentSlide.bullets && (
                      <div className={`space-y-2.5 md:space-y-3.5 ${isStrict18To22 ? 'text-[19px]' : 'text-base sm:text-xl md:text-[26px]'} text-slate-800 dark:text-slate-100 leading-relaxed text-left`}>
                        {currentSlide.bullets.map((b, i) => (
                          <div key={i} className="leading-relaxed">
                            <FormattedMathText text={b} />
                          </div>
                        ))}
                      </div>
                    )}

                    {currentSlide.takeaway && (
                      <div className={`p-3.5 sm:p-4 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60 ${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-lg md:text-xl'} text-indigo-950 dark:text-indigo-200 flex items-start gap-2.5 md:gap-3`}>
                        <strong className="text-indigo-600 dark:text-indigo-400 shrink-0 font-bold">Key Takeaway:</strong>
                        <FormattedMathText text={currentSlide.takeaway} />
                      </div>
                    )}
                  </div>
                )
              )}

              {/* 5B. Dedicated Formula & Derivation Slide (Single Idea Focus) */}
              {currentSlide.type === 'formula' && (
                currentSlide.imageUrl ? (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-7 items-center max-w-6xl mx-auto my-auto w-full">
                    <div className="lg:col-span-7 space-y-3 md:space-y-4 text-left">
                      <div className="border-b pb-2 border-slate-200/50 dark:border-slate-800/40">
                        <span className={`${isStrict18To22 ? 'text-[18px]' : 'text-xs sm:text-sm'} font-mono font-bold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase`}>
                          {currentSlide.sectionTag || 'Mathematical Model'}
                        </span>
                        <h2 className={`${isStrict18To22 ? 'text-[22px]' : 'text-xl sm:text-3xl md:text-4xl'} font-extrabold text-slate-900 dark:text-white tracking-tight mt-1`}>
                          {currentSlide.title}
                        </h2>
                        {currentSlide.subtitle && (
                          <p className={`${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-lg md:text-xl'} text-slate-600 dark:text-slate-300 mt-1`}>
                            <FormattedMathText text={currentSlide.subtitle} />
                          </p>
                        )}
                      </div>

                      <MathRenderer
                        math={currentSlide.formulaBlock?.equation || currentSlide.equation || ''}
                        display
                        label={currentSlide.formulaBlock?.label}
                        description={currentSlide.formulaBlock?.description || currentSlide.equationDescription}
                        symbols={currentSlide.formulaBlock?.symbols || currentSlide.symbols}
                      />

                      {currentSlide.bullets && currentSlide.bullets.length > 0 && (
                        <div className={`space-y-2 md:space-y-2.5 p-3.5 rounded-xl bg-slate-50/80 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/50 ${isStrict18To22 ? 'text-[18px]' : 'text-[15px] sm:text-lg md:text-[20px]'} text-slate-800 dark:text-slate-200 leading-relaxed text-left`}>
                          {currentSlide.bullets.map((b, i) => (
                            <div key={i} className="leading-relaxed">
                              <FormattedMathText text={b} />
                            </div>
                          ))}
                        </div>
                      )}

                      {currentSlide.takeaway && (
                        <div className={`p-3 sm:p-3.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60 ${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-base md:text-lg'} text-indigo-950 dark:text-indigo-200 flex items-start gap-2.5`}>
                          <strong className="text-indigo-600 dark:text-indigo-400 shrink-0 font-bold">Key Takeaway:</strong>
                          <FormattedMathText text={currentSlide.takeaway} />
                        </div>
                      )}
                    </div>

                    <div className="lg:col-span-5 flex justify-center">
                      <SlideImageCard
                        imageUrl={currentSlide.imageUrl}
                        imageCaption={currentSlide.imageCaption}
                        maxHeight="max-h-[38vh] sm:max-h-[48vh] lg:max-h-[58vh]"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3.5 md:space-y-4 max-w-6xl mx-auto my-auto w-full">
                    <div className="border-b pb-2 md:pb-2.5 border-slate-200/50 dark:border-slate-800/40">
                      <span className={`${isStrict18To22 ? 'text-[18px]' : 'text-xs sm:text-sm'} font-mono font-bold tracking-widest text-indigo-600 dark:text-indigo-400 uppercase`}>
                        {currentSlide.sectionTag || 'Mathematical Model'}
                      </span>
                      <h2 className={`${isStrict18To22 ? 'text-[22px]' : 'text-xl sm:text-3xl md:text-5xl'} font-extrabold text-slate-900 dark:text-white tracking-tight mt-1`}>
                        {currentSlide.title}
                      </h2>
                      {currentSlide.subtitle && (
                        <p className={`${isStrict18To22 ? 'text-[18px]' : 'text-base sm:text-xl md:text-2xl'} text-slate-600 dark:text-slate-300 mt-1`}>
                          <FormattedMathText text={currentSlide.subtitle} />
                        </p>
                      )}
                    </div>

                    {/* Primary Equation Plaque with Symbol Breakdown */}
                    <MathRenderer
                      math={currentSlide.formulaBlock?.equation || currentSlide.equation || ''}
                      display
                      label={currentSlide.formulaBlock?.label}
                      description={currentSlide.formulaBlock?.description || currentSlide.equationDescription}
                      symbols={currentSlide.formulaBlock?.symbols || currentSlide.symbols}
                    />

                    {/* Single-Focus Narrative Paragraphs */}
                    {currentSlide.bullets && currentSlide.bullets.length > 0 && (
                      <div className={`space-y-2 md:space-y-2.5 p-3.5 sm:p-4 rounded-xl md:rounded-2xl bg-slate-50/80 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/50 ${isStrict18To22 ? 'text-[18px]' : 'text-[15px] sm:text-lg md:text-[23px]'} text-slate-800 dark:text-slate-200 leading-relaxed text-left`}>
                        {currentSlide.bullets.map((b, i) => (
                          <p key={i} className="leading-relaxed">
                            <FormattedMathText text={b} />
                          </p>
                        ))}
                      </div>
                    )}

                    {/* Single Core Takeaway */}
                    {currentSlide.takeaway && (
                      <div className={`p-3 sm:p-3.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60 ${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-lg md:text-xl'} text-indigo-950 dark:text-indigo-200 flex items-start gap-2.5 md:gap-3`}>
                        <strong className="text-indigo-600 dark:text-indigo-400 shrink-0 font-bold">Key Takeaway:</strong>
                        <FormattedMathText text={currentSlide.takeaway} />
                      </div>
                    )}
                  </div>
                )
              )}

              {/* 6. Figure Slide (Supports both SvgAsset registry, inline figureSvg, and imageUrl toggle) */}
              {currentSlide.type === 'figure' && (svgToRender || currentSlide.imageUrl) && (
                <div className="h-full flex flex-col items-center justify-between w-full flex-1 gap-2 md:gap-0">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-2 w-full border-slate-200/50 dark:border-slate-800/40">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                      <h2 className={`${isStrict18To22 ? 'text-[22px]' : 'text-lg sm:text-2xl md:text-3xl'} font-extrabold text-slate-900 dark:text-white tracking-tight`}>
                        {currentSlide.title}
                      </h2>
                      {(svgToRender && (currentSlide.imageUrl || currentSlide.youtubeVideo)) && (
                        <div className={`flex items-center rounded-lg p-0.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 ${isStrict18To22 ? 'text-[18px]' : 'text-xs'} font-semibold`}>
                          <button
                            onClick={() => setFigureViewMode('schematic')}
                            className={`px-2.5 py-1.5 sm:py-1 rounded-md transition-colors ${
                              figureViewMode === 'schematic'
                                ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                            }`}
                          >
                            Schematic
                          </button>
                          {currentSlide.imageUrl && (
                            <button
                              onClick={() => setFigureViewMode('photo')}
                              className={`px-2.5 py-1.5 sm:py-1 rounded-md transition-colors flex items-center gap-1 ${
                                figureViewMode === 'photo'
                                  ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm'
                                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                              }`}
                            >
                              <Camera className={isStrict18To22 ? 'w-4 h-4' : 'w-3 h-3'} />
                              <span>Hardware Photo</span>
                            </button>
                          )}
                          {currentSlide.youtubeVideo && (
                            <button
                              onClick={() => setFigureViewMode('video')}
                              className={`px-2.5 py-1.5 sm:py-1 rounded-md transition-colors flex items-center gap-1 ${
                                figureViewMode === 'video'
                                  ? 'bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-sm'
                                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                              }`}
                            >
                              <PlayCircle className={isStrict18To22 ? 'w-4 h-4' : 'w-3 h-3'} />
                              <span>Video Demo</span>
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
                      {svgToRender && figureViewMode === 'schematic' && (
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={async () => {
                              const pngDataUrl = await svgToPngDataUrlBrowser(svgToRender, 2880, 1620);
                              if (pngDataUrl) {
                                const baseName = (currentFigure?.id || currentSlide.title || 'figure')
                                  .toLowerCase()
                                  .replace(/[^a-z0-9]+/g, '_');
                                triggerBlobDownload(pngDataUrl, `${baseName}_3K.png`);
                              }
                            }}
                            className={`px-2.5 py-1.5 md:py-1 rounded-md bg-teal-50 dark:bg-teal-950/60 hover:bg-teal-100 dark:hover:bg-teal-900 border border-teal-200 dark:border-teal-800 text-teal-700 dark:text-teal-300 ${isStrict18To22 ? 'text-[18px]' : 'text-xs'} font-semibold flex items-center gap-1 transition-colors`}
                            title="Download ultra-sharp 2880×1620 (3K) PNG diagram"
                          >
                            <Download className={isStrict18To22 ? 'w-4 h-4' : 'w-3 h-3'} />
                            <span>PNG (3K)</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const blob = new Blob([svgToRender], { type: 'image/svg+xml;charset=utf-8' });
                              const url = URL.createObjectURL(blob);
                              const baseName = (currentFigure?.id || currentSlide.title || 'figure')
                                .toLowerCase()
                                .replace(/[^a-z0-9]+/g, '_');
                              triggerBlobDownload(url, `${baseName}.svg`);
                              setTimeout(() => URL.revokeObjectURL(url), 2500);
                            }}
                            className={`px-2 py-1.5 md:py-1 rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 ${isStrict18To22 ? 'text-[18px]' : 'text-xs'} font-semibold transition-colors`}
                            title="Download infinitely scalable vector SVG"
                          >
                            SVG
                          </button>
                        </div>
                      )}
                      {currentSlide.imageUrl && (figureViewMode === 'photo' || !svgToRender) && (
                        <button
                          type="button"
                          onClick={() => downloadPhotoHighRes(currentSlide.imageUrl!, currentSlide.imageCaption || currentSlide.title)}
                          className={`px-2.5 py-1.5 md:py-1 rounded-md bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 border border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300 ${isStrict18To22 ? 'text-[18px]' : 'text-xs'} font-semibold flex items-center gap-1 transition-colors`}
                          title="Download high-resolution laboratory photograph"
                        >
                          <Download className={isStrict18To22 ? 'w-4 h-4' : 'w-3 h-3'} />
                          <span>Save HD Photo</span>
                        </button>
                      )}
                      {currentSlide.sectionTag && (
                        <span className={`${isStrict18To22 ? 'text-[18px]' : 'text-[11px] sm:text-xs'} font-mono font-bold px-2.5 sm:px-3 py-1 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20`}>
                          {currentSlide.sectionTag}
                        </span>
                      )}
                    </div>
                  </div>

                  {figureViewMode === 'video' && currentSlide.youtubeVideo ? (
                    <div className="w-full max-w-4xl mx-auto flex-1 flex items-center justify-center py-2">
                      <SlideYoutubeCard video={currentSlide.youtubeVideo} />
                    </div>
                  ) : figureViewMode === 'photo' && currentSlide.imageUrl ? (
                    <div className="slide-photo-frame w-full flex-1 flex items-center justify-center py-2 max-h-[60vh] md:max-h-[75vh]">
                      <SlideImageCard
                        imageUrl={currentSlide.imageUrl}
                        imageCaption={currentSlide.imageCaption}
                        maxHeight="max-h-[52vh] md:max-h-[68vh]"
                      />
                    </div>
                  ) : svgToRender ? (
                    <div
                      onClick={() => setIsSvgZoomed(true)}
                      className="slide-figure-frame w-full aspect-[16/9] md:aspect-auto md:flex-1 min-h-[210px] sm:min-h-[340px] md:min-h-[500px] max-h-[82vh] flex items-center justify-center bg-white rounded-xl md:rounded-2xl shadow-sm border border-slate-200/60 p-0.5 [&>svg]:w-full [&>svg]:h-full [&>svg]:max-h-[80vh] [&>svg]:object-contain my-1 relative group cursor-zoom-in"
                      title="Click diagram to inspect full-screen"
                    >
                      <div
                        role="img"
                        aria-label={currentFigure?.title || currentSlide.figureCaption || currentSlide.title}
                        className="w-full h-full flex items-center justify-center [&>svg]:w-full [&>svg]:h-full [&>svg]:max-h-[80vh] [&>svg]:object-contain"
                        dangerouslySetInnerHTML={{ __html: svgToRender }}
                      />
                      <div className={`absolute bottom-2 right-2 md:bottom-3 md:right-3 px-2.5 py-1 rounded-md bg-slate-900/80 text-white ${isStrict18To22 ? 'text-[18px]' : 'text-[11px] md:text-xs'} font-semibold flex items-center gap-1.5 opacity-85 md:opacity-0 md:group-hover:opacity-100 transition-opacity pointer-events-none`}>
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span className="md:hidden">Tap to Zoom</span>
                        <span className="hidden md:inline">Click to Enlarge</span>
                      </div>
                    </div>
                  ) : currentSlide.imageUrl ? (
                    <div className="slide-photo-frame w-full flex-1 flex items-center justify-center py-2 max-h-[60vh] md:max-h-[75vh]">
                      <SlideImageCard
                        imageUrl={currentSlide.imageUrl}
                        imageCaption={currentSlide.imageCaption}
                        maxHeight="max-h-[52vh] md:max-h-[68vh]"
                      />
                    </div>
                  ) : null}

                  {/* Isolated KaTeX Formula Plaque (Outside SVG) if formula exists on this figure */}
                  {(currentSlide.formulaBlock || currentSlide.equation) && (
                    <div className="w-full my-1.5 md:my-2 overflow-x-auto max-w-full">
                      <MathRenderer
                        math={currentSlide.formulaBlock?.equation || currentSlide.equation || ''}
                        display
                        label={currentSlide.formulaBlock?.label}
                        description={currentSlide.formulaBlock?.description || currentSlide.equationDescription}
                        symbols={currentSlide.formulaBlock?.symbols || currentSlide.symbols}
                      />
                    </div>
                  )}

                  {currentSlide.takeaway && (
                    <div className={`w-full p-2.5 sm:p-3 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60 ${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-base md:text-lg'} text-indigo-950 dark:text-indigo-200 flex items-start gap-2 mt-1`}>
                      <strong className="text-indigo-600 dark:text-indigo-400 shrink-0 font-bold">Key Insight:</strong>
                      <FormattedMathText text={currentSlide.takeaway} />
                    </div>
                  )}

                  {currentSlide.figureCaption && (
                    <p className={`${isStrict18To22 ? 'text-[18px]' : 'text-xs sm:text-sm'} text-slate-600 dark:text-slate-300 mt-1 font-mono text-center`}>
                      {currentSlide.figureCaption}
                    </p>
                  )}
                </div>
              )}

              {/* 7. Definition Slide */}
              {(currentSlide.type === 'definition' || currentSlide.definition) && currentSlide.definition && (
                <div className="space-y-3.5 md:space-y-5 max-w-5xl mx-auto my-auto w-full">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-2.5 md:pb-3 border-slate-200/50 dark:border-slate-800/40">
                    <h2 className={`${isStrict18To22 ? 'text-[22px]' : 'text-xl sm:text-3xl md:text-5xl'} font-extrabold text-slate-900 dark:text-white tracking-tight`}>
                      {currentSlide.title}
                    </h2>
                    {currentSlide.definition.standardReference && (
                      <span className={`${isStrict18To22 ? 'text-[18px]' : 'text-xs'} font-mono font-bold px-3 py-1 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30`}>
                        {currentSlide.definition.standardReference}
                      </span>
                    )}
                  </div>

                  <div className="p-4 sm:p-5 md:p-6 rounded-2xl md:rounded-3xl bg-slate-50/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-md space-y-3.5 md:space-y-5">
                    <div className="flex items-baseline gap-3 md:gap-4 flex-wrap">
                      <h3 className={`${isStrict18To22 ? 'text-[22px]' : 'text-2xl sm:text-4xl md:text-5xl'} font-black text-indigo-600 dark:text-indigo-400`}>
                        {currentSlide.definition.term}
                      </h3>
                      {currentSlide.definition.symbol && (
                        <span className={`font-mono ${isStrict18To22 ? 'text-[18px]' : 'text-base sm:text-lg md:text-xl'} font-bold px-3 py-1 rounded-lg bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-300 dark:border-indigo-800 flex items-center gap-2`}>
                          <span className={`${isStrict18To22 ? 'text-[18px]' : 'text-xs'} uppercase text-slate-500 dark:text-slate-400 font-sans`}>Symbol:</span>
                          <FormattedMathText text={currentSlide.definition.symbol} />
                        </span>
                      )}
                      {currentSlide.definition.units && (
                        <span className={`font-mono ${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-base md:text-lg'} text-slate-600 dark:text-slate-300 flex items-center gap-1.5`}>
                          <span className={`${isStrict18To22 ? 'text-[18px]' : 'text-xs'} uppercase text-slate-400 font-sans`}>Units:</span>
                          <span>[<FormattedMathText text={currentSlide.definition.units} />]</span>
                        </span>
                      )}
                    </div>

                    <blockquote className={`border-l-4 border-indigo-600 dark:border-indigo-400 pl-3.5 sm:pl-5 py-1.5 ${isStrict18To22 ? 'text-[20px]' : 'text-lg sm:text-2xl md:text-3xl'} text-slate-800 dark:text-slate-100 font-serif italic leading-relaxed`}>
                      &ldquo;{currentSlide.definition.formalDefinition || currentSlide.definition.formalText}&rdquo;
                    </blockquote>

                    {currentSlide.definition.operationalMeaning && (
                      <div className={`p-3.5 sm:p-4 rounded-xl md:rounded-2xl bg-indigo-50/40 dark:bg-slate-900/50 border border-indigo-100 dark:border-slate-800 ${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-lg md:text-xl'} text-slate-700 dark:text-slate-200 whitespace-pre-line leading-relaxed`}>
                        <strong className={`text-indigo-700 dark:text-indigo-400 block mb-1.5 font-mono ${isStrict18To22 ? 'text-[18px]' : 'text-xs sm:text-sm'} uppercase tracking-wider`}>
                          Operational Values:
                        </strong>
                        <FormattedMathText text={currentSlide.definition.operationalMeaning} />
                      </div>
                    )}

                    {currentSlide.bullets && currentSlide.bullets.length > 0 && (
                      <div className="space-y-2 md:space-y-2.5 pt-1 md:pt-2">
                        {currentSlide.bullets.map((b, i) => (
                          <div key={i} className={`flex items-start gap-2.5 md:gap-3 ${isStrict18To22 ? 'text-[18px]' : 'text-base sm:text-lg md:text-xl'} text-slate-700 dark:text-slate-200`}>
                            <span className="text-indigo-600 dark:text-indigo-400 font-bold shrink-0 mt-0.5">•</span>
                            <FormattedMathText text={b} />
                          </div>
                        ))}
                      </div>
                    )}

                    {currentSlide.definition.keyImplication && (
                      <div className={`p-3.5 sm:p-4 rounded-xl bg-indigo-50/50 dark:bg-indigo-950/30 border border-indigo-100 dark:border-indigo-900/50 ${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-base md:text-lg'} text-slate-700 dark:text-slate-300 flex items-start gap-2.5 md:gap-3`}>
                        <span className="font-bold text-indigo-600 dark:text-indigo-400 shrink-0">Key Takeaway:</span>
                        <span>{currentSlide.definition.keyImplication}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 8. Types & Classification Taxonomy Slide */}
              {(currentSlide.type === 'types' || currentSlide.typesGrid) && currentSlide.typesGrid && (
                <div className="space-y-3.5 md:space-y-4 max-w-6xl mx-auto my-auto w-full">
                  <div className="border-b pb-2 md:pb-2.5 border-slate-200/50 dark:border-slate-800/40">
                    <h2 className={`${isStrict18To22 ? 'text-[22px]' : 'text-xl sm:text-3xl md:text-4xl'} font-extrabold text-slate-900 dark:text-white tracking-tight`}>
                      {currentSlide.title}
                    </h2>
                    {currentSlide.subtitle && (
                      <p className={`${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-base md:text-lg'} text-slate-600 dark:text-slate-300 mt-1`}>
                        <FormattedMathText text={currentSlide.subtitle} />
                      </p>
                    )}
                  </div>
                  <div className={`grid gap-4 md:gap-5 ${currentSlide.imageUrl ? 'grid-cols-1 lg:grid-cols-12 items-stretch' : 'grid-cols-1'}`}>
                    <div className={`${currentSlide.imageUrl ? 'lg:col-span-8' : 'col-span-1'} grid gap-4 md:gap-4 ${currentSlide.typesGrid.length === 2 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1 md:grid-cols-3'}`}>
                      {currentSlide.typesGrid.map((typeItem, idx) => (
                        <div
                          key={idx}
                          className="p-4 sm:p-5 rounded-2xl bg-slate-50/80 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-800 shadow-sm flex flex-col justify-between space-y-3"
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between gap-2 flex-wrap">
                              <h3 className={`${isStrict18To22 ? 'text-[20px]' : 'text-lg sm:text-xl'} font-bold text-slate-900 dark:text-white`}>
                                {typeItem.typeName}
                              </h3>
                              {typeItem.badge && (
                                <span className={`${isStrict18To22 ? 'text-[18px]' : 'text-xs'} font-semibold text-blue-700 dark:text-blue-300`}>
                                  {typeItem.badge}
                                </span>
                              )}
                            </div>
                            <p className={`${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-base'} text-slate-700 dark:text-slate-300 leading-relaxed`}>
                              <FormattedMathText text={typeItem.description} />
                            </p>
                          </div>
                          <div className="space-y-2 pt-2.5 border-t border-slate-200/60 dark:border-slate-800">
                            <div className={isStrict18To22 ? 'text-[18px]' : 'text-xs sm:text-sm'}>
                              <span className="font-semibold text-slate-900 dark:text-white">Key Mechanism: </span>
                              <span className="text-slate-700 dark:text-slate-300"><FormattedMathText text={typeItem.keyFeature} /></span>
                            </div>
                            <div className={isStrict18To22 ? 'text-[18px]' : 'text-xs sm:text-sm'}>
                              <span className="font-semibold text-indigo-600 dark:text-indigo-400">Examples: </span>
                              <span className="text-slate-700 dark:text-slate-300"><FormattedMathText text={typeItem.example} /></span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    {currentSlide.imageUrl && (
                      <div className="lg:col-span-4 flex flex-col justify-center">
                        <SlideImageCard
                          imageUrl={currentSlide.imageUrl}
                          imageCaption={currentSlide.imageCaption}
                          maxHeight="max-h-[38vh] lg:max-h-[54vh]"
                        />
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* 9. Advantages vs. Disadvantages (Pros/Cons) Slide */}
              {(currentSlide.type === 'pros-cons' || currentSlide.prosCons) && currentSlide.prosCons && (
                <div className="space-y-4 md:space-y-5 max-w-6xl mx-auto my-auto w-full">
                  <h2 className={`${isStrict18To22 ? 'text-[22px]' : 'text-xl sm:text-3xl md:text-5xl'} font-extrabold text-slate-900 dark:text-white border-b pb-2.5 md:pb-3 border-slate-200/50 dark:border-slate-800/40 tracking-tight`}>
                    {currentSlide.title}
                  </h2>
                  <div className={`grid gap-4 md:gap-5 ${currentSlide.imageUrl ? 'grid-cols-1 lg:grid-cols-12 items-center' : 'grid-cols-1 md:grid-cols-2'}`}>
                    <div className={`${currentSlide.imageUrl ? 'lg:col-span-8' : 'col-span-1'} grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5`}>
                      {/* Advantages */}
                      <div className="p-4 sm:p-5 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 shadow-sm space-y-3">
                        <h3 className={`${isStrict18To22 ? 'text-[20px]' : 'text-lg sm:text-xl md:text-2xl'} font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-2`}>
                          ✓ Key Advantages
                        </h3>
                        <ul className="space-y-2.5">
                          {currentSlide.prosCons.advantages.map((adv, idx) => (
                            <li key={idx} className={`flex items-start gap-2.5 ${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-base md:text-xl'} text-slate-800 dark:text-slate-200 leading-relaxed`}>
                              <span className="text-emerald-600 font-bold shrink-0 mt-0.5">•</span>
                              <FormattedMathText text={adv} />
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Disadvantages */}
                      <div className="p-4 sm:p-5 rounded-2xl bg-rose-500/5 border border-rose-500/20 shadow-sm space-y-3">
                        <h3 className={`${isStrict18To22 ? 'text-[20px]' : 'text-lg sm:text-xl md:text-2xl'} font-bold text-rose-600 dark:text-rose-400 flex items-center gap-2`}>
                          ✗ Limitations &amp; Trade-offs
                        </h3>
                        <ul className="space-y-2.5">
                          {currentSlide.prosCons.disadvantages.map((dis, idx) => (
                            <li key={idx} className={`flex items-start gap-2.5 ${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-base md:text-xl'} text-slate-800 dark:text-slate-200 leading-relaxed`}>
                              <span className="text-rose-600 font-bold shrink-0 mt-0.5">•</span>
                              <FormattedMathText text={dis} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {currentSlide.imageUrl && (
                      <div className="lg:col-span-4 flex items-center justify-center">
                        <SlideImageCard
                          imageUrl={currentSlide.imageUrl}
                          imageCaption={currentSlide.imageCaption}
                          maxHeight="max-h-[36vh] lg:max-h-[46vh]"
                        />
                      </div>
                    )}
                  </div>

                  {currentSlide.prosCons.engineeringVerdict && (
                    <div className={`p-3.5 sm:p-4 rounded-xl bg-indigo-500/10 border border-indigo-500/30 ${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-base md:text-lg'} text-slate-800 dark:text-slate-200`}>
                      <strong className="text-indigo-600 dark:text-indigo-400 mr-2">Engineering Verdict:</strong>
                      {currentSlide.prosCons.engineeringVerdict}
                    </div>
                  )}
                </div>
              )}

              {/* 9B. Structured Comparison / Difference Table Slide */}
              {(currentSlide.type === 'comparison-table' || currentSlide.comparisonTable) && currentSlide.comparisonTable && (
                <div className="space-y-3 md:space-y-4 max-w-6xl mx-auto my-auto w-full">
                  <h2 className={`${isStrict18To22 ? 'text-[22px]' : 'text-xl sm:text-3xl md:text-5xl'} font-extrabold text-slate-900 dark:text-white border-b pb-2 md:pb-2.5 border-slate-200/50 dark:border-slate-800/40 tracking-tight`}>
                    {currentSlide.title}
                  </h2>
                  <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm bg-white dark:bg-slate-950">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-900 dark:bg-slate-800 text-white">
                          {currentSlide.comparisonTable.headers.map((header, idx) => {
                            const colCount = currentSlide.comparisonTable!.headers.length;
                            const isFourCol = colCount === 4;
                            const headerBg =
                              idx === 0
                                ? 'bg-slate-900 dark:bg-slate-800'
                                : idx === colCount - 1
                                ? 'bg-emerald-950/90 text-emerald-100'
                                : idx === 1 && !isFourCol
                                ? 'bg-rose-950/90 text-rose-100'
                                : 'bg-indigo-950/90 text-indigo-100';
                            const colWidth = isFourCol
                              ? idx === 0
                                ? 'w-[17%]'
                                : idx === 1
                                ? 'w-[28%]'
                                : idx === 2
                                ? 'w-[26%]'
                                : 'w-[29%]'
                              : idx === 0
                              ? 'w-[22%]'
                              : 'w-[39%]';
                            return (
                              <th
                                key={idx}
                                className={`px-3 py-2.5 md:px-4 md:py-3 ${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-base md:text-lg'} font-extrabold tracking-wide border-b border-slate-700 ${colWidth} ${headerBg}`}
                              >
                                <FormattedMathText text={header} />
                              </th>
                            );
                          })}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                        {currentSlide.comparisonTable.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className={
                              rIdx % 2 === 0
                                ? 'bg-white dark:bg-slate-950'
                                : 'bg-slate-50/80 dark:bg-slate-900/50'
                            }
                          >
                            {row.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-3 py-2 md:px-4 md:py-2.5 ${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-base md:text-[18px]'} leading-snug align-top ${
                                  cIdx === 0
                                    ? 'font-bold text-slate-900 dark:text-white border-r border-slate-200 dark:border-slate-800'
                                    : cIdx < row.length - 1
                                    ? 'text-slate-800 dark:text-slate-200 border-r border-slate-200 dark:border-slate-800'
                                    : 'text-slate-800 dark:text-slate-200'
                                }`}
                              >
                                <FormattedMathText text={cell} />
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {currentSlide.comparisonTable.verdict && (
                    <div className={`p-3 sm:p-3.5 rounded-xl bg-indigo-500/10 border border-indigo-500/30 ${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-base md:text-lg'} text-slate-800 dark:text-slate-200`}>
                      <strong className="text-indigo-700 dark:text-indigo-400 mr-2">Selection Rule:</strong>
                      <FormattedMathText text={currentSlide.comparisonTable.verdict} />
                    </div>
                  )}
                </div>
              )}

              {/* 10. Concept & Physical Analogy Slide */}
              {(currentSlide.type === 'analogy' || currentSlide.analogy) && currentSlide.analogy && (
                currentSlide.youtubeVideo ? (
                  <div className="space-y-3 md:space-y-4 max-w-6xl mx-auto my-auto w-full">
                    <h2 className={`${isStrict18To22 ? 'text-[22px]' : 'text-xl sm:text-3xl md:text-4xl'} font-extrabold text-slate-900 dark:text-white border-b pb-2 md:pb-2.5 border-slate-200/50 dark:border-slate-800/40 tracking-tight`}>
                      {currentSlide.title}
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 items-center">
                      <div className="lg:col-span-6 p-4 sm:p-5 rounded-2xl bg-amber-500/5 border border-amber-500/20 shadow-sm space-y-3">
                        <div className="flex items-center gap-2.5 text-amber-600 dark:text-amber-400">
                          <Sparkles className="w-5 h-5 shrink-0" />
                          <h3 className={`${isStrict18To22 ? 'text-[20px]' : 'text-base sm:text-xl md:text-2xl'} font-black`}>
                            Mental Model: {currentSlide.analogy.everydayConcept}
                          </h3>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-1">
                          <h4 className={`font-bold text-slate-900 dark:text-white ${isStrict18To22 ? 'text-[18px]' : 'text-sm md:text-base'}`}>How it Maps to Engineering:</h4>
                          <p className={`${isStrict18To22 ? 'text-[18px]' : 'text-xs sm:text-sm md:text-base'} text-slate-700 dark:text-slate-300 leading-snug`}>
                            {currentSlide.analogy.technicalMapping}
                          </p>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-1">
                          <h4 className={`font-bold text-emerald-600 dark:text-emerald-400 ${isStrict18To22 ? 'text-[18px]' : 'text-sm md:text-base'}`}>Why the Intuition Holds:</h4>
                          <p className={`${isStrict18To22 ? 'text-[18px]' : 'text-xs sm:text-sm md:text-base'} text-slate-700 dark:text-slate-300 leading-snug`}>
                            {currentSlide.analogy.whyItWorks}
                          </p>
                        </div>
                        <div className={`p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 ${isStrict18To22 ? 'text-[18px]' : 'text-xs sm:text-sm'} text-slate-800 dark:text-slate-200`}>
                          <strong className="text-rose-600 dark:text-rose-400 mr-1.5">Where the Analogy Breaks Down:</strong>
                          {currentSlide.analogy.limitsOfAnalogy}
                        </div>
                      </div>
                      <div className="lg:col-span-6 flex items-center justify-center">
                        <SlideYoutubeCard video={currentSlide.youtubeVideo} />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4 md:space-y-5 max-w-6xl mx-auto my-auto w-full">
                    <h2 className={`${isStrict18To22 ? 'text-[22px]' : 'text-xl sm:text-3xl md:text-5xl'} font-extrabold text-slate-900 dark:text-white border-b pb-2.5 md:pb-3 border-slate-200/50 dark:border-slate-800/40 tracking-tight`}>
                      {currentSlide.title}
                    </h2>
                    <div className="p-4 sm:p-5 rounded-2xl bg-amber-500/5 border border-amber-500/20 shadow-sm space-y-4">
                      <div className="flex items-center gap-2.5 md:gap-3 text-amber-600 dark:text-amber-400">
                        <Sparkles className="w-5 h-5 md:w-6 md:h-6 shrink-0" />
                        <h3 className={`${isStrict18To22 ? 'text-[20px]' : 'text-lg sm:text-2xl md:text-3xl'} font-black`}>
                          Mental Model: {currentSlide.analogy.everydayConcept}
                        </h3>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 pt-1">
                        <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-1.5">
                          <h4 className={`font-bold text-slate-900 dark:text-white ${isStrict18To22 ? 'text-[19px]' : 'text-base md:text-lg'}`}>How it Maps to Engineering:</h4>
                          <p className={`${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-base md:text-lg'} text-slate-700 dark:text-slate-300 leading-relaxed`}>
                            {currentSlide.analogy.technicalMapping}
                          </p>
                        </div>

                        <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 space-y-1.5">
                          <h4 className={`font-bold text-emerald-600 dark:text-emerald-400 ${isStrict18To22 ? 'text-[19px]' : 'text-base md:text-lg'}`}>Why the Intuition Holds:</h4>
                          <p className={`${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-base md:text-lg'} text-slate-700 dark:text-slate-300 leading-relaxed`}>
                            {currentSlide.analogy.whyItWorks}
                          </p>
                        </div>
                      </div>

                      <div className={`p-3.5 md:p-4 rounded-xl bg-rose-500/10 border border-rose-500/20 ${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-base md:text-lg'} text-slate-800 dark:text-slate-200`}>
                        <strong className="text-rose-600 dark:text-rose-400 mr-1.5">Where the Analogy Breaks Down:</strong>
                        {currentSlide.analogy.limitsOfAnalogy}
                      </div>
                    </div>
                  </div>
                )
              )}

              {/* 11. Worked Example Slide (Supports structured workedExample or HTML or columns) */}
              {currentSlide.type === 'worked-example' && currentSlide.workedExample && (
                <StructuredWorkedExampleSlide
                  example={currentSlide.workedExample}
                  title={currentSlide.title}
                  strict18To22={isStrict18To22}
                  revealStep={numericalRevealStep}
                  onRevealStepChange={setNumericalRevealStep}
                  imageUrl={currentSlide.imageUrl}
                  imageCaption={currentSlide.imageCaption}
                />
              )}

              {currentSlide.type === 'worked-example' && !currentSlide.workedExample && currentSlide.contentHtml && (
                <div className="space-y-4 md:space-y-6 max-w-6xl mx-auto my-auto w-full">
                  <h2 className={`${isStrict18To22 ? 'text-[22px]' : 'text-xl sm:text-3xl md:text-5xl'} font-extrabold text-slate-900 dark:text-white border-b pb-2.5 md:pb-3 border-slate-200/50 dark:border-slate-800/40 tracking-tight`}>
                    {currentSlide.title}
                  </h2>
                  <div
                    className={`prose prose-slate dark:prose-invert max-w-none ${isStrict18To22 ? 'text-[18px]' : 'text-sm sm:text-base md:text-lg'} overflow-x-auto`}
                    dangerouslySetInnerHTML={{ __html: currentSlide.contentHtml }}
                  />
                </div>
              )}

              {currentSlide.type === 'worked-example' && !currentSlide.workedExample && !currentSlide.contentHtml && (
                <div className="space-y-4 md:space-y-5 max-w-6xl mx-auto my-auto w-full">
                  <h2 className={`${isStrict18To22 ? 'text-[22px]' : 'text-xl sm:text-3xl md:text-5xl'} font-extrabold text-slate-900 dark:text-white border-b pb-2.5 md:pb-3 border-slate-200/50 dark:border-slate-800/40 tracking-tight`}>
                    {currentSlide.title}
                  </h2>
                  <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 ${isStrict18To22 ? 'text-[18px]' : 'text-base md:text-[22px]'}`}>
                    {/* Left: Problem Statement Card */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200/40 dark:border-slate-800/30 shadow-sm space-y-3">
                      {currentSlide.columns ? (
                        <div className="space-y-2.5 md:space-y-3">
                          {currentSlide.columns.left.map((item, idx) => (
                            <div key={idx} className={`text-slate-700 dark:text-slate-200 ${isStrict18To22 ? 'text-[18px]' : 'text-base sm:text-lg md:text-[23px]'} leading-relaxed`}>
                              <FormattedMathText text={item} />
                            </div>
                          ))}
                        </div>
                      ) : (
                        <>
                          <h3 className={`font-bold text-slate-900 dark:text-white ${isStrict18To22 ? 'text-[20px]' : 'text-lg sm:text-xl md:text-[26px]'}`}>Problem Statement:</h3>
                          <p className={`text-slate-700 dark:text-slate-300 ${isStrict18To22 ? 'text-[18px]' : 'text-base sm:text-lg md:text-[22px]'} leading-relaxed`}>
                            A pressure transducer follows the transfer function:
                          </p>
                          <div className="my-3 overflow-x-auto max-w-full">
                            <MathRenderer math="P = \frac{V_{\mathrm{out}}}{S}" display />
                          </div>
                        </>
                      )}
                    </div>

                    {/* Right: Step-by-Step Solution Card */}
                    <div className="p-4 sm:p-5 rounded-2xl bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200/40 dark:border-slate-800/30 shadow-sm space-y-3">
                      {currentSlide.columns && (
                        <div className="space-y-2.5 md:space-y-3">
                          {currentSlide.columns.right.map((item, idx) => (
                            <div key={idx} className={`text-slate-700 dark:text-slate-200 ${isStrict18To22 ? 'text-[18px]' : 'text-base sm:text-lg md:text-[23px]'} leading-relaxed`}>
                              <FormattedMathText text={item} />
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* 12. Check Your Understanding / Formative Quiz Slide */}
              {(currentSlide.type === 'check-understanding' || currentSlide.quiz) && currentSlide.quiz && (
                <InteractiveQuizSlide
                  quiz={currentSlide.quiz}
                  title={currentSlide.title}
                  strict18To22={isStrict18To22}
                />
              )}

              {currentSlide.type === 'check-understanding' && !currentSlide.quiz && currentSlide.bullets && (
                <div className="space-y-4 md:space-y-5 max-w-5xl mx-auto my-auto w-full">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3 md:pb-4 border-slate-200/50 dark:border-slate-800/40">
                    <h2 className={`${isStrict18To22 ? 'text-[22px]' : 'text-xl sm:text-3xl md:text-5xl'} font-extrabold text-slate-900 dark:text-white tracking-tight`}>
                      {currentSlide.title}
                    </h2>
                    {currentSlide.speakerNotes && (
                      <button
                        type="button"
                        onClick={() => setShowNotes((prev) => !prev)}
                        className={`px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white ${isStrict18To22 ? 'text-[18px]' : 'text-xs sm:text-sm'} font-semibold transition-colors cursor-pointer`}
                      >
                        {showNotes ? 'Hide Answers' : 'Reveal Answers'}
                      </button>
                    )}
                  </div>
                  <div className="p-4 sm:p-5 rounded-2xl bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200/40 dark:border-slate-800/30 space-y-3 shadow-sm text-left">
                    {currentSlide.bullets.map((q, qIdx) => (
                      <div key={qIdx} className={`p-3.5 sm:p-4 bg-white dark:bg-slate-950 rounded-xl border border-slate-200/60 dark:border-slate-800/60 ${isStrict18To22 ? 'text-[19px]' : 'text-base sm:text-lg md:text-[22px]'} text-slate-900 dark:text-slate-100 leading-relaxed`}>
                        <FormattedMathText text={q} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* 9. Misconceptions Slide */}
              {currentSlide.type === 'misconceptions' && currentSlide.bullets && (
                <div className="space-y-4 md:space-y-5 max-w-6xl mx-auto my-auto w-full">
                  <h2 className={`${isStrict18To22 ? 'text-[22px]' : 'text-xl sm:text-3xl md:text-5xl'} font-extrabold text-slate-900 dark:text-white border-b pb-2.5 md:pb-3 border-slate-200/50 dark:border-slate-800/40 tracking-tight`}>
                    {currentSlide.title}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                    {currentSlide.bullets.map((b, i) => {
                      let heading = `Point ${i + 1}`;
                      let body = b;
                      const colonBoldIdx = b.indexOf(':** ');
                      const colonSpaceIdx = b.indexOf(': ');
                      if (colonBoldIdx >= 0) {
                        heading = b.slice(0, colonBoldIdx + 3).trim();
                        body = b.slice(colonBoldIdx + 4).trim();
                      } else if (colonSpaceIdx >= 0) {
                        heading = b.slice(0, colonSpaceIdx).trim();
                        body = b.slice(colonSpaceIdx + 2).trim();
                      } else if (b.includes(':')) {
                        const idx = b.indexOf(':');
                        heading = b.slice(0, idx).trim();
                        body = b.slice(idx + 1).trim();
                      }
                      return (
                        <div key={i} className="p-4 sm:p-5 rounded-2xl bg-slate-50/70 dark:bg-slate-900/60 border border-slate-200/40 dark:border-slate-800/30 space-y-2 shadow-sm">
                          <div className={`font-bold text-rose-600 dark:text-rose-400 ${isStrict18To22 ? 'text-[20px]' : 'text-lg sm:text-xl md:text-[24px]'}`}>
                            <FormattedMathText text={heading} />
                          </div>
                          <div className={`text-slate-700 dark:text-slate-200 ${isStrict18To22 ? 'text-[18px]' : 'text-base sm:text-lg md:text-[24px]'} leading-relaxed`}>
                            <FormattedMathText text={body} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 10. Review Formula Sheet */}
              {currentSlide.type === 'review' && currentSlide.bullets && (
                <div className="space-y-4 md:space-y-5 max-w-6xl mx-auto my-auto w-full">
                  <h2 className={`${isStrict18To22 ? 'text-[22px]' : 'text-xl sm:text-3xl md:text-5xl'} font-extrabold text-slate-900 dark:text-white border-b pb-2.5 md:pb-3 border-slate-200/50 dark:border-slate-800/40 tracking-tight`}>
                    {currentSlide.title}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
                    {currentSlide.bullets.map((formula, i) => {
                      let name = `Item ${i + 1}`;
                      let math = formula;
                      const colonBoldIdx = formula.indexOf(':** ');
                      const colonSpaceIdx = formula.indexOf(': ');
                      if (colonBoldIdx >= 0) {
                        name = formula.slice(0, colonBoldIdx + 3).trim();
                        math = formula.slice(colonBoldIdx + 4).trim();
                      } else if (colonSpaceIdx >= 0) {
                        name = formula.slice(0, colonSpaceIdx).trim();
                        math = formula.slice(colonSpaceIdx + 2).trim();
                      } else if (formula.includes(':')) {
                        const idx = formula.indexOf(':');
                        name = formula.slice(0, idx).trim();
                        math = formula.slice(idx + 1).trim();
                      }
                      const hasMath = Boolean(math && (math.includes('$') || math.includes('\\')));
                      return (
                        <div key={i} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col justify-between shadow-sm overflow-hidden">
                          <span className={`font-bold ${isStrict18To22 ? 'text-[19px]' : 'text-base sm:text-lg md:text-xl'} text-slate-800 dark:text-slate-200 border-b pb-2 border-slate-100 dark:border-slate-800`}>
                            <FormattedMathText text={name} />
                          </span>
                          <div className={`py-2 ${isStrict18To22 ? 'text-[19px]' : 'text-base sm:text-lg md:text-2xl'} text-indigo-600 dark:text-cyan-400 font-serif text-center overflow-x-auto max-w-full scrollbar-thin`}>
                            <FormattedMathText text={hasMath ? (math.includes('$') ? math : `$$${math}$$`) : math || ''} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* 11B. Dedicated Interactive Physics Simulation Slide (Unit IV) */}
              {currentSlide.type === 'simulation' && currentSlide.interactiveLabRef?.startsWith('u4_') && (
                <div className="space-y-2.5 md:space-y-3 max-w-7xl mx-auto my-auto w-full">
                  <div className="border-b pb-2 border-slate-200/50 dark:border-slate-800/40 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                    <div>
                      <span className={`${isStrict18To22 ? 'text-[18px]' : 'text-xs'} font-mono font-bold tracking-widest text-teal-600 dark:text-cyan-400 uppercase`}>
                        {currentSlide.sectionTag || 'Interactive Simulation'}
                      </span>
                      <h2 className={`${isStrict18To22 ? 'text-[22px]' : 'text-xl sm:text-2xl md:text-3xl'} font-extrabold text-slate-900 dark:text-white tracking-tight mt-0.5`}>
                        {currentSlide.title}
                      </h2>
                    </div>
                    {currentSlide.subtitle && (
                      <p className={`${isStrict18To22 ? 'text-[18px]' : 'text-xs sm:text-sm'} text-slate-600 dark:text-slate-300 max-w-xl`}>
                        <FormattedMathText text={currentSlide.subtitle} />
                      </p>
                    )}
                  </div>

                  <Unit4InteractiveSims
                    key={currentSlide.interactiveLabRef}
                    simType={currentSlide.interactiveLabRef.replace('u4_', '') as Unit4SimType}
                  />

                  {currentSlide.takeaway && (
                    <div className={`p-2.5 sm:p-3 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/60 ${isStrict18To22 ? 'text-[18px]' : 'text-xs sm:text-sm md:text-base'} text-indigo-950 dark:text-indigo-200 flex items-start gap-2`}>
                      <strong className="text-indigo-600 dark:text-indigo-400 shrink-0 font-bold">Key Insight:</strong>
                      <FormattedMathText text={currentSlide.takeaway} />
                    </div>
                  )}
                </div>
              )}

              {/* Embedded Lightweight DSP Interactive Demo for Chapter 2 Slides */}
              {currentSlide.type !== 'simulation' && currentSlide.interactiveLabRef && currentSlide.interactiveLabRef.startsWith('dsp_') && (
                <div className="max-w-6xl mx-auto w-full mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800/60">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs sm:text-sm font-bold text-indigo-700 dark:text-cyan-400">
                      Interactive Simulation Lab ({currentSlide.interactiveLabRef.replace('dsp_', '').toUpperCase()})
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowEmbeddedDemo((prev) => !prev)}
                      className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {showEmbeddedDemo ? 'Hide Interactive Demo' : 'Launch Interactive Demo'}
                    </button>
                  </div>
                  {showEmbeddedDemo && (
                    <DspInteractiveDemos
                      key={currentSlide.interactiveLabRef}
                      initialDemo={currentSlide.interactiveLabRef.replace('dsp_', '') as DspDemoTab}
                      compact={true}
                      hideTabs={true}
                    />
                  )}
                </div>
              )}

              {/* Embedded Inline Unit IV Simulation Toggle for Concept/Formula Slides */}
              {currentSlide.type !== 'simulation' && currentSlide.interactiveLabRef && currentSlide.interactiveLabRef.startsWith('u4_') && (
                <div className="max-w-6xl mx-auto w-full mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-800/60">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className={`${isStrict18To22 ? 'text-[18px]' : 'text-xs sm:text-sm'} font-bold text-teal-700 dark:text-cyan-400`}>
                      Interactive Simulation Lab
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowEmbeddedDemo((prev) => !prev)}
                      className={`px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-500 text-white ${isStrict18To22 ? 'text-[18px]' : 'text-xs'} font-semibold transition-colors cursor-pointer`}
                    >
                      {showEmbeddedDemo ? 'Hide Interactive Simulation' : 'Launch Interactive Simulation'}
                    </button>
                  </div>
                  {showEmbeddedDemo && (
                    <Unit4InteractiveSims
                      key={currentSlide.interactiveLabRef}
                      simType={currentSlide.interactiveLabRef.replace('u4_', '') as Unit4SimType}
                      compact={true}
                    />
                  )}
                </div>
              )}
            </div>

            {/* REVEAL.JS FOOTER STRIP (Hidden in fullscreen so slide covers entire window) */}
            {!isFullscreen && (
              <div className={`px-3 sm:px-6 py-2 md:py-2.5 border-t ${isStrict18To22 ? 'text-[18px]' : 'text-[11px] sm:text-xs'} flex items-center justify-between gap-2 select-none ${
                isDarkMode ? 'bg-slate-950/80 border-slate-800 text-slate-400' : 'bg-slate-50 border-slate-200 text-slate-600'
              }`}>
                <span className="truncate max-w-[70%] sm:max-w-md font-medium">
                  {chapter.unitNumber}: {chapter.shortTitle || chapter.title} · Er. Saroj Chalise
                </span>
                <div className="flex items-center gap-4 shrink-0">
                  <span className={`font-mono ${isStrict18To22 ? 'text-[18px]' : 'text-[11px] sm:text-xs'} font-semibold`}>
                    {currentSlideIndex + 1} / {totalSlides}
                  </span>
                </div>
              </div>
            )}

            {/* Progress bar line along absolute bottom edge */}
            <div className={`w-full ${isFullscreen ? 'h-0.5' : 'h-1'} bg-slate-200/50 dark:bg-slate-800/50`}>
              <div
                className="h-full bg-blue-600 transition-all duration-200"
                style={{ width: `${((currentSlideIndex + 1) / totalSlides) * 100}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Slide Navigation Bottom Bar (Hidden in fullscreen) */}
      {!isFullscreen && (
        <div className={`px-3 sm:px-6 py-2.5 md:py-3 border-t flex items-center justify-between gap-2.5 sm:gap-4 ${
          isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'
        }`}>
          <button
            onClick={() => setCurrentSlideIndex((p) => Math.max(p - 1, 0))}
            disabled={currentSlideIndex === 0}
            className={`min-h-[44px] md:min-h-0 flex items-center gap-1 px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors shrink-0 disabled:opacity-40 disabled:cursor-not-allowed ${
              isDarkMode ? 'bg-slate-800 hover:bg-slate-700 text-slate-200' : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="hidden xs:inline sm:inline">Previous</span>
            <span className="xs:hidden sm:hidden">Prev</span>
          </button>

          {/* Progress Slider (touch-friendly on mobile & desktop) */}
          <div className="flex flex-1 sm:flex-none sm:w-1/3 items-center gap-2 md:gap-3 min-w-0">
            <input
              type="range"
              min={0}
              max={totalSlides - 1}
              value={currentSlideIndex}
              onChange={(e) => setCurrentSlideIndex(Number(e.target.value))}
              aria-label="Slide progress slider"
              className="w-full accent-blue-600 h-2 md:h-1.5 rounded cursor-pointer"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setCurrentSlideIndex((p) => Math.min(p + 1, totalSlides - 1))}
              disabled={currentSlideIndex === totalSlides - 1}
              className="min-h-[44px] md:min-h-0 flex items-center gap-1 px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium bg-blue-600 text-white hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Keyboard shortcut hint (desktop only, preserves desktop layout slot) */}
          <div className="text-xs text-slate-400 hidden md:flex items-center gap-3">
            <span>Navigate with <kbd className="px-1.5 py-0.5 rounded border text-[11px] font-mono">←</kbd> <kbd className="px-1.5 py-0.5 rounded border text-[11px] font-mono">→</kbd> or <kbd className="px-1.5 py-0.5 rounded border text-[11px] font-mono">Space</kbd></span>
          </div>
        </div>
      )}

      {/* Speaker Notes Drawer (Reveal.js <aside class="notes"> console, hidden in fullscreen) */}
      {showNotes && !presenterMode && !isFullscreen && (
        <div className="border-t border-amber-500/30 bg-amber-50 dark:bg-amber-950/20 p-3.5 sm:p-4 sm:px-6 flex items-start gap-2.5 sm:gap-3">
          <BookOpen className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 shrink-0" />
          <div className="flex-1 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 flex-wrap">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                  Presenter Speaker Notes
                </h4>
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-amber-200 dark:bg-amber-900 text-amber-900 dark:text-amber-200">
                  Private to Instructor
                </span>
              </div>
              <button
                onClick={() => setShowNotes(false)}
                className="min-h-[36px] md:min-h-0 px-2 text-xs text-slate-500 hover:text-slate-700 dark:hover:text-slate-200"
              >
                Close
              </button>
            </div>
            <div className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
              <FormattedMathText text={currentSlide.speakerNotes} />
            </div>
          </div>
        </div>
      )}

      {/* Fullscreen SVG Diagram Zoom Lightbox */}
      {isSvgZoomed && svgToRender && (
        <div
          onClick={() => setIsSvgZoomed(false)}
          className="fixed inset-0 z-50 bg-slate-900/85 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-6 cursor-zoom-out"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[96vw] md:max-w-[95vw] max-h-[94vh] bg-white rounded-2xl border border-slate-200 shadow-2xl p-3 sm:p-5 flex flex-col gap-2.5 sm:gap-3 cursor-default"
          >
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-2">
              <h4 className="font-bold text-slate-900 text-sm sm:text-xl truncate">
                {currentSlide.title}
              </h4>
              <button
                type="button"
                onClick={() => setIsSvgZoomed(false)}
                className="min-h-[40px] min-w-[40px] flex items-center justify-center p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                aria-label="Close zoomed diagram"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div
              role="img"
              aria-label={currentFigure?.title || currentSlide.figureCaption || currentSlide.title}
              className="w-full aspect-[16/9] max-h-[82vh] flex items-center justify-center bg-white rounded-xl overflow-auto [&>svg]:w-full [&>svg]:h-full [&>svg]:object-contain"
              dangerouslySetInnerHTML={{ __html: svgToRender }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
