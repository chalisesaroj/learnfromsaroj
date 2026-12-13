import React, { useState, useMemo } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  StepForward,
  HelpCircle,
  Scale,
  Thermometer,
  CheckCircle2,
  XCircle
} from 'lucide-react';
import { MathRenderer } from '../MathRenderer';
import { useAnimationTick } from './useAnimationTick';

interface StageMeta {
  id: number;
  shortLabel: string;
  title: string;
  description: (ctx: {
    loadKg: number;
    forceN: number;
    microstrain: number;
    deltaR: number;
    fracDR: number;
    vOutMv: number;
    vAmpV: number;
    adcCount: number;
    grams: number;
    driftActive: boolean;
  }) => string;
  options: string[];
}

const STAGES: StageMeta[] = [
  {
    id: 1,
    shortLabel: '1. Weight Applied',
    title: 'Weight Applied → Flexure Beam Bends',
    description: ({ loadKg, forceN }) =>
      `${loadKg.toFixed(1)} kg (${forceN.toFixed(1)} N) pushes down on the 50 kg aluminum flexure, bending it elastically in proportion to load.`,
    options: [
      'Weight Applied → Flexure Beam Bends',
      'Full Wheatstone Bridge Out of Balance',
      'HX711 Instrumentation Amp (×128)',
      '24-bit ADC → Arduino Weight Display'
    ]
  },
  {
    id: 2,
    shortLabel: '2. Strain ε Appears',
    title: 'Mechanical Strain (+ε Top, −ε Bottom)',
    description: ({ microstrain }) =>
      `Bending stretches the top foil gauges (+${microstrain.toFixed(0)} με) and squeezes the bottom gauges (−${microstrain.toFixed(0)} με).`,
    options: [
      'Mechanical Strain (+ε Top, −ε Bottom)',
      'Gauge Resistance Changes (R ± ΔR)',
      'Weight Applied → Flexure Beam Bends',
      'HX711 Instrumentation Amp (×128)'
    ]
  },
  {
    id: 3,
    shortLabel: '3. Resistance R ± ΔR',
    title: 'Gauge Resistance Changes (R ± ΔR)',
    description: ({ deltaR, fracDR }) =>
      `With GF = 2.00 and R₀ = 350 Ω, ΔR/R = GF·ε = ${(fracDR * 1000).toFixed(2)}×10⁻³ (ΔR = ±${deltaR.toFixed(3)} Ω).`,
    options: [
      'Gauge Resistance Changes (R ± ΔR)',
      'Mechanical Strain (+ε Top, −ε Bottom)',
      'Full Wheatstone Bridge Out of Balance',
      '24-bit ADC → Arduino Weight Display'
    ]
  },
  {
    id: 4,
    shortLabel: '4. Wheatstone Bridge',
    title: 'Full Wheatstone Bridge (mV Output)',
    description: ({ vOutMv, driftActive }) =>
      `Four active arms convert ΔR into Vout = Vex·GF·ε = ${vOutMv.toFixed(2)} mV (at Vex = 5.0 V, 2 mV/V FS).${
        driftActive ? ' Equal +ΔR_T thermal shifts in all 4 arms cancel cleanly!' : ''
      }`,
    options: [
      'Full Wheatstone Bridge (mV Output)',
      'HX711 Instrumentation Amp (×128)',
      'Weight Applied → Flexure Beam Bends',
      'Gauge Resistance Changes (R ± ΔR)'
    ]
  },
  {
    id: 5,
    shortLabel: '5. HX711 Amp (×128)',
    title: 'HX711 Amplifier (Gain = 128)',
    description: ({ vOutMv, vAmpV }) =>
      `The HX711 programmable gain amplifier boosts ${vOutMv.toFixed(2)} mV × 128 to ${vAmpV.toFixed(3)} V (1.280 V at 50 kg full scale).`,
    options: [
      'HX711 Instrumentation Amp (×128)',
      'Full Wheatstone Bridge (mV Output)',
      '24-bit ADC → Arduino Weight Display',
      'Mechanical Strain (+ε Top, −ε Bottom)'
    ]
  },
  {
    id: 6,
    shortLabel: '6. 24-bit ADC → Arduino',
    title: '24-bit ADC → Arduino → Displayed Mass',
    description: ({ adcCount, grams, loadKg }) =>
      `24-bit ΣΔ ADC digitizes the voltage to ${adcCount.toLocaleString()} counts; Arduino divides by scale factor → ${grams.toLocaleString()} g (${loadKg.toFixed(2)} kg).`,
    options: [
      '24-bit ADC → Arduino → Displayed Mass',
      'HX711 Instrumentation Amp (×128)',
      'Gauge Resistance Changes (R ± ΔR)',
      'Weight Applied → Flexure Beam Bends'
    ]
  }
];

const CHART_TICKS_KG = [0, 10, 20, 30, 40, 50];
const CHART_TICKS_MV = [0, 2.5, 5, 7.5, 10];

export const LoadCellChainSim: React.FC = () => {
  const [loadKg, setLoadKg] = useState<number>(25);
  const [playing, setPlaying] = useState<boolean>(true);
  const [manualStage, setManualStage] = useState<number>(1);
  const [driftActive, setDriftActive] = useState<boolean>(false);

  // Quiz state
  const [quizActive, setQuizActive] = useState<boolean>(false);
  const [quizStageId, setQuizStageId] = useState<number>(4);
  const [quizChoice, setQuizChoice] = useState<string | null>(null);

  const tick = useAnimationTick(playing);

  const safeTick = Number.isFinite(tick) && tick >= 0 ? tick : 0;
  const autoStage = (Math.floor(safeTick / 2.4) % STAGES.length) + 1;
  const activeStage = playing && !quizActive ? autoStage : manualStage;

  // Physical constants & calculations for 50 kg rated full-bridge cell (2 mV/V @ Vex = 5 V)
  const calc = useMemo(() => {
    const maxKg = 50;
    const R0 = 350; // Ohms
    const GF = 2.0;
    const Vex = 5.0; // Volts
    const gain = 128;

    const frac = Math.max(0, Math.min(1, loadKg / maxKg));
    const forceN = loadKg * 9.81;

    // 2 mV/V @ 50 kg => Vout/Vex = 0.002 = GF * eps => eps_FS = 0.001 = 1000 ue
    const microstrain = frac * 1000;
    const eps = microstrain * 1e-6;
    const fracDR = GF * eps; // ΔR/R
    const deltaR = R0 * fracDR;

    // Thermal drift (+25 °C -> ~0.18 Ω equal shift in every gauge) + tiny electrical noise
    const thermalDeltaR = driftActive ? 0.18 : 0;
    const noiseMv = driftActive ? 0.008 * Math.sin(tick * 17.3) + 0.004 * Math.cos(tick * 29.1) : 0;

    // Quarter bridge false error vs Full bridge thermal cancellation
    const quarterBridgeErrorKg = driftActive
      ? (thermalDeltaR / (R0 * GF * 0.001)) * maxKg // ~12.86 kg apparent drift!
      : 0;
    const fullBridgeNoiseKg = driftActive ? (noiseMv / 10) * maxKg : 0;

    const vOutMvIdeal = Vex * GF * eps * 1000; // 0 -> 10.00 mV
    const vOutMv = Math.max(0, vOutMvIdeal + noiseMv);
    const vAmpV = (vOutMv / 1000) * gain; // 0 -> 1.280 V

    // HX711 24-bit bipolar full-scale at gain 128 is ±19.53125 mV -> ±8,388,608 counts
    const adcCount = Math.round((vOutMv / 19.53125) * 8388608);
    const displayedKg = Math.max(0, loadKg + fullBridgeNoiseKg);
    const grams = Math.round(displayedKg * 1000);

    return {
      R0,
      GF,
      Vex,
      gain,
      frac,
      forceN,
      microstrain,
      fracDR,
      deltaR,
      thermalDeltaR,
      quarterBridgeErrorKg,
      fullBridgeNoiseKg,
      vOutMvIdeal,
      vOutMv,
      vAmpV,
      adcCount,
      displayedKg,
      grams
    };
  }, [loadKg, driftActive, tick]);

  const setActiveStage = (next: number) => {
    setManualStage(next);
  };

  const handleStep = () => {
    setPlaying(false);
    setManualStage((activeStage % STAGES.length) + 1);
  };

  const handleReset = () => {
    setLoadKg(25);
    setManualStage(1);
    setDriftActive(false);
    setQuizActive(false);
    setQuizChoice(null);
    setPlaying(true);
  };

  const handleStartQuiz = () => {
    if (quizActive) {
      setQuizActive(false);
      setQuizChoice(null);
      return;
    }
    const nextId = ((activeStage + 1) % STAGES.length) + 1;
    setQuizStageId(nextId);
    setManualStage(nextId);
    setQuizChoice(null);
    setPlaying(false);
    setQuizActive(true);
  };

  const handleNextQuestion = () => {
    const nextId = (quizStageId % STAGES.length) + 1;
    setQuizStageId(nextId);
    setManualStage(nextId);
    setQuizChoice(null);
  };

  const currentStageMeta = STAGES[activeStage - 1] ?? STAGES[0];
  const quizStageMeta = STAGES[quizStageId - 1] ?? STAGES[0];
  const isStageHidden = (stageId: number) => quizActive && stageId === quizStageId;

  // Deflection geometry for Stage 1 flexure beam
  const bendPx = calc.frac * 20;
  const beamEndY = 112 + bendPx;
  const pulsePos = (tick * 0.85) % 1;

  // Stage box helper styles
  const stageBorder = (id: number) =>
    activeStage === id ? '#f59e0b' : '#cbd5e1';
  const stageStrokeW = (id: number) => (activeStage === id ? 3.2 : 1.5);
  const stageFill = (id: number) =>
    activeStage === id ? '#fffbeb' : '#f8fafc';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch w-full">
      {/* LEFT: 6-Stage Interactive Pipeline SVG + Caption */}
      <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3">
        {/* Header Bar */}
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800 flex-wrap">
          <div className="flex items-center gap-2 text-[18px] font-bold text-slate-800 dark:text-slate-100">
            <Scale className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>Load Cell Signal Chain (50 kg · 2 mV/V)</span>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            <button
              type="button"
              onClick={() => {
                if (playing) setManualStage(activeStage);
                setPlaying((p) => !p);
              }}
              className="px-2.5 py-1 rounded-md text-[18px] font-semibold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center gap-1 cursor-pointer hover:border-amber-500"
            >
              {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{playing ? 'Pause' : 'Play'}</span>
            </button>
            <button
              type="button"
              onClick={handleStep}
              className="px-2.5 py-1 rounded-md text-[18px] font-semibold bg-amber-600 hover:bg-amber-500 text-white flex items-center gap-1 cursor-pointer"
            >
              <StepForward className="w-4 h-4" />
              <span>Step</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-2.5 py-1 rounded-md text-[18px] font-semibold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
            <button
              type="button"
              onClick={handleStartQuiz}
              className={`px-2.5 py-1 rounded-md text-[18px] font-semibold border flex items-center gap-1 cursor-pointer transition-colors ${
                quizActive
                  ? 'bg-indigo-600 border-indigo-600 text-white'
                  : 'bg-white dark:bg-slate-900 border-indigo-400 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/40'
              }`}
            >
              <HelpCircle className="w-4 h-4" />
              <span>{quizActive ? 'Exit Quiz' : 'Quiz me'}</span>
            </button>
          </div>
        </div>

        {/* 6-Stage Pipeline SVG */}
        <svg viewBox="0 0 760 405" className="w-full h-auto max-h-[385px] my-1.5 select-none">
          <defs>
            <filter id="lcStageGlow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#f59e0b" floodOpacity="0.55" />
            </filter>
            <marker id="lcFlowArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M 0 1 L 7 4 L 0 7 Z" fill="#0284c7" />
            </marker>
          </defs>

          <rect width="760" height="405" rx="10" fill="#ffffff" />

          {/* Connecting Arrows between stages */}
          {/* 1 -> 2 */}
          <line x1="246" y1="100" x2="262" y2="100" stroke="#0284c7" strokeWidth="3" markerEnd="url(#lcFlowArrow)" />
          {/* 2 -> 3 */}
          <line x1="496" y1="100" x2="512" y2="100" stroke="#0284c7" strokeWidth="3" markerEnd="url(#lcFlowArrow)" />
          {/* 3 -> 4 (wrap down-left) */}
          <path
            d="M 630 186 L 630 198 L 130 198 L 130 208"
            fill="none"
            stroke="#0284c7"
            strokeWidth="2.8"
            markerEnd="url(#lcFlowArrow)"
          />
          {playing && (
            <circle
              cx={630 - pulsePos * 500}
              cy="198"
              r="4.5"
              fill="#f59e0b"
            />
          )}
          {/* 4 -> 5 */}
          <line x1="246" y1="298" x2="262" y2="298" stroke="#0284c7" strokeWidth="3" markerEnd="url(#lcFlowArrow)" />
          {/* 5 -> 6 */}
          <line x1="496" y1="298" x2="512" y2="298" stroke="#0284c7" strokeWidth="3" markerEnd="url(#lcFlowArrow)" />

          {/* ================= STAGE 1: WEIGHT APPLIED ================= */}
          <g
            onClick={() => {
              setPlaying(false);
              setActiveStage(1);
            }}
            className="cursor-pointer"
            filter={activeStage === 1 ? 'url(#lcStageGlow)' : undefined}
          >
            <rect
              x="14"
              y="14"
              width="232"
              height="172"
              rx="10"
              fill={stageFill(1)}
              stroke={stageBorder(1)}
              strokeWidth={stageStrokeW(1)}
            />
            <rect x="22" y="21" width="216" height="26" rx="6" fill={activeStage === 1 ? '#f59e0b' : '#1e293b'} />
            <text x="130" y="39" fontSize="14" fontWeight="800" fill="#ffffff" textAnchor="middle">
              {isStageHidden(1) ? 'Stage 1: ???' : '1. Weight Applied (Force)'}
            </text>

            {/* Rigid Mounting Wall */}
            <rect x="26" y="74" width="16" height="78" rx="3" fill="#475569" />
            <line x1="26" y1="84" x2="36" y2="74" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="26" y1="104" x2="42" y2="88" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="26" y1="124" x2="42" y2="108" stroke="#94a3b8" strokeWidth="1.5" />
            <line x1="26" y1="144" x2="42" y2="128" stroke="#94a3b8" strokeWidth="1.5" />

            {/* Unloaded Ghost Beam */}
            <line x1="42" y1="112" x2="210" y2="112" stroke="#cbd5e1" strokeWidth="14" strokeDasharray="4,3" />

            {/* Bent Flexure Beam */}
            <path
              d={`M 42 112 Q 125 112 210 ${beamEndY.toFixed(1)}`}
              fill="none"
              stroke="#64748b"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d={`M 42 112 Q 125 112 210 ${beamEndY.toFixed(1)}`}
              fill="none"
              stroke="#94a3b8"
              strokeWidth="9"
              strokeLinecap="round"
            />

            {/* Top & Bottom Foil Gauges on Beam */}
            <rect x="64" y="100" width="24" height="5" rx="1.5" fill="#dc2626" />
            <rect x="64" y="119" width="24" height="5" rx="1.5" fill="#2563eb" />

            {/* Weight Block on Free End */}
            <rect
              x="176"
              y={beamEndY - 38}
              width="52"
              height="30"
              rx="5"
              fill="#f59e0b"
              stroke="#92400e"
              strokeWidth="2"
            />
            <text x="202" y={beamEndY - 18} fontSize="13" fontWeight="800" fill="#ffffff" textAnchor="middle">
              {loadKg.toFixed(0)} kg
            </text>
            {/* Force Arrow */}
            {loadKg > 0 && (
              <>
                <line
                  x1="202"
                  y1={beamEndY - 56}
                  x2="202"
                  y2={beamEndY - 41}
                  stroke="#dc2626"
                  strokeWidth="3"
                />
                <polygon
                  points={`202,${beamEndY - 38} 196,${beamEndY - 46} 208,${beamEndY - 46}`}
                  fill="#dc2626"
                />
              </>
            )}

            <text x="130" y="175" fontSize="14" fontWeight="700" fill="#0f172a" textAnchor="middle">
              F = {calc.forceN.toFixed(1)} N · δ ∝ Load
            </text>
          </g>

          {/* ================= STAGE 2: STRAIN APPEARS ================= */}
          <g
            onClick={() => {
              setPlaying(false);
              setActiveStage(2);
            }}
            className="cursor-pointer"
            filter={activeStage === 2 ? 'url(#lcStageGlow)' : undefined}
          >
            <rect
              x="264"
              y="14"
              width="232"
              height="172"
              rx="10"
              fill={stageFill(2)}
              stroke={stageBorder(2)}
              strokeWidth={stageStrokeW(2)}
            />
            <rect x="272" y="21" width="216" height="26" rx="6" fill={activeStage === 2 ? '#f59e0b' : '#1e293b'} />
            <text x="380" y="39" fontSize="14" fontWeight="800" fill="#ffffff" textAnchor="middle">
              {isStageHidden(2) ? 'Stage 2: ???' : '2. Strain ε Appears'}
            </text>

            {/* Top Stretched Gauge (+ε) */}
            <text x="280" y="68" fontSize="13" fontWeight="800" fill="#dc2626">
              Top (+ε Tension): +{calc.microstrain.toFixed(0)} με
            </text>
            <rect
              x={315 - calc.frac * 18}
              y="74"
              width={130 + calc.frac * 36}
              height="24"
              rx="4"
              fill="#fee2e2"
              stroke="#dc2626"
              strokeWidth="2"
            />
            {/* Zigzag foil grid stretched */}
            <path
              d={`M ${324 - calc.frac * 15} 86 ${Array.from({ length: 8 }, (_, i) => {
                const seg = (110 + calc.frac * 30) / 8;
                const x = 324 - calc.frac * 15 + (i + 0.5) * seg;
                const y = i % 2 === 0 ? 79 : 93;
                return `L ${x.toFixed(1)} ${y}`;
              }).join(' ')}`}
              fill="none"
              stroke="#b91c1c"
              strokeWidth="2"
            />

            {/* Bottom Compressed Gauge (-ε) */}
            <text x="280" y="122" fontSize="13" fontWeight="800" fill="#2563eb">
              Bottom (−ε Comp.): −{calc.microstrain.toFixed(0)} με
            </text>
            <rect
              x={315 + calc.frac * 14}
              y="128"
              width={130 - calc.frac * 28}
              height="24"
              rx="4"
              fill="#dbeafe"
              stroke="#2563eb"
              strokeWidth="2"
            />
            <path
              d={`M ${322 + calc.frac * 13} 140 ${Array.from({ length: 8 }, (_, i) => {
                const seg = (114 - calc.frac * 24) / 8;
                const x = 322 + calc.frac * 13 + (i + 0.5) * seg;
                const y = i % 2 === 0 ? 133 : 147;
                return `L ${x.toFixed(1)} ${y}`;
              }).join(' ')}`}
              fill="none"
              stroke="#1d4ed8"
              strokeWidth="2"
            />

            <text x="380" y="175" fontSize="14" fontWeight="700" fill="#0f172a" textAnchor="middle">
              ε = ΔL/L = {(calc.microstrain * 1e-6).toFixed(6)}
            </text>
          </g>

          {/* ================= STAGE 3: RESISTANCE CHANGES ================= */}
          <g
            onClick={() => {
              setPlaying(false);
              setActiveStage(3);
            }}
            className="cursor-pointer"
            filter={activeStage === 3 ? 'url(#lcStageGlow)' : undefined}
          >
            <rect
              x="514"
              y="14"
              width="232"
              height="172"
              rx="10"
              fill={stageFill(3)}
              stroke={stageBorder(3)}
              strokeWidth={stageStrokeW(3)}
            />
            <rect x="522" y="21" width="216" height="26" rx="6" fill={activeStage === 3 ? '#f59e0b' : '#1e293b'} />
            <text x="630" y="39" fontSize="14" fontWeight="800" fill="#ffffff" textAnchor="middle">
              {isStageHidden(3) ? 'Stage 3: ???' : '3. Resistance R ± ΔR'}
            </text>

            {/* Tension Resistors */}
            <rect x="526" y="56" width="208" height="36" rx="6" fill="#fef2f2" stroke="#fca5a5" strokeWidth="1.5" />
            <text x="534" y="72" fontSize="13" fontWeight="800" fill="#b91c1c">
              R₁, R₃ = R₀ + ΔR
            </text>
            <text x="534" y="87" fontSize="13" fontWeight="700" fill="#0f172a">
              {(calc.R0 + calc.deltaR + calc.thermalDeltaR).toFixed(3)} Ω
            </text>

            {/* Compression Resistors */}
            <rect x="526" y="98" width="208" height="36" rx="6" fill="#eff6ff" stroke="#93c5fd" strokeWidth="1.5" />
            <text x="534" y="114" fontSize="13" fontWeight="800" fill="#1d4ed8">
              R₂, R₄ = R₀ − ΔR
            </text>
            <text x="534" y="129" fontSize="13" fontWeight="700" fill="#0f172a">
              {(calc.R0 - calc.deltaR + calc.thermalDeltaR).toFixed(3)} Ω
            </text>

            {driftActive && (
              <text x="728" y="84" fontSize="12" fontWeight="800" fill="#ea580c" textAnchor="end">
                +ΔR_T
              </text>
            )}
            {driftActive && (
              <text x="728" y="126" fontSize="12" fontWeight="800" fill="#ea580c" textAnchor="end">
                +ΔR_T
              </text>
            )}

            <text x="630" y="156" fontSize="13" fontWeight="800" fill="#0f172a" textAnchor="middle">
              ΔR/R = GF·ε = {(calc.fracDR * 1000).toFixed(3)}×10⁻³
            </text>
            <text x="630" y="175" fontSize="13" fontWeight="700" fill="#475569" textAnchor="middle">
              (GF = 2.00 · R₀ = 350 Ω)
            </text>
          </g>

          {/* ================= STAGE 4: WHEATSTONE BRIDGE ================= */}
          <g
            onClick={() => {
              setPlaying(false);
              setActiveStage(4);
            }}
            className="cursor-pointer"
            filter={activeStage === 4 ? 'url(#lcStageGlow)' : undefined}
          >
            <rect
              x="14"
              y="210"
              width="232"
              height="180"
              rx="10"
              fill={stageFill(4)}
              stroke={stageBorder(4)}
              strokeWidth={stageStrokeW(4)}
            />
            <rect x="22" y="217" width="216" height="26" rx="6" fill={activeStage === 4 ? '#f59e0b' : '#1e293b'} />
            <text x="130" y="235" fontSize="14" fontWeight="800" fill="#ffffff" textAnchor="middle">
              {isStageHidden(4) ? 'Stage 4: ???' : '4. Full Wheatstone Bridge'}
            </text>

            {/* Diamond Bridge */}
            <polygon
              points="130,256 184,302 130,348 76,302"
              fill="none"
              stroke="#334155"
              strokeWidth="2.5"
            />
            <circle cx="130" cy="256" r="4" fill="#dc2626" />
            <text x="142" y="260" fontSize="12" fontWeight="800" fill="#dc2626">
              +5V
            </text>
            <circle cx="130" cy="348" r="4" fill="#0f172a" />
            <text x="142" y="352" fontSize="12" fontWeight="800" fill="#475569">
              GND
            </text>

            <text x="88" y="278" fontSize="12" fontWeight="800" fill="#dc2626" textAnchor="end">
              R+ΔR
            </text>
            <text x="172" y="278" fontSize="12" fontWeight="800" fill="#2563eb" textAnchor="start">
              R−ΔR
            </text>
            <text x="88" y="332" fontSize="12" fontWeight="800" fill="#2563eb" textAnchor="end">
              R−ΔR
            </text>
            <text x="172" y="332" fontSize="12" fontWeight="800" fill="#dc2626" textAnchor="start">
              R+ΔR
            </text>

            {/* Output Center Readout */}
            <circle cx="76" cy="302" r="4.5" fill="#0284c7" />
            <circle cx="184" cy="302" r="4.5" fill="#0284c7" />
            <line x1="76" y1="302" x2="184" y2="302" stroke="#0284c7" strokeWidth="1.5" strokeDasharray="3,2" />
            <rect x="92" y="290" width="76" height="24" rx="5" fill="#0f172a" />
            <text x="130" y="306" fontSize="13" fontWeight="800" fill="#38bdf8" textAnchor="middle">
              {calc.vOutMv.toFixed(2)} mV
            </text>

            <text x="130" y="370" fontSize="13" fontWeight="800" fill="#0f172a" textAnchor="middle">
              Vout = Vex·GF·ε (2 mV/V FS)
            </text>
            {driftActive && (
              <text x="130" y="384" fontSize="12" fontWeight="800" fill="#059669" textAnchor="middle">
                ✓ +ΔR_T cancels across arms!
              </text>
            )}
          </g>

          {/* ================= STAGE 5: HX711 AMPLIFIER ================= */}
          <g
            onClick={() => {
              setPlaying(false);
              setActiveStage(5);
            }}
            className="cursor-pointer"
            filter={activeStage === 5 ? 'url(#lcStageGlow)' : undefined}
          >
            <rect
              x="264"
              y="210"
              width="232"
              height="180"
              rx="10"
              fill={stageFill(5)}
              stroke={stageBorder(5)}
              strokeWidth={stageStrokeW(5)}
            />
            <rect x="272" y="217" width="216" height="26" rx="6" fill={activeStage === 5 ? '#f59e0b' : '#1e293b'} />
            <text x="380" y="235" fontSize="14" fontWeight="800" fill="#ffffff" textAnchor="middle">
              {isStageHidden(5) ? 'Stage 5: ???' : '5. HX711 Amp (Gain ×128)'}
            </text>

            {/* Op-Amp Triangle */}
            <polygon
              points="290,262 290,334 368,298"
              fill="#e0f2fe"
              stroke="#0284c7"
              strokeWidth="2.5"
            />
            <text x="320" y="294" fontSize="14" fontWeight="800" fill="#0369a1" textAnchor="middle">
              ×128
            </text>
            <text x="318" y="313" fontSize="12" fontWeight="700" fill="#0f172a" textAnchor="middle">
              HX711
            </text>

            {/* Growing Output Bar */}
            <text x="434" y="264" fontSize="12" fontWeight="800" fill="#0f172a" textAnchor="middle">
              Vamp (0–1.28 V)
            </text>
            <rect x="406" y="270" width="56" height="80" rx="5" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" />
            <rect
              x="408"
              y={348 - Math.min(76, (calc.vAmpV / 1.28) * 76)}
              width="52"
              height={Math.max(2, Math.min(76, (calc.vAmpV / 1.28) * 76))}
              rx="3"
              fill="#10b981"
            />

            <text x="380" y="373" fontSize="14" fontWeight="800" fill="#059669" textAnchor="middle">
              {calc.vOutMv.toFixed(2)} mV → {calc.vAmpV.toFixed(3)} V
            </text>
          </g>

          {/* ================= STAGE 6: 24-BIT ADC -> ARDUINO ================= */}
          <g
            onClick={() => {
              setPlaying(false);
              setActiveStage(6);
            }}
            className="cursor-pointer"
            filter={activeStage === 6 ? 'url(#lcStageGlow)' : undefined}
          >
            <rect
              x="514"
              y="210"
              width="232"
              height="180"
              rx="10"
              fill={stageFill(6)}
              stroke={stageBorder(6)}
              strokeWidth={stageStrokeW(6)}
            />
            <rect x="522" y="217" width="216" height="26" rx="6" fill={activeStage === 6 ? '#f59e0b' : '#1e293b'} />
            <text x="630" y="235" fontSize="14" fontWeight="800" fill="#ffffff" textAnchor="middle">
              {isStageHidden(6) ? 'Stage 6: ???' : '6. 24-bit ADC → Arduino'}
            </text>

            {/* 24-bit ADC Pill */}
            <rect x="530" y="254" width="200" height="32" rx="6" fill="#eef2ff" stroke="#6366f1" strokeWidth="1.5" />
            <text x="630" y="275" fontSize="13" fontWeight="800" fill="#3730a3" textAnchor="middle">
              24-bit ADC: {calc.adcCount.toLocaleString()}
            </text>

            {/* Arduino LCD Display */}
            <rect x="530" y="294" width="200" height="62" rx="7" fill="#064e3b" stroke="#047857" strokeWidth="2" />
            <text x="630" y="317" fontSize="18" fontWeight="800" fill="#6ee7b7" textAnchor="middle">
              {calc.grams.toLocaleString()} g
            </text>
            <text x="630" y="342" fontSize="15" fontWeight="800" fill="#a7f3d0" textAnchor="middle">
              {calc.displayedKg.toFixed(2)} kg (Serial)
            </text>

            <text x="630" y="377" fontSize="13" fontWeight="700" fill="#0f172a" textAnchor="middle">
              Arduino scale.get_units()
            </text>
          </g>
        </svg>

        {/* Active Stage Caption & Stage Selector Pills */}
        <div className="mt-1 p-3 rounded-xl bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-700/70 space-y-2">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="text-[18px] font-extrabold text-amber-700 dark:text-amber-300">
              {isStageHidden(activeStage)
                ? `Stage ${activeStage} of 6: [ ??? Hidden for Quiz ??? ]`
                : `Stage ${activeStage} of 6: ${currentStageMeta.title}`}
            </div>
            <div className="flex items-center gap-1">
              {STAGES.map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setActiveStage(st.id);
                  }}
                  className={`w-8 h-8 rounded-lg text-[18px] font-bold transition-colors cursor-pointer ${
                    activeStage === st.id
                      ? 'bg-amber-600 text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {st.id}
                </button>
              ))}
            </div>
          </div>
          <p className="text-[18px] text-slate-700 dark:text-slate-200 leading-snug">
            {currentStageMeta.description({
              loadKg,
              forceN: calc.forceN,
              microstrain: calc.microstrain,
              deltaR: calc.deltaR,
              fracDR: calc.fracDR,
              vOutMv: calc.vOutMv,
              vAmpV: calc.vAmpV,
              adcCount: calc.adcCount,
              grams: calc.grams,
              driftActive
            })}
          </p>
        </div>
      </div>

      {/* RIGHT PANEL: Controls, Live Chart, Drift Toggle & Quiz */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5">
        <div className="space-y-3">
          {/* Weight Slider + Presets */}
          <div>
            <div className="flex justify-between items-center text-[18px] font-bold mb-1">
              <span className="text-slate-700 dark:text-slate-200">Applied Weight (0–50 kg)</span>
              <span className="font-mono tabular-nums text-amber-600 dark:text-amber-400">
                {loadKg.toFixed(1)} kg
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={50}
              step={0.5}
              value={loadKg}
              onChange={(e) => setLoadKg(Number(e.target.value))}
              className="w-full accent-amber-600 cursor-pointer"
            />
            <div className="grid grid-cols-4 gap-1.5 mt-1.5">
              {[0, 10, 25, 50].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setLoadKg(preset)}
                  className={`py-1 rounded-lg text-[18px] font-semibold border cursor-pointer transition-colors ${
                    Math.abs(loadKg - preset) < 0.25
                      ? 'bg-amber-600 border-amber-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {preset} kg
                </button>
              ))}
            </div>
          </div>

          {/* Noise / Temperature Drift Toggle */}
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-[18px] font-bold text-slate-800 dark:text-slate-100">
                <Thermometer className="w-5 h-5 text-rose-500 shrink-0" />
                <span>Noise &amp; +25 °C Drift</span>
              </div>
              <button
                type="button"
                onClick={() => setDriftActive((d) => !d)}
                className={`px-3 py-1 rounded-lg text-[18px] font-bold cursor-pointer transition-colors ${
                  driftActive
                    ? 'bg-rose-600 text-white'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {driftActive ? 'ON' : 'OFF'}
              </button>
            </div>
            {driftActive ? (
              <div className="grid grid-cols-2 gap-2 text-[18px]">
                <div className="p-2 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800">
                  <div className="font-bold text-rose-700 dark:text-rose-300">1-Gauge (1/4):</div>
                  <div className="font-mono font-bold text-rose-800 dark:text-rose-200">
                    +{calc.quarterBridgeErrorKg.toFixed(1)} kg error!
                  </div>
                </div>
                <div className="p-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800">
                  <div className="font-bold text-emerald-700 dark:text-emerald-300">Full Bridge:</div>
                  <div className="font-mono font-bold text-emerald-800 dark:text-emerald-200">
                    0.00 kg drift
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-[18px] text-slate-600 dark:text-slate-400 leading-snug">
                Toggle ON to see why a full bridge cancels +25 °C thermal drift while a 1-gauge quarter bridge drifts badly.
              </p>
            )}
          </div>

          {/* Quiz Panel OR Mini Line Chart */}
          {quizActive ? (
            <div className="p-3 rounded-xl bg-indigo-50/90 dark:bg-indigo-950/50 border border-indigo-300 dark:border-indigo-700 space-y-2">
              <div className="text-[18px] font-extrabold text-indigo-900 dark:text-indigo-200">
                Quiz: What happens at Stage {quizStageId} (???)?
              </div>
              <div className="space-y-1.5">
                {quizStageMeta.options.map((opt) => {
                  const isPicked = quizChoice === opt;
                  const isRight = opt === quizStageMeta.title;
                  let cls =
                    'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200';
                  if (quizChoice !== null) {
                    if (isRight) {
                      cls =
                        'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-100 font-bold';
                    } else if (isPicked) {
                      cls =
                        'bg-rose-50 dark:bg-rose-950/60 border-rose-500 text-rose-900 dark:text-rose-100';
                    }
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setQuizChoice(opt)}
                      className={`w-full text-left px-2.5 py-1.5 rounded-lg border text-[18px] flex items-center justify-between gap-2 cursor-pointer ${cls}`}
                    >
                      <span>{opt}</span>
                      {quizChoice !== null && isRight && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                      )}
                      {quizChoice !== null && isPicked && !isRight && (
                        <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
              {quizChoice !== null && (
                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-[18px] font-semibold cursor-pointer"
                  >
                    Next Stage →
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="flex items-center justify-between text-[18px] font-bold text-slate-800 dark:text-slate-100 mb-1">
                <span>Load vs Output (mV)</span>
                <span className="font-mono text-sky-600 dark:text-sky-400">
                  {calc.vOutMv.toFixed(2)} mV
                </span>
              </div>
              <div className="w-full">
                {(() => {
                  const px0 = 44;
                  const px1 = 316;
                  const py0 = 122;
                  const py1 = 14;
                  const dotX = px0 + (Math.max(0, Math.min(50, loadKg)) / 50) * (px1 - px0);
                  const dotMv = Math.max(0, Math.min(10, calc.vOutMv));
                  const dotY = py0 - (dotMv / 10) * (py0 - py1);
                  return (
                    <svg viewBox="0 0 336 148" className="w-full h-auto select-none">
                      <rect width="336" height="148" rx="8" fill="#ffffff" />
                      {CHART_TICKS_MV.map((mv) => {
                        const y = py0 - (mv / 10) * (py0 - py1);
                        return (
                          <g key={mv}>
                            <line x1={px0} y1={y} x2={px1} y2={y} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3,3" />
                            <text x={px0 - 6} y={y + 4} fontSize="11" fontWeight="700" fill="#64748b" textAnchor="end">
                              {mv}
                            </text>
                          </g>
                        );
                      })}
                      {CHART_TICKS_KG.map((kg) => {
                        const x = px0 + (kg / 50) * (px1 - px0);
                        return (
                          <g key={kg}>
                            <line x1={x} y1={py1} x2={x} y2={py0} stroke="#e2e8f0" strokeWidth="1" strokeDasharray="3,3" />
                            <text x={x} y={py0 + 15} fontSize="11" fontWeight="700" fill="#64748b" textAnchor="middle">
                              {kg}
                            </text>
                          </g>
                        );
                      })}
                      {/* Axes */}
                      <line x1={px0} y1={py0} x2={px1} y2={py0} stroke="#475569" strokeWidth="1.8" />
                      <line x1={px0} y1={py1} x2={px0} y2={py0} stroke="#475569" strokeWidth="1.8" />
                      <text x="180" y="145" fontSize="11" fontWeight="800" fill="#334155" textAnchor="middle">
                        Load (kg)
                      </text>
                      <text x="12" y="70" fontSize="11" fontWeight="800" fill="#334155" textAnchor="middle" transform="rotate(-90 12 70)">
                        mV
                      </text>
                      {/* Calibration Line (0,0) -> (50 kg, 10 mV) */}
                      <line x1={px0} y1={py0} x2={px1} y2={py1} stroke="#0284c7" strokeWidth="3" strokeLinecap="round" />
                      {/* Crosshair & Moving Dot */}
                      <line x1={dotX} y1={dotY} x2={dotX} y2={py0} stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3,2" />
                      <line x1={px0} y1={dotY} x2={dotX} y2={dotY} stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="3,2" />
                      <circle cx={dotX} cy={dotY} r="9" fill="#f59e0b" fillOpacity="0.28" />
                      <circle cx={dotX} cy={dotY} r="5.5" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
                    </svg>
                  );
                })()}
              </div>
            </div>
          )}
        </div>

        {/* Governing Formula Strip */}
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <div className="overflow-x-auto">
            <MathRenderer
              math={String.raw`V_{\text{out}} = V_{\text{ex}}\cdot GF \cdot \varepsilon \;\;\xrightarrow{\times 128}\;\; V_{\text{HX711}} = ${calc.vAmpV.toFixed(2)}\,\text{V}`}
              display={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
