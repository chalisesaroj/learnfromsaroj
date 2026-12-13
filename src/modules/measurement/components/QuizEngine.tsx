import React, { useState, useMemo, useEffect } from 'react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Tooltip
} from 'recharts';
import { ArrowUp, ArrowDown, HelpCircle, RotateCcw, CheckCircle2, XCircle, X } from 'lucide-react';
import { ObjectiveId, Q } from '../types';
import { getQuizQuestions } from '../data/quizzes';
import { MeasurementFigure } from '../figures/MeasurementFigures';

const STORAGE_KEY = 'unit4_measurement_quiz_progress_v1';

interface QuizResultMap {
  [questionId: string]: { correct: boolean; obj: ObjectiveId };
}

export const QuizEngine: React.FC<{
  quizId: string;
  onClose?: () => void;
}> = ({ quizId, onClose }) => {
  const baseQuestions = useMemo(() => getQuizQuestions(quizId), [quizId]);
  const [retryWrongOnly, setRetryWrongOnly] = useState(false);

  const [savedResults, setSavedResults] = useState<QuizResultMap>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedResults));
    } catch {
      // Ignore storage quota issues
    }
  }, [savedResults]);

  const activeQuestions = useMemo(() => {
    if (!retryWrongOnly) return baseQuestions;
    const wrong = baseQuestions.filter((q) => savedResults[q.id] && !savedResults[q.id].correct);
    return wrong.length > 0 ? wrong : baseQuestions;
  }, [baseQuestions, retryWrongOnly, savedResults]);

  const [qIdx, setQIdx] = useState(0);
  const currentQ: Q | undefined = activeQuestions[qIdx] || activeQuestions[0];

  const [numInput, setNumInput] = useState('');
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [orderList, setOrderList] = useState<string[]>([]);
  const [matchMap, setMatchMap] = useState<Record<string, string>>({});
  const [showHint, setShowHint] = useState(false);
  const [submitted, setSubmitted] = useState<{
    correct: boolean;
    message: string;
  } | null>(null);

  // Reset per-question interaction state cleanly when question changes
  useEffect(() => {
    if (!currentQ) return;
    setNumInput('');
    setSelectedOpt(null);
    setShowHint(false);
    setSubmitted(null);
    if (currentQ.type === 'order' && currentQ.options) {
      // Deterministic reversed/rotated starting order so student actively arranges steps
      const opts = [...currentQ.options];
      const rotated = [...opts.slice(2), opts[0], opts[1]].filter(Boolean);
      setOrderList(rotated.length === opts.length ? rotated : opts.reverse());
    } else {
      setOrderList([]);
    }
    if (currentQ.type === 'match' && currentQ.pairs) {
      const init: Record<string, string> = {};
      currentQ.pairs.forEach((p) => {
        init[p.left] = '';
      });
      setMatchMap(init);
    } else {
      setMatchMap({});
    }
  }, [currentQ]);

  const recordOutcome = (q: Q, isCorrect: boolean) => {
    setSavedResults((prev) => ({
      ...prev,
      [q.id]: { correct: isCorrect, obj: q.obj }
    }));
    setSubmitted({
      correct: isCorrect,
      message: isCorrect ? 'Correct!' : 'Not quite — review the worked solution below.'
    });
  };

  const handleSubmit = (overrideValue?: string | boolean) => {
    if (!currentQ) return;

    if (currentQ.type === 'mcq' || currentQ.type === 'label') {
      const val = typeof overrideValue === 'string' ? overrideValue : selectedOpt;
      if (!val) return;
      setSelectedOpt(val);
      recordOutcome(currentQ, val === String(currentQ.answer));
    } else if (currentQ.type === 'tf') {
      const val = typeof overrideValue === 'boolean' ? overrideValue : selectedOpt === 'true';
      setSelectedOpt(String(val));
      recordOutcome(currentQ, val === Boolean(currentQ.answer));
    } else if (currentQ.type === 'num') {
      const parsed = parseFloat(numInput);
      if (Number.isNaN(parsed)) return;
      const expected = Number(currentQ.answer);
      const tol = currentQ.tol ?? Math.max(0.05, Math.abs(expected) * 0.02);
      const isOk = Math.abs(parsed - expected) <= tol;
      recordOutcome(currentQ, isOk);
    } else if (currentQ.type === 'order') {
      const expected = currentQ.answer as string[];
      const isOk =
        orderList.length === expected.length &&
        orderList.every((item, i) => item === expected[i]);
      recordOutcome(currentQ, isOk);
    } else if (currentQ.type === 'match') {
      const expected = currentQ.answer as Record<string, string>;
      const isOk = Object.keys(expected).every((k) => matchMap[k] === expected[k]);
      recordOutcome(currentQ, isOk);
    }
  };

  const moveOrderItem = (idx: number, dir: -1 | 1) => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= orderList.length) return;
    const copy = [...orderList];
    const [item] = copy.splice(idx, 1);
    copy.splice(nextIdx, 0, item);
    setOrderList(copy);
  };

  const radarData = useMemo(() => {
    const objs: ObjectiveId[] = ['O1', 'O2', 'O3', 'O4', 'O5'];
    return objs.map((o) => {
      const entries = Object.values(savedResults).filter((r) => r.obj === o);
      const correctCount = entries.filter((e) => e.correct).length;
      const score = entries.length > 0 ? Math.round((correctCount / entries.length) * 100) : 0;
      return { objective: o, score, attempted: entries.length };
    });
  }, [savedResults]);

  const wrongCount = baseQuestions.filter(
    (q) => savedResults[q.id] && !savedResults[q.id].correct
  ).length;
  const sessionCorrect = baseQuestions.filter((q) => savedResults[q.id]?.correct).length;

  if (!currentQ) return null;

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 sm:p-6 space-y-5">
      {/* Quiz Header */}
      <div className="flex items-center justify-between gap-3 flex-wrap border-b border-slate-200 dark:border-slate-800 pb-3">
        <div>
          <div className="text-xs font-mono text-teal-600 dark:text-teal-400 font-semibold">
            {quizId === 'quiz-unit4' ? 'End-of-Unit Mixed Assessment (20Q)' : `Topic Quiz (${quizId.replace('quiz-', '')})`}
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            Question {qIdx + 1} of {activeQuestions.length} ·{' '}
            <span className="font-mono text-sm text-slate-500">
              {currentQ.obj} · Difficulty {currentQ.difficulty}/3
            </span>
          </h3>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
            Mastered: {sessionCorrect}/{baseQuestions.length}
          </span>
          {wrongCount > 0 && (
            <button
              type="button"
              onClick={() => {
                setRetryWrongOnly((v) => !v);
                setQIdx(0);
              }}
              className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold whitespace-nowrap ${
                retryWrongOnly
                  ? 'bg-amber-600 text-white border-amber-600'
                  : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200'
              }`}
            >
              {retryWrongOnly ? 'Show All' : `Retry Wrong (${wrongCount})`}
            </button>
          )}
          <button
            type="button"
            onClick={() => setSavedResults({})}
            title="Clear saved quiz progress"
            className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quiz"
              className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Main Question + Objective Radar Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8 space-y-4">
          <div className="text-base sm:text-lg font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
            {currentQ.prompt}
          </div>

          {/* MCQ */}
          {currentQ.type === 'mcq' && currentQ.options && (
            <div className="space-y-2">
              {currentQ.options.map((opt, idx) => {
                const isSelected = selectedOpt === opt;
                const isAnswer = opt === String(currentQ.answer);
                let cls =
                  'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 hover:border-teal-400';
                if (submitted) {
                  if (isAnswer) cls = 'border-emerald-500 bg-emerald-500/15 font-bold';
                  else if (isSelected) cls = 'border-rose-500 bg-rose-500/15';
                } else if (isSelected) {
                  cls = 'border-teal-500 bg-teal-500/10 font-bold';
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => handleSubmit(opt)}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-sm sm:text-base transition-colors flex items-center gap-3 ${cls}`}
                  >
                    <span className="font-mono text-xs font-bold text-slate-500 shrink-0">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* True / False */}
          {currentQ.type === 'tf' && (
            <div className="flex gap-3">
              {[true, false].map((val) => (
                <button
                  key={String(val)}
                  type="button"
                  onClick={() => handleSubmit(val)}
                  className={`flex-1 py-3 rounded-xl border text-sm font-bold transition-colors ${
                    submitted && Boolean(currentQ.answer) === val
                      ? 'border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-300'
                      : selectedOpt === String(val)
                        ? 'border-rose-500 bg-rose-500/15'
                        : 'border-slate-300 dark:border-slate-700 hover:border-teal-400'
                  }`}
                >
                  {val ? 'True' : 'False'}
                </button>
              ))}
            </div>
          )}

          {/* Numeric Back-Calculation */}
          {currentQ.type === 'num' && (
            <div className="flex flex-wrap items-center gap-2.5">
              <input
                type="number"
                step="any"
                value={numInput}
                onChange={(e) => setNumInput(e.target.value)}
                placeholder={`Enter numeric answer (${currentQ.unit || ''})`}
                className="flex-1 min-w-[200px] rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3.5 py-2.5 text-base font-mono tabular-nums text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-400"
              />
              {currentQ.unit && (
                <span className="font-mono text-sm font-semibold text-slate-600 dark:text-slate-300">
                  {currentQ.unit}
                </span>
              )}
              <button
                type="button"
                onClick={() => handleSubmit()}
                className="px-4 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold whitespace-nowrap shrink-0"
              >
                Check Answer
              </button>
            </div>
          )}

          {/* Order the Sequence */}
          {currentQ.type === 'order' && (
            <div className="space-y-2">
              {orderList.map((item, idx) => (
                <div
                  key={item}
                  className="flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950/60 text-sm"
                >
                  <span>
                    <strong className="font-mono text-teal-600 dark:text-teal-400 mr-2">
                      {idx + 1}.
                    </strong>
                    {item}
                  </span>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => moveOrderItem(idx, -1)}
                      disabled={idx === 0}
                      className="p-1 rounded border border-slate-300 dark:border-slate-700 disabled:opacity-30"
                      aria-label="Move step up"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveOrderItem(idx, 1)}
                      disabled={idx === orderList.length - 1}
                      className="p-1 rounded border border-slate-300 dark:border-slate-700 disabled:opacity-30"
                      aria-label="Move step down"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() => handleSubmit()}
                className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold"
              >
                Verify Sequence
              </button>
            </div>
          )}

          {/* Match the Column */}
          {currentQ.type === 'match' && currentQ.pairs && (
            <div className="space-y-2.5">
              {currentQ.pairs.map((p) => (
                <div key={p.left} className="grid grid-cols-1 sm:grid-cols-2 gap-2 items-center">
                  <div className="px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-sm font-semibold">
                    {p.left}
                  </div>
                  <select
                    value={matchMap[p.left] || ''}
                    onChange={(e) => setMatchMap((m) => ({ ...m, [p.left]: e.target.value }))}
                    className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm"
                  >
                    <option value="">Select matching principle...</option>
                    {currentQ.pairs!.map((opt) => (
                      <option key={opt.right} value={opt.right}>
                        {opt.right}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
              <button
                type="button"
                onClick={() => handleSubmit()}
                className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold"
              >
                Check Matches
              </button>
            </div>
          )}

          {/* Figure Label Click */}
          {currentQ.type === 'label' && currentQ.figureId && (
            <div className="space-y-3">
              <MeasurementFigure
                id={currentQ.figureId}
                highlightPart={selectedOpt ? Number(selectedOpt) : null}
                onSelectPart={(n) => handleSubmit(String(n))}
              />
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs text-slate-500">Or select part number:</span>
                {currentQ.options?.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleSubmit(opt)}
                    className={`px-3 py-1 rounded-lg border font-mono text-xs font-bold ${
                      selectedOpt === opt
                        ? 'border-teal-500 bg-teal-600 text-white'
                        : 'border-slate-300 dark:border-slate-700'
                    }`}
                  >
                    Part {opt}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Hint + Feedback + Navigation */}
          <div className="flex items-center justify-between gap-3 flex-wrap pt-2">
            {currentQ.hint && (
              <button
                type="button"
                onClick={() => setShowHint((h) => !h)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>{showHint ? 'Hide Hint' : 'Show Hint'}</span>
              </button>
            )}

            <div className="flex items-center gap-2 ml-auto">
              <button
                type="button"
                disabled={qIdx === 0}
                onClick={() => setQIdx((i) => Math.max(0, i - 1))}
                className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={qIdx >= activeQuestions.length - 1}
                onClick={() => setQIdx((i) => Math.min(activeQuestions.length - 1, i + 1))}
                className="px-3.5 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs font-semibold disabled:opacity-40"
              >
                Next Question
              </button>
            </div>
          </div>

          {showHint && currentQ.hint && (
            <div className="rounded-xl border border-amber-300/70 dark:border-amber-500/40 bg-amber-50/70 dark:bg-amber-950/30 p-3 text-xs sm:text-sm text-amber-900 dark:text-amber-200">
              <strong>Hint:</strong> {currentQ.hint}
            </div>
          )}

          {submitted && (
            <div
              className={`rounded-xl border p-3.5 space-y-1.5 text-sm ${
                submitted.correct
                  ? 'border-emerald-400/60 bg-emerald-50/80 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-100'
                  : 'border-rose-400/60 bg-rose-50/80 dark:bg-rose-950/30 text-rose-900 dark:text-rose-100'
              }`}
            >
              <div className="flex items-center gap-2 font-bold">
                {submitted.correct ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                )}
                <span>
                  {submitted.message} (Answer:{' '}
                  <span className="font-mono">
                    {Array.isArray(currentQ.answer)
                      ? currentQ.answer.join(' → ')
                      : typeof currentQ.answer === 'object'
                        ? 'See explanation'
                        : `${currentQ.answer}${currentQ.unit ? ' ' + currentQ.unit : ''}`}
                  </span>
                  )
                </span>
              </div>
              <p className="text-xs sm:text-sm opacity-90">{currentQ.explain}</p>
            </div>
          )}
        </div>

        {/* Right: Objective Radar Chart (O1 to O5) */}
        <div className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-3.5 space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300">
            Mastery by Objective (O1–O5)
          </div>
          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#475569" strokeOpacity={0.35} />
                <PolarAngleAxis dataKey="objective" tick={{ fill: '#94A3B8', fontSize: 12 }} />
                <PolarRadiusAxis domain={[0, 100]} tick={false} axisLine={false} />
                <Tooltip />
                <Radar
                  name="Score %"
                  dataKey="score"
                  stroke="#2DD4BF"
                  fill="#2DD4BF"
                  fillOpacity={0.3}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-5 gap-1 text-center text-[11px] font-mono tabular-nums text-slate-600 dark:text-slate-400">
            {radarData.map((r) => (
              <div key={r.objective}>
                <div className="font-bold text-slate-900 dark:text-slate-200">{r.objective}</div>
                <div>{r.score}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
