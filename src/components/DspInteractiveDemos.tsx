import React, { useState, useMemo } from 'react';
import { Activity, Sliders, Cpu, Waves } from 'lucide-react';

export type DspDemoTab = 'sampling' | 'quantization' | 'fft';
export type WindowType = 'rectangular' | 'hann' | 'hamming' | 'blackman';

interface DspInteractiveDemosProps {
  initialDemo?: DspDemoTab;
  compact?: boolean;
  hideTabs?: boolean;
}

function computeRadix2FftMagnitudes(
  samples: number[],
  windowType: WindowType
): { freqs: number[]; mags: number[]; magsDb: number[]; windowVals: number[] } {
  const N = samples.length;
  const windowVals: number[] = new Array(N);
  let winSum = 0;

  for (let n = 0; n < N; n++) {
    let w = 1.0;
    const ratio = (2 * Math.PI * n) / (N - 1);
    if (windowType === 'hann') {
      w = 0.5 * (1 - Math.cos(ratio));
    } else if (windowType === 'hamming') {
      w = 0.54 - 0.46 * Math.cos(ratio);
    } else if (windowType === 'blackman') {
      w = 0.42 - 0.5 * Math.cos(ratio) + 0.08 * Math.cos(2 * ratio);
    }
    windowVals[n] = w;
    winSum += w;
  }

  const re = new Array(N).fill(0);
  const im = new Array(N).fill(0);
  for (let n = 0; n < N; n++) {
    re[n] = samples[n] * windowVals[n];
  }

  // Bit-reversal permutation
  let j = 0;
  for (let i = 0; i < N; i++) {
    if (i < j) {
      [re[i], re[j]] = [re[j], re[i]];
      [im[i], im[j]] = [im[j], im[i]];
    }
    let m = N >> 1;
    while (m >= 1 && j >= m) {
      j -= m;
      m >>= 1;
    }
    j += m;
  }

  // Cooley-Tukey iterative radix-2 DIT FFT
  for (let size = 2; size <= N; size <<= 1) {
    const half = size >> 1;
    const stepAngle = (-2 * Math.PI) / size;
    for (let i = 0; i < N; i += size) {
      for (let k = 0; k < half; k++) {
        const angle = stepAngle * k;
        const wr = Math.cos(angle);
        const wi = Math.sin(angle);
        const idx1 = i + k;
        const idx2 = idx1 + half;
        const tr = wr * re[idx2] - wi * im[idx2];
        const ti = wr * im[idx2] + wi * re[idx2];
        re[idx2] = re[idx1] - tr;
        im[idx2] = im[idx1] - ti;
        re[idx1] += tr;
        im[idx1] += ti;
      }
    }
  }

  const halfBins = N / 2;
  const freqs: number[] = [];
  const mags: number[] = [];
  const magsDb: number[] = [];
  const normFactor = winSum > 0 ? 2 / winSum : 2 / N;

  for (let k = 0; k <= halfBins; k++) {
    const mag = Math.sqrt(re[k] * re[k] + im[k] * im[k]) * (k === 0 || k === halfBins ? normFactor / 2 : normFactor);
    freqs.push(k);
    mags.push(mag);
    magsDb.push(20 * Math.log10(Math.max(mag, 1e-4)));
  }

  return { freqs, mags, magsDb, windowVals };
}

export const DspInteractiveDemos: React.FC<DspInteractiveDemosProps> = ({
  initialDemo = 'sampling',
  compact = false,
  hideTabs = false
}) => {
  const [activeDemo, setActiveDemo] = useState<DspDemoTab>(initialDemo);

  // 1. Sampling & Aliasing State
  const [sigFreq, setSigFreq] = useState<number>(700);
  const [sampleRate, setSampleRate] = useState<number>(1000);

  // 2. Quantization State
  const [qBits, setQBits] = useState<number>(12);
  const [qVfsr, setQVfsr] = useState<number>(5.0);

  // 3. DFT / FFT + Windowing State
  const [f1, setF1] = useState<number>(50);
  const [f2, setF2] = useState<number>(120);
  const [winType, setWinType] = useState<WindowType>('hann');
  const [useDbScale, setUseDbScale] = useState<boolean>(false);

  // --- Sampling Calculations ---
  const samplingData = useMemo(() => {
    const fNyq = sampleRate / 2;
    const isAliased = sigFreq > fNyq;
    const k = Math.round(sigFreq / sampleRate);
    const fAlias = Math.abs(sigFreq - k * sampleRate);
    const phaseFlip = sigFreq - k * sampleRate < 0;

    // 10 ms time window for crisp waveform visibility
    const tWindow = 0.01;
    const contPoints: { t: number; y: number }[] = [];
    const aliasPoints: { t: number; y: number }[] = [];
    const sampleDots: { t: number; y: number }[] = [];

    for (let i = 0; i <= 240; i++) {
      const t = (i / 240) * tWindow;
      contPoints.push({ t, y: Math.sin(2 * Math.PI * sigFreq * t) });
      const sign = phaseFlip ? -1 : 1;
      aliasPoints.push({ t, y: sign * Math.sin(2 * Math.PI * fAlias * t) });
    }

    const numSamples = Math.floor(tWindow * sampleRate) + 1;
    for (let n = 0; n < Math.min(numSamples, 80); n++) {
      const t = n / sampleRate;
      if (t <= tWindow + 1e-9) {
        sampleDots.push({ t, y: Math.sin(2 * Math.PI * sigFreq * t) });
      }
    }

    return {
      fNyq,
      isAliased,
      fAlias,
      tWindow,
      contPoints,
      aliasPoints,
      sampleDots
    };
  }, [sigFreq, sampleRate]);

  // --- Quantization Calculations ---
  const quantData = useMemo(() => {
    const levels = Math.pow(2, qBits);
    const stepV = qVfsr / levels;
    const sigmaQ = stepV / Math.sqrt(12);
    const snrDb = 6.02 * qBits + 1.76;

    const pts: { t: number; vIn: number; vQ: number; err: number }[] = [];
    for (let i = 0; i <= 140; i++) {
      const t = i / 140;
      const vIn = (qVfsr / 2) * (1 + Math.sin(2 * Math.PI * 1.5 * t));
      const code = Math.min(levels - 1, Math.max(0, Math.floor(vIn / stepV)));
      const vQ = Math.min(qVfsr, (code + 0.5) * stepV);
      pts.push({ t, vIn, vQ, err: vQ - vIn });
    }

    return { levels, stepV, sigmaQ, snrDb, pts };
  }, [qBits, qVfsr]);

  // --- FFT Calculations (fs = 512 Hz, N = 128 => df = 4 Hz) ---
  const fftData = useMemo(() => {
    const fs = 512;
    const N = 128;
    const df = fs / N; // 4 Hz
    const timeSamples: number[] = [];
    for (let n = 0; n < N; n++) {
      const t = n / fs;
      timeSamples.push(1.0 * Math.sin(2 * Math.PI * f1 * t) + 0.5 * Math.sin(2 * Math.PI * f2 * t));
    }

    const { freqs, mags, magsDb, windowVals } = computeRadix2FftMagnitudes(timeSamples, winType);
    const hzAxis = freqs.map((k) => k * df);

    return { fs, N, df, timeSamples, hzAxis, mags, magsDb, windowVals };
  }, [f1, f2, winType]);

  return (
    <div className={`rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm ${compact ? 'p-3 sm:p-4 space-y-3' : 'p-4 sm:p-6 space-y-5'}`}>
      {!hideTabs && (
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Activity className="w-4 h-4 text-indigo-600 dark:text-cyan-400" />
            <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
              Unit II Interactive DSP Workbench
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setActiveDemo('sampling')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                activeDemo === 'sampling'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-700'
              }`}
            >
              Sampling &amp; Aliasing
            </button>
            <button
              type="button"
              onClick={() => setActiveDemo('quantization')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                activeDemo === 'quantization'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-700'
              }`}
            >
              ADC Quantization
            </button>
            <button
              type="button"
              onClick={() => setActiveDemo('fft')}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                activeDemo === 'fft'
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-700'
              }`}
            >
              DFT / FFT &amp; Windows
            </button>
          </div>
        </div>
      )}

      {/* ==================== DEMO 1: SAMPLING & ALIASING ==================== */}
      {activeDemo === 'sampling' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-4 space-y-3.5 text-left">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                <Waves className="w-4 h-4 text-indigo-600" />
                <span>Sampling &amp; Aliasing Explorer</span>
              </h4>
              <button
                type="button"
                onClick={() => {
                  setSigFreq(700);
                  setSampleRate(1000);
                }}
                className="px-2 py-1 rounded text-[11px] font-semibold bg-amber-100 text-amber-800 hover:bg-amber-200 transition-colors"
              >
                700 @ 1000 Hz
              </button>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-700 dark:text-slate-300">Signal Frequency (f₀):</span>
                <span className="font-mono font-bold text-indigo-600 dark:text-cyan-400">{sigFreq} Hz</span>
              </div>
              <input
                type="range"
                min={50}
                max={2000}
                step={25}
                value={sigFreq}
                onChange={(e) => setSigFreq(Number(e.target.value))}
                className="w-full accent-indigo-600 h-1.5 bg-slate-200 rounded cursor-pointer"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-700 dark:text-slate-300">Sampling Rate (fₛ):</span>
                <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">{sampleRate} Hz</span>
              </div>
              <input
                type="range"
                min={200}
                max={3000}
                step={50}
                value={sampleRate}
                onChange={(e) => setSampleRate(Number(e.target.value))}
                className="w-full accent-emerald-600 h-1.5 bg-slate-200 rounded cursor-pointer"
              />
            </div>

            <div className={`p-3 rounded-xl border text-xs space-y-1 ${
              samplingData.isAliased
                ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800 text-rose-900 dark:text-rose-200'
                : 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200'
            }`}>
              <div className="font-bold">
                {samplingData.isAliased ? 'ALIASING DETECTED (f₀ > fₛ / 2)' : 'NYQUIST SAFE (fₛ ≥ 2·f₀)'}
              </div>
              <div className="font-mono">
                Nyquist Limit fₛ/2 = {samplingData.fNyq.toFixed(0)} Hz
              </div>
              <div className="font-mono font-bold">
                Apparent Frequency fₐ = {samplingData.fAlias.toFixed(0)} Hz
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] mb-2 text-slate-600 dark:text-slate-300">
              <span className="font-semibold">Time Window: 0 to 10 ms</span>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-sky-600 inline-block" /> True {sigFreq} Hz</span>
                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500 inline-block" /> ADC Samples</span>
                <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-rose-600 inline-block" /> Perceived {samplingData.fAlias} Hz</span>
              </div>
            </div>

            <svg viewBox="0 0 600 180" className="w-full h-44 sm:h-52 bg-white rounded-lg border border-slate-200" fontFamily="'Times New Roman', serif">
              <line x1="40" y1="90" x2="580" y2="90" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4,3" />
              <line x1="40" y1="15" x2="40" y2="165" stroke="#94a3b8" strokeWidth="1.2" />

              <path
                d={samplingData.contPoints.reduce((acc, p, idx) => {
                  const x = 40 + (p.t / samplingData.tWindow) * 535;
                  const y = 90 - p.y * 62;
                  return `${acc} ${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                }, '')}
                fill="none"
                stroke="#0284c7"
                strokeWidth="1.8"
                strokeDasharray="4,3"
                opacity="0.7"
              />

              <path
                d={samplingData.aliasPoints.reduce((acc, p, idx) => {
                  const x = 40 + (p.t / samplingData.tWindow) * 535;
                  const y = 90 - p.y * 62;
                  return `${acc} ${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                }, '')}
                fill="none"
                stroke={samplingData.isAliased ? '#e11d48' : '#059669'}
                strokeWidth="2.4"
              />

              {samplingData.sampleDots.map((d, idx) => {
                const x = 40 + (d.t / samplingData.tWindow) * 535;
                const y = 90 - d.y * 62;
                return (
                  <g key={idx}>
                    <line x1={x} y1="90" x2={x} y2={y} stroke="#f59e0b" strokeWidth="1.1" opacity="0.6" />
                    <circle cx={x} cy={y} r="3.6" fill="#d97706" stroke="#ffffff" strokeWidth="1" />
                  </g>
                );
              })}

              <text x="34" y="28" fontSize="11" fill="#334155" textAnchor="end">+1 V</text>
              <text x="34" y="94" fontSize="11" fill="#334155" textAnchor="end">0 V</text>
              <text x="34" y="160" fontSize="11" fill="#334155" textAnchor="end">-1 V</text>
              <text x="575" y="172" fontSize="11" fill="#334155" textAnchor="end">Time (0–10 ms) →</text>
            </svg>
          </div>
        </div>
      )}

      {/* ==================== DEMO 2: QUANTIZATION ==================== */}
      {activeDemo === 'quantization' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-4 space-y-3 text-left">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-cyan-600" />
              <span>ADC Quantization Explorer</span>
            </h4>

            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-700 dark:text-slate-300">ADC Bits (N):</span>
                <span className="font-mono font-bold text-cyan-700 dark:text-cyan-400">
                  {qBits}-bit ({quantData.levels.toLocaleString()} levels)
                </span>
              </div>
              <input
                type="range"
                min={2}
                max={16}
                step={1}
                value={qBits}
                onChange={(e) => setQBits(Number(e.target.value))}
                className="w-full accent-cyan-600 h-1.5 bg-slate-200 rounded cursor-pointer"
              />
            </div>

            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={() => { setQBits(3); setQVfsr(5.0); }}
                className="px-2 py-1 rounded text-[11px] font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200"
              >
                3-bit Demo
              </button>
              <button
                type="button"
                onClick={() => { setQBits(10); setQVfsr(3.3); }}
                className="px-2 py-1 rounded text-[11px] font-semibold bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200"
              >
                10-bit · 3.3 V
              </button>
              <button
                type="button"
                onClick={() => { setQBits(12); setQVfsr(5.0); }}
                className="px-2 py-1 rounded text-[11px] font-semibold bg-cyan-50 hover:bg-cyan-100 text-cyan-800 border border-cyan-200"
              >
                12-bit · 5 V
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <span className="text-[10px] uppercase text-slate-500 block">Step Size (ΔV)</span>
                <span className="font-mono font-bold text-cyan-700 dark:text-cyan-400">
                  {quantData.stepV < 0.1
                    ? `${(quantData.stepV * 1000).toFixed(2)} mV`
                    : `${quantData.stepV.toFixed(3)} V`}
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                <span className="text-[10px] uppercase text-slate-500 block">Ideal SNR</span>
                <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">
                  {quantData.snrDb.toFixed(2)} dB
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] mb-2 text-slate-600 dark:text-slate-300">
              <span>Range: 0 to {qVfsr.toFixed(1)} V</span>
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-sky-600 inline-block" /> Analog Signal</span>
                <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-amber-600 inline-block" /> Quantized Code</span>
                <span className="flex items-center gap-1"><span className="w-3 h-0.5 bg-rose-600 inline-block" /> Error e_q</span>
              </div>
            </div>

            <svg viewBox="0 0 600 180" className="w-full h-44 sm:h-52 bg-white rounded-lg border border-slate-200" fontFamily="'Times New Roman', serif">
              <line x1="45" y1="15" x2="45" y2="140" stroke="#94a3b8" strokeWidth="1.2" />
              <line x1="45" y1="140" x2="580" y2="140" stroke="#94a3b8" strokeWidth="1.2" />

              <path
                d={quantData.pts.reduce((acc, p, idx) => {
                  const x = 45 + p.t * 530;
                  const y = 135 - (p.vIn / qVfsr) * 115;
                  return `${acc} ${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                }, '')}
                fill="none"
                stroke="#0284c7"
                strokeWidth="2.2"
              />

              <path
                d={quantData.pts.reduce((acc, p, idx) => {
                  const x = 45 + p.t * 530;
                  const y = 135 - (p.vQ / qVfsr) * 115;
                  return `${acc} ${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                }, '')}
                fill="none"
                stroke="#d97706"
                strokeWidth="1.8"
              />

              <line x1="45" y1="162" x2="580" y2="162" stroke="#cbd5e1" strokeWidth="1" />
              <path
                d={quantData.pts.reduce((acc, p, idx) => {
                  const x = 45 + p.t * 530;
                  const norm = p.err / (quantData.stepV || 1);
                  const y = 162 - norm * 14;
                  return `${acc} ${idx === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                }, '')}
                fill="none"
                stroke="#e11d48"
                strokeWidth="1.3"
              />

              <text x="40" y="24" fontSize="11" fill="#334155" textAnchor="end">{qVfsr.toFixed(1)} V</text>
              <text x="40" y="138" fontSize="11" fill="#334155" textAnchor="end">0 V</text>
              <text x="48" y="156" fontSize="10" fill="#be123c" fontWeight="700">Quantization Error (±0.5 ΔV)</text>
            </svg>
          </div>
        </div>
      )}

      {/* ==================== DEMO 3: DFT / FFT + WINDOWING ==================== */}
      {activeDemo === 'fft' && (
        <div className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center text-left">
            <div className="md:col-span-5 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700 dark:text-slate-300">Tone 1 (f₁): {f1} Hz</span>
                <span className="font-semibold text-slate-700 dark:text-slate-300">Tone 2 (f₂): {f2} Hz</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="range"
                  min={12}
                  max={220}
                  step={0.5}
                  value={f1}
                  onChange={(e) => setF1(Number(e.target.value))}
                  className="w-full accent-indigo-600 h-1.5 bg-slate-200 rounded cursor-pointer"
                />
                <input
                  type="range"
                  min={12}
                  max={220}
                  step={0.5}
                  value={f2}
                  onChange={(e) => setF2(Number(e.target.value))}
                  className="w-full accent-rose-600 h-1.5 bg-slate-200 rounded cursor-pointer"
                />
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => { setF1(52); setF2(120); }}
                  className="px-2 py-0.5 rounded text-[11px] font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100"
                >
                  Bin-Aligned (52 &amp; 120 Hz)
                </button>
                <button
                  type="button"
                  onClick={() => { setF1(50); setF2(120); }}
                  className="px-2 py-0.5 rounded text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100"
                >
                  Leaking 50 Hz + 120 Hz
                </button>
              </div>
            </div>

            <div className="md:col-span-7 flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                  <Sliders className="w-3 h-3" /> Window Function
                </span>
                <div className="flex flex-wrap gap-1">
                  {(['rectangular', 'hann', 'hamming', 'blackman'] as WindowType[]).map((w) => (
                    <button
                      key={w}
                      type="button"
                      onClick={() => setWinType(w)}
                      className={`px-2.5 py-1 rounded-md text-xs font-semibold capitalize transition-colors ${
                        winType === w
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                      }`}
                    >
                      {w}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setUseDbScale(!useDbScale)}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors ${
                  useDbScale
                    ? 'bg-cyan-600 text-white border-cyan-600'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-300 dark:border-slate-700'
                }`}
              >
                {useDbScale ? 'Scale: dB' : 'Scale: Linear'}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Time Domain */}
            <div className="bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-2.5">
              <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1 flex justify-between">
                <span>Time Plot (Windowed Signal)</span>
                <span className="font-mono">N = {fftData.N}, fₛ = {fftData.fs} Hz</span>
              </div>
              <svg viewBox="0 0 420 150" className="w-full h-36 bg-white rounded border border-slate-200" fontFamily="'Times New Roman', serif">
                <line x1="30" y1="75" x2="405" y2="75" stroke="#cbd5e1" strokeWidth="1" />
                {/* Window envelope */}
                <path
                  d={fftData.windowVals.reduce((acc, w, n) => {
                    const x = 30 + (n / (fftData.N - 1)) * 370;
                    const y = 75 - w * 55;
                    return `${acc} ${n === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                  }, '')}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="1.5"
                  strokeDasharray="3,3"
                />
                {/* Windowed waveform */}
                <path
                  d={fftData.timeSamples.reduce((acc, s, n) => {
                    const x = 30 + (n / (fftData.N - 1)) * 370;
                    const y = 75 - s * fftData.windowVals[n] * 38;
                    return `${acc} ${n === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
                  }, '')}
                  fill="none"
                  stroke="#0284c7"
                  strokeWidth="1.8"
                />
                <text x="35" y="18" fontSize="10" fill="#b45309">Window Envelope ({winType})</text>
              </svg>
            </div>

            {/* Frequency Spectrum */}
            <div className="bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-2.5">
              <div className="text-[11px] font-semibold text-slate-600 dark:text-slate-300 mb-1 flex justify-between">
                <span>FFT Magnitude Spectrum (Δf = {fftData.df} Hz)</span>
                <span className="font-mono">0 – 256 Hz</span>
              </div>
              <svg viewBox="0 0 420 150" className="w-full h-36 bg-white rounded border border-slate-200" fontFamily="'Times New Roman', serif">
                <line x1="35" y1="130" x2="405" y2="130" stroke="#94a3b8" strokeWidth="1" />
                <line x1="35" y1="15" x2="35" y2="130" stroke="#94a3b8" strokeWidth="1" />

                {fftData.hzAxis.map((hz, k) => {
                  const x = 35 + (hz / 256) * 365;
                  let barH = 0;
                  if (useDbScale) {
                    const dbClamped = Math.max(-80, Math.min(5, fftData.magsDb[k]));
                    barH = ((dbClamped + 80) / 85) * 110;
                  } else {
                    barH = Math.min(110, fftData.mags[k] * 95);
                  }
                  const y = 130 - barH;
                  return (
                    <line
                      key={k}
                      x1={x}
                      y1="130"
                      x2={x}
                      y2={y}
                      stroke="#4f46e5"
                      strokeWidth="3.2"
                    />
                  );
                })}

                <text x="35" y="143" fontSize="10" fill="#334155">0 Hz</text>
                <text x="177" y="143" fontSize="10" fill="#334155" textAnchor="middle">100 Hz</text>
                <text x="320" y="143" fontSize="10" fill="#334155" textAnchor="middle">200 Hz</text>
                <text x="402" y="143" fontSize="10" fill="#334155" textAnchor="end">256 Hz</text>
              </svg>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
