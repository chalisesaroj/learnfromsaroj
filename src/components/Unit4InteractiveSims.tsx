import React, { useState, useMemo } from 'react';
import { Play, Pause, RotateCcw, Gauge, Wind, Eye, Radio, Activity } from 'lucide-react';
import { MathRenderer } from './MathRenderer';
import { useAnimationTick } from './unit4/useAnimationTick';
import { LoadCellChainSim } from './unit4/LoadCellChainSim';
import { MultiAxisHandSim } from './unit4/MultiAxisHandSim';
import { DispenserLabSim } from './unit4/DispenserLabSim';

export { useAnimationTick };

export type Unit4SimType =
  | 'manometer'
  | 'obstruction'
  | 'flow_vis'
  | 'field_wave'
  | 'vibration'
  | 'bourdon'
  | 'loadcell'
  | 'multiaxis'
  | 'dispenser';

interface Unit4InteractiveSimsProps {
  simType: Unit4SimType;
  compact?: boolean;
}

// ============================================================================
// 1. MANOMETER ORIENTATION, FLUID VELOCITY & PRESSURE SIMULATOR
// ============================================================================
type ConnectionMode = 'open' | 'differential';
type ManometerMode = 'vertical' | 'inclined' | 'well' | 'inverted';
type PipeFluidKey = 'air' | 'water' | 'oil';
type GaugeFluidKey = 'mercury' | 'red_oil' | 'blue_water' | 'trapped_air';
type PulseIntensity = 'gentle' | 'surge';

const PIPE_FLUIDS: Record<
  PipeFluidKey,
  { name: string; rho: number; fill: string; tapFill: string; flowStroke: string; dotColor: string }
> = {
  air: {
    name: 'Air',
    rho: 1.225,
    fill: '#f0f9ff',
    tapFill: '#e0f2fe',
    flowStroke: '#0284c7',
    dotColor: '#0369a1'
  },
  water: {
    name: 'Water',
    rho: 1000,
    fill: '#bae6fd',
    tapFill: '#7dd3fc',
    flowStroke: '#0369a1',
    dotColor: '#1e40af'
  },
  oil: {
    name: 'Light Oil',
    rho: 850,
    fill: '#fef3c7',
    tapFill: '#fde68a',
    flowStroke: '#d97706',
    dotColor: '#b45309'
  }
};

const GAUGE_FLUIDS: Record<
  GaugeFluidKey,
  { name: string; rho: number; color: string; stroke: string }
> = {
  mercury: { name: 'Mercury', rho: 13600, color: '#64748b', stroke: '#1e293b' },
  red_oil: { name: 'Red Oil', rho: 820, color: '#ef4444', stroke: '#991b1b' },
  blue_water: { name: 'Blue Water', rho: 1000, color: '#2563eb', stroke: '#1e3a8a' },
  trapped_air: { name: 'Air Pocket', rho: 1.225, color: '#fef9c3', stroke: '#ca8a04' }
};

const ManometerSimulator: React.FC = () => {
  const [connection, setConnection] = useState<ConnectionMode>('open');
  const [mode, setMode] = useState<ManometerMode>('vertical');
  const [pipeFluid, setPipeFluid] = useState<PipeFluidKey>('air');
  const [gaugeFluid, setGaugeFluid] = useState<GaugeFluidKey>('red_oil');
  const [pulseIntensity, setPulseIntensity] = useState<PulseIntensity>('gentle');
  const [playing, setPlaying] = useState<boolean>(true);
  const tick = useAnimationTick(playing);

  const g = 9.81;

  const handleConnectionChange = (nextConn: ConnectionMode) => {
    setConnection(nextConn);
    if (nextConn === 'open' && mode === 'inverted') {
      setMode('vertical');
      if (gaugeFluid === 'trapped_air') setGaugeFluid('mercury');
    }
  };

  const handleModeChange = (nextMode: ManometerMode) => {
    setMode(nextMode);
    if (nextMode === 'inverted') {
      setConnection('differential');
      if (pipeFluid === 'air') setPipeFluid('water');
      if (gaugeFluid === 'mercury' || gaugeFluid === 'blue_water') {
        setGaugeFluid('red_oil');
      }
    } else {
      if (gaugeFluid === 'trapped_air') setGaugeFluid('mercury');
      if (pipeFluid === 'water' && (gaugeFluid === 'red_oil' || gaugeFluid === 'blue_water')) {
        setGaugeFluid('mercury');
      }
      if (pipeFluid === 'oil' && gaugeFluid === 'red_oil') {
        setGaugeFluid('mercury');
      }
    }
  };

  const handlePipeFluidChange = (nextPipe: PipeFluidKey) => {
    if (mode === 'inverted' && nextPipe === 'air') return;
    setPipeFluid(nextPipe);
    if (mode === 'inverted') {
      if (nextPipe === 'oil' && gaugeFluid === 'red_oil') setGaugeFluid('trapped_air');
    } else {
      if (nextPipe === 'water' && gaugeFluid !== 'mercury') setGaugeFluid('mercury');
      if (nextPipe === 'oil' && gaugeFluid === 'red_oil') setGaugeFluid('mercury');
      if (nextPipe === 'air' && gaugeFluid === 'trapped_air') setGaugeFluid('red_oil');
    }
  };

  const handleGaugeFluidChange = (nextGauge: GaugeFluidKey) => {
    if (mode === 'inverted') {
      if (nextGauge === 'mercury' || nextGauge === 'blue_water') return;
      if (pipeFluid === 'oil' && nextGauge === 'red_oil') return;
    } else {
      if (nextGauge === 'trapped_air') return;
      if (pipeFluid === 'water' && nextGauge !== 'mercury') return;
      if (pipeFluid === 'oil' && nextGauge === 'red_oil') return;
    }
    setGaugeFluid(nextGauge);
  };

  const pStyle = PIPE_FLUIDS[pipeFluid];
  const gStyle = GAUGE_FLUIDS[gaugeFluid];
  const rhoProcess = pStyle.rho;
  const rhoMano = gStyle.rho;

  // Fluctuating pipe static pressure P(t) while flow direction remains strictly forward (L -> R)
  const oscWave =
    0.55 +
    0.29 * Math.sin(tick * 1.15) +
    0.15 * Math.sin(tick * 2.35 + 0.8);
  const oscDeriv =
    0.29 * 1.15 * Math.cos(tick * 1.15) +
    0.15 * 2.35 * Math.cos(tick * 2.35 + 0.8);
  const fluctFrac = Math.max(
    0.08,
    Math.min(0.98, pulseIntensity === 'surge' ? 0.1 + oscWave * 0.9 : 0.22 + oscWave * 0.62)
  );
  const isRising = oscDeriv >= 0;

  const angleDeg = 30;
  const thetaRad = (angleDeg * Math.PI) / 180;
  const sinTheta = Math.sin(thetaRad);
  const areaRatio = 0.05; // fixed well ratio A2 / A1

  const calc = useMemo(() => {
    // Representative fluctuating pressure P_drive (Pa) scaled realistically to selected gauge liquid
    const maxTargetP =
      gaugeFluid === 'mercury'
        ? 11000
        : gaugeFluid === 'trapped_air'
        ? 450
        : mode === 'inclined'
        ? 380
        : 900;
    const pTarget = (0.18 + 0.82 * fluctFrac) * maxTargetP;

    const isOpenLiquidPipe = connection === 'open' && pipeFluid !== 'air';
    const h0 = 0.08; // 80 mm vertical drop from pipe centerline to datum / well surface

    let dhMeters = 0;
    let haMeters = h0;

    if (connection === 'open') {
      if (pipeFluid === 'air') {
        // Open to atm with gas in pipe: P1 = ρₘ g Δh
        dhMeters = pTarget / (rhoMano * g);
      } else {
        // Open to atm with liquid in pipe: P1 + ρ_f g h_a = ρₘ g Δh
        if (mode === 'vertical') {
          dhMeters = (pTarget + rhoProcess * g * h0) / ((rhoMano - 0.5 * rhoProcess) * g);
          haMeters = h0 + 0.5 * dhMeters;
        } else if (mode === 'well') {
          const dropFrac = areaRatio / (1 + areaRatio);
          dhMeters = (pTarget + rhoProcess * g * h0) / ((rhoMano - dropFrac * rhoProcess) * g);
          haMeters = h0 + dropFrac * dhMeters;
        } else {
          dhMeters = (pTarget + rhoProcess * g * h0) / (rhoMano * g);
          haMeters = h0;
        }
      }
    } else {
      // Differential (two taps at equal pipe elevation): ΔP = |ρₘ - ρ_f| g Δh
      const rhoDiff =
        mode === 'inverted' ? Math.max(1, rhoProcess - rhoMano) : Math.max(1, rhoMano - rhoProcess);
      dhMeters = pTarget / (rhoDiff * g);
    }

    const dhMm = dhMeters * 1000;
    const haMm = haMeters * 1000;
    const slantL_Mm = mode === 'inclined' ? dhMm / sinTheta : dhMm;
    const slantL_M = slantL_Mm / 1000;
    const h1WellMm = mode === 'well' ? dhMm * (areaRatio / (1 + areaRatio)) : dhMm / 2;
    const h2WellMm = mode === 'well' ? dhMm * (1 / (1 + areaRatio)) : dhMm / 2;
    const h2WellM = h2WellMm / 1000;

    // Recalculate Pressure strictly from observed height(s) & densities
    let pCalcFromHeight = 0;
    if (connection === 'open') {
      const grossTerm =
        mode === 'inclined'
          ? rhoMano * g * slantL_M * sinTheta
          : mode === 'well'
          ? rhoMano * g * h2WellM * (1 + areaRatio)
          : rhoMano * g * dhMeters;
      pCalcFromHeight = isOpenLiquidPipe ? grossTerm - rhoProcess * g * haMeters : grossTerm;
    } else {
      const rhoDiff =
        mode === 'inverted' ? Math.max(1, rhoProcess - rhoMano) : Math.max(1, rhoMano - rhoProcess);
      pCalcFromHeight =
        mode === 'inclined'
          ? rhoDiff * g * slantL_M * sinTheta
          : mode === 'well'
          ? rhoDiff * g * h2WellM * (1 + areaRatio)
          : rhoDiff * g * dhMeters;
    }

    let formulaLatex = String.raw`\Delta P = (\rho_m - \rho_f)\,g\,\Delta h`;
    if (connection === 'open') {
      if (pipeFluid === 'air') {
        if (mode === 'inclined') {
          formulaLatex = String.raw`P_1 = \rho_m\,g\,L\sin\theta`;
        } else if (mode === 'well') {
          formulaLatex = String.raw`P_1 = \rho_m\,g\,h_2\!\left(1 + \frac{A_2}{A_1}\right)`;
        } else {
          formulaLatex = String.raw`P_1 = \rho_m\,g\,\Delta h`;
        }
      } else {
        if (mode === 'inclined') {
          formulaLatex = String.raw`P_1 = \rho_m\,g\,L\sin\theta - \rho_f\,g\,h_a`;
        } else if (mode === 'well') {
          formulaLatex = String.raw`P_1 = \rho_m\,g\,h_2\!\left(1 + \frac{A_2}{A_1}\right) - \rho_f\,g\,h_a`;
        } else {
          formulaLatex = String.raw`P_1 = \rho_m\,g\,\Delta h - \rho_f\,g\,h_a`;
        }
      }
    } else {
      if (mode === 'inclined') {
        formulaLatex = String.raw`P_1 - P_2 = (\rho_m - \rho_f)\,g\,L\sin\theta`;
      } else if (mode === 'well') {
        formulaLatex = String.raw`P_1 - P_2 = (\rho_m - \rho_f)\,g\,h_2\!\left(1 + \frac{A_2}{A_1}\right)`;
      } else if (mode === 'inverted') {
        formulaLatex = String.raw`P_1 - P_2 = (\rho_f - \rho_m)\,g\,\Delta h`;
      } else {
        formulaLatex = String.raw`P_1 - P_2 = (\rho_m - \rho_f)\,g\,\Delta h`;
      }
    }

    return {
      isOpenLiquidPipe,
      dhMeters,
      dhMm,
      haMeters,
      haMm,
      slantL_Mm,
      slantL_M,
      h1WellMm,
      h2WellMm,
      h2WellM,
      pCalcFromHeight,
      formulaLatex
    };
  }, [connection, mode, pipeFluid, gaugeFluid, fluctFrac, rhoMano, rhoProcess, sinTheta]);

  const visFrac = Math.max(0.12, Math.min(0.95, fluctFrac));
  const pressureLabel = connection === 'open' ? 'P₁' : 'ΔP';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch w-full">
      {/* Left Interactive Sketch & Live Calculation */}
      <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800 flex-wrap">
          <div className="flex items-center gap-2 text-[18px] font-bold text-slate-800 dark:text-slate-100">
            <Gauge className="w-5 h-5 text-blue-600 dark:text-cyan-400 shrink-0" />
            <span>
              {connection === 'open'
                ? 'Single-Point Gauge (One End Open to Atm)'
                : 'Differential Pressure (Two Pipe Taps)'}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`px-2 py-0.5 rounded text-[16px] font-bold ${
                isRising
                  ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                  : 'bg-sky-100 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300'
              }`}
            >
              {isRising ? '▲ Δh Rising' : '▼ Δh Falling'}
            </span>
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="px-2.5 py-1 rounded-md text-[18px] font-semibold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center gap-1 cursor-pointer hover:border-blue-500"
            >
              {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{playing ? 'Freeze' : 'Resume'}</span>
            </button>
          </div>
        </div>

        <svg viewBox="0 0 640 368" className="w-full h-auto max-h-[372px] my-1 select-none">
          <defs>
            <marker id="manoArrowRedStart" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
              <path d="M 6 0 L 0 3 L 6 6 z" fill="#dc2626" />
            </marker>
            <marker id="manoArrowRedEnd" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
              <path d="M 0 0 L 6 3 L 0 6 z" fill="#dc2626" />
            </marker>
            <marker id="manoArrowBlueStart" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
              <path d="M 6 0 L 0 3 L 6 6 z" fill="#0369a1" />
            </marker>
            <marker id="manoArrowBlueEnd" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
              <path d="M 0 0 L 6 3 L 0 6 z" fill="#0369a1" />
            </marker>
            <marker id="manoArrowSlateStart" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
              <path d="M 6 0 L 0 3 L 6 6 z" fill="#475569" />
            </marker>
            <marker id="manoArrowSlateEnd" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
              <path d="M 0 0 L 6 3 L 0 6 z" fill="#475569" />
            </marker>
            <marker id="pipeFlowArrow" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
              <path d="M 0 0 L 7 3.5 L 0 7 z" fill={pStyle.dotColor} />
            </marker>
          </defs>

          <rect width="640" height="368" rx="10" fill="#ffffff" />

          {/* ================= TOP PIPE (all modes except inverted) ================= */}
          {mode !== 'inverted' && (
            <g>
              <rect x="24" y="14" width="592" height="64" rx="6" fill={pStyle.fill} stroke="#1e293b" strokeWidth="2.5" />
              {/* Graphical Pressure Shading inside Pipe (intensifies as pressure rises) */}
              <rect
                x="26"
                y="16"
                width="588"
                height="60"
                rx="4"
                fill="#ef4444"
                opacity={0.03 + visFrac * 0.22}
              />

              {/* Constant-speed Strictly Forward Flow Streamlines (L -> R, NEVER reverses!) */}
              {Array.from({ length: 8 }).map((_, idx) => {
                const xPos = 40 + ((idx * 74 + tick * 92) % 540);
                const distThroat = connection === 'differential' ? Math.abs(xPos - 340) : 999;
                const squeeze = connection === 'differential' ? Math.exp(-(distThroat * distThroat) / 3600) : 0;
                const yPos = 48 + ((idx % 2 === 0 ? -1 : 1) * (12 * (1 - squeeze * 0.45)));
                return (
                  <line
                    key={idx}
                    x1={xPos - 18}
                    y1={yPos}
                    x2={xPos}
                    y2={yPos}
                    stroke={pStyle.flowStroke}
                    strokeWidth="2.4"
                    markerEnd="url(#pipeFlowArrow)"
                    opacity="0.82"
                  />
                );
              })}

              {/* Clear Flow Direction Badge & Graphic Pipe Pressure Bar */}
              <text x="36" y="33" fontSize="14" fontWeight="800" fill={pStyle.dotColor}>
                Flow (ρ_f) →
              </text>
              <rect x="462" y="21" width="142" height="16" rx="4" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.2" />
              <rect
                x="464"
                y="23"
                width={Math.max(8, visFrac * 138)}
                height="12"
                rx="3"
                fill="#ef4444"
                opacity={0.55 + visFrac * 0.45}
              />
              <text x="456" y="34" fontSize="13" fontWeight="800" fill="#dc2626" textAnchor="end">
                P₁ Pulse
              </text>

              {/* Dashed Pipe Centerline Reference when showing h_a in Open Liquid Mode */}
              {calc.isOpenLiquidPipe && (
                <>
                  <line x1="24" y1="46" x2="160" y2="46" stroke="#475569" strokeDasharray="4,3" strokeWidth="1.3" />
                  <text x="30" y="69" fontSize="12" fontWeight="700" fill="#475569">
                    Pipe CL
                  </text>
                </>
              )}

              {/* Pipe Taps: 1 Tap (P1) in Open-to-Atm, 2 Taps (P1 & P2 across Venturi) in Differential */}
              {connection === 'differential' ? (
                <>
                  {/* Smooth Venturi Throat at x=340 */}
                  <polygon points="245,15 305,31 375,31 455,15" fill="#94a3b8" stroke="#334155" strokeWidth="1.5" />
                  <polygon points="245,77 305,61 375,61 455,77" fill="#94a3b8" stroke="#334155" strokeWidth="1.5" />
                  <circle cx="160" cy="78" r="4.5" fill="#dc2626" />
                  <text x="174" y="106" fontSize="18" fontWeight="800" fill="#dc2626">
                    P₁
                  </text>
                  <line x1="340" y1="61" x2="340" y2="78" stroke="#0369a1" strokeWidth="4" />
                  <circle cx="340" cy="61" r="4" fill="#0369a1" />
                  <text
                    x={mode === 'inclined' ? 522 : 362}
                    y="106"
                    fontSize="18"
                    fontWeight="800"
                    fill="#0369a1"
                  >
                    P₂
                  </text>
                </>
              ) : (
                <>
                  {/* Single Wall Tap P1 at x=160 */}
                  <circle cx="160" cy="78" r="4.5" fill="#dc2626" />
                  <text x="174" y="106" fontSize="18" fontWeight="800" fill="#dc2626">
                    P₁
                  </text>
                  {/* Dynamic Downward Pressure-Push Indicator inside Tap P1 */}
                  <line
                    x1="160"
                    y1="86"
                    x2="160"
                    y2={96 + visFrac * 16}
                    stroke="#dc2626"
                    strokeWidth="2.8"
                    markerEnd="url(#manoArrowRedEnd)"
                  />
                </>
              )}
            </g>
          )}

          {/* ================= 1. VERTICAL U-TUBE ================= */}
          {mode === 'vertical' && (() => {
            const datumY = 230;
            const halfDeflPx = 8 + visFrac * 44;
            const yLeft = datumY + halfDeflPx;
            const yRight = datumY - halfDeflPx;
            return (
              <g>
                {/* Left leg always connects to pipe P1; Right leg connects to P2 (diff) or stays OPEN (atm) */}
                <path
                  d={
                    connection === 'differential'
                      ? 'M 160 78 L 160 306 A 90 40 0 0 0 340 306 L 340 78'
                      : 'M 160 78 L 160 306 A 90 40 0 0 0 340 306 L 340 132'
                  }
                  fill="none"
                  stroke="#334155"
                  strokeWidth="26"
                  strokeLinecap="round"
                />
                <path
                  d={
                    connection === 'differential'
                      ? 'M 160 78 L 160 306 A 90 40 0 0 0 340 306 L 340 78'
                      : 'M 160 78 L 160 306 A 90 40 0 0 0 340 306 L 340 132'
                  }
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="20"
                  strokeLinecap="round"
                />

                {/* Process Fluid (ρ_f) in Left Leg (and Right Leg only when Differential) */}
                <path d={`M 160 78 L 160 ${yLeft}`} fill="none" stroke={pStyle.tapFill} strokeWidth="18" />
                {connection === 'differential' ? (
                  <path d={`M 340 78 L 340 ${yRight}`} fill="none" stroke={pStyle.tapFill} strokeWidth="18" />
                ) : (
                  /* Open Glass Mouth to Atmosphere */
                  <g>
                    <line x1="324" y1="126" x2="356" y2="126" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" />
                    <rect x="330" y="122" width="20" height="8" fill="#ffffff" />
                    <text x="364" y="126" fontSize="16" fontWeight="800" fill="#0f172a">
                      P_atm (Open)
                    </text>
                  </g>
                )}

                <text x="136" y="156" fontSize="17" fontWeight="800" fill={pStyle.dotColor} textAnchor="end">
                  ρ_f
                </text>

                {/* Gauge Liquid (ρₘ) */}
                <path
                  d={`M 160 ${yLeft} L 160 306 A 90 40 0 0 0 340 306 L 340 ${yRight}`}
                  fill="none"
                  stroke={gStyle.color}
                  strokeWidth="18"
                />
                <line x1="150" y1={yLeft} x2="170" y2={yLeft} stroke="#0f172a" strokeWidth="2.5" />
                <line x1="330" y1={yRight} x2="350" y2={yRight} stroke="#0f172a" strokeWidth="2.5" />

                {/* Optional h_a dimension when pipe carries liquid in Open-to-Atm mode */}
                {calc.isOpenLiquidPipe && (
                  <g>
                    <line x1="74" y1="46" x2="160" y2="46" stroke="#475569" strokeDasharray="3,3" strokeWidth="1.2" />
                    <line x1="74" y1={yLeft} x2="150" y2={yLeft} stroke="#475569" strokeDasharray="3,3" strokeWidth="1.2" />
                    <line
                      x1="84"
                      y1="49"
                      x2="84"
                      y2={yLeft - 3}
                      stroke="#475569"
                      strokeWidth="2.2"
                      markerStart="url(#manoArrowSlateStart)"
                      markerEnd="url(#manoArrowSlateEnd)"
                    />
                    <text x="74" y={(46 + yLeft) / 2 + 6} fontSize="17" fontWeight="800" fill="#334155" textAnchor="end">
                      h_a
                    </text>
                  </g>
                )}

                {/* Leveled Dashed Lines across both menisci */}
                <line x1="160" y1={datumY} x2="375" y2={datumY} stroke="#94a3b8" strokeDasharray="4,4" strokeWidth="1.4" />
                <line x1="160" y1={yLeft} x2="432" y2={yLeft} stroke="#0f172a" strokeDasharray="4,3" strokeWidth="1.5" />
                <line x1="340" y1={yRight} x2="432" y2={yRight} stroke="#0f172a" strokeDasharray="4,3" strokeWidth="1.5" />

                {/* Dimension Arrow & Pure Symbol Label Δh */}
                <line
                  x1="416"
                  y1={yRight + 3}
                  x2="416"
                  y2={yLeft - 3}
                  stroke="#dc2626"
                  strokeWidth="2.6"
                  markerStart="url(#manoArrowRedStart)"
                  markerEnd="url(#manoArrowRedEnd)"
                />
                <text x="432" y={(yLeft + yRight) / 2 + 6} fontSize="22" fontWeight="800" fill="#dc2626">
                  Δh
                </text>
                <text x="250" y="351" fontSize="18" fontWeight="800" fill="#ffffff" textAnchor="middle">
                  ρₘ
                </text>
              </g>
            );
          })()}

          {/* ================= 2. INCLINED MANOMETER ================= */}
          {mode === 'inclined' && (() => {
            const originX = 186;
            const zeroY = 294;
            const tubeLen = 290;
            const endX = originX + tubeLen * Math.cos(thetaRad);
            const endY = zeroY - tubeLen * Math.sin(thetaRad);

            const fillLen = (0.2 + visFrac * 0.68) * (tubeLen - 18);
            const fillX = originX + fillLen * Math.cos(thetaRad);
            const fillY = zeroY - fillLen * Math.sin(thetaRad);

            const nx = -Math.sin(thetaRad);
            const ny = -Math.cos(thetaRad);
            const dimOff = 22;
            const dSX = originX + nx * dimOff;
            const dSY = zeroY + ny * dimOff;
            const dEX = fillX + nx * dimOff;
            const dEY = fillY + ny * dimOff;

            return (
              <g>
                {/* Left tap tube P1 down to well */}
                <path d="M 160 78 L 160 232" stroke="#334155" strokeWidth="14" fill="none" />
                <path d="M 160 78 L 160 232" stroke={pStyle.tapFill} strokeWidth="9" fill="none" />
                <text x="142" y="160" fontSize="17" fontWeight="800" fill={pStyle.dotColor} textAnchor="end">
                  ρ_f
                </text>

                {/* Reservoir Well */}
                <rect x="128" y="232" width="58" height="92" rx="6" fill={pStyle.tapFill} stroke="#334155" strokeWidth="3" />
                <rect x="131" y={zeroY} width="52" height={321 - zeroY} fill={gStyle.color} />
                <text x="157" y="314" fontSize="16" fontWeight="800" fill="#ffffff" textAnchor="middle">
                  ρₘ
                </text>

                {calc.isOpenLiquidPipe && (
                  <g>
                    <line x1="74" y1="46" x2="160" y2="46" stroke="#475569" strokeDasharray="3,3" strokeWidth="1.2" />
                    <line x1="74" y1={zeroY} x2="130" y2={zeroY} stroke="#475569" strokeDasharray="3,3" strokeWidth="1.2" />
                    <line
                      x1="84"
                      y1="49"
                      x2="84"
                      y2={zeroY - 3}
                      stroke="#475569"
                      strokeWidth="2.2"
                      markerStart="url(#manoArrowSlateStart)"
                      markerEnd="url(#manoArrowSlateEnd)"
                    />
                    <text x="74" y={(46 + zeroY) / 2 + 6} fontSize="17" fontWeight="800" fill="#334155" textAnchor="end">
                      h_a
                    </text>
                  </g>
                )}

                {/* Differential Tap P2 to inclined tip, OR Open to Atmosphere */}
                {connection === 'differential' ? (
                  <g>
                    <path d={`M 340 78 L 340 102 L 510 102 L 510 ${endY} L ${endX} ${endY}`} fill="none" stroke="#334155" strokeWidth="10" />
                    <path d={`M 340 78 L 340 102 L 510 102 L 510 ${endY} L ${endX} ${endY}`} fill="none" stroke={pStyle.tapFill} strokeWidth="6" />
                  </g>
                ) : (
                  <text x={endX + 10} y={endY + 5} fontSize="16" fontWeight="800" fill="#0f172a">
                    P_atm (Open)
                  </text>
                )}

                {/* Inclined Glass Tube */}
                <line x1={originX} y1={zeroY} x2={endX} y2={endY} stroke="#334155" strokeWidth="18" strokeLinecap="round" />
                <line
                  x1={originX}
                  y1={zeroY}
                  x2={endX}
                  y2={endY}
                  stroke={connection === 'differential' ? pStyle.tapFill : '#ffffff'}
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <line x1={originX} y1={zeroY} x2={fillX} y2={fillY} stroke={gStyle.color} strokeWidth="11" strokeLinecap="round" />

                {/* Horizontal Datum Level Line & Upper Meniscus Level Line */}
                <line x1="130" y1={zeroY} x2="545" y2={zeroY} stroke="#0f172a" strokeDasharray="4,3" strokeWidth="1.5" />
                <line x1={fillX} y1={fillY} x2={fillX + 55} y2={fillY} stroke="#0f172a" strokeDasharray="4,3" strokeWidth="1.5" />

                {/* Tilt Angle θ */}
                <path
                  d={`M ${originX + 56} ${zeroY} A 56 56 0 0 0 ${originX + 56 * Math.cos(thetaRad)} ${zeroY - 56 * Math.sin(thetaRad)}`}
                  fill="none"
                  stroke="#0f172a"
                  strokeWidth="2"
                />
                <text x={originX + 66} y={zeroY - 10} fontSize="19" fontWeight="800" fill="#0f172a">
                  θ
                </text>

                {/* Slant Length L Dimension Arrow */}
                <line x1={originX} y1={zeroY} x2={dSX} y2={dSY} stroke="#0369a1" strokeWidth="1.3" strokeDasharray="2,2" />
                <line x1={fillX} y1={fillY} x2={dEX} y2={dEY} stroke="#0369a1" strokeWidth="1.3" strokeDasharray="2,2" />
                <line
                  x1={dSX}
                  y1={dSY}
                  x2={dEX}
                  y2={dEY}
                  stroke="#0369a1"
                  strokeWidth="2.2"
                  markerStart="url(#manoArrowBlueStart)"
                  markerEnd="url(#manoArrowBlueEnd)"
                />
                <text x={(dSX + dEX) / 2 + nx * 16} y={(dSY + dEY) / 2 + ny * 16} fontSize="20" fontWeight="800" fill="#0369a1" textAnchor="middle">
                  L
                </text>

                {/* Vertical Height Difference Δh */}
                <line
                  x1={fillX + 34}
                  y1={fillY + 3}
                  x2={fillX + 34}
                  y2={zeroY - 3}
                  stroke="#dc2626"
                  strokeWidth="2.5"
                  markerStart="url(#manoArrowRedStart)"
                  markerEnd="url(#manoArrowRedEnd)"
                />
                <text x={fillX + 46} y={(fillY + zeroY) / 2 + 6} fontSize="20" fontWeight="800" fill="#dc2626">
                  Δh = L sinθ
                </text>
              </g>
            );
          })()}

          {/* ================= 3. WELL-TYPE MANOMETER ================= */}
          {mode === 'well' && (() => {
            const datumY = 238;
            const totalVisPx = 22 + visFrac * 78;
            const dropPx = Math.max(5, totalVisPx * 0.14);
            const risePx = totalVisPx - dropPx;
            const yWell = datumY + dropPx;
            const yTube = datumY - risePx;

            return (
              <g>
                {/* Pipe tap P1 -> Well */}
                <path d="M 160 78 L 160 176" stroke="#334155" strokeWidth="14" fill="none" />
                <path d="M 160 78 L 160 176" stroke={pStyle.tapFill} strokeWidth="9" fill="none" />
                <text x="142" y="140" fontSize="17" fontWeight="800" fill={pStyle.dotColor} textAnchor="end">
                  ρ_f
                </text>

                {/* Wide Reservoir Well A1 */}
                <rect x="112" y="176" width="96" height="142" rx="6" fill={pStyle.tapFill} stroke="#334155" strokeWidth="3" />
                <rect x="115" y={yWell} width="90" height={315 - yWell} fill={gStyle.color} />
                <text x="160" y="346" fontSize="18" fontWeight="800" fill="#0f172a" textAnchor="middle">
                  A₁ (ρₘ)
                </text>

                {/* Narrow Vertical Tube A2 (connected to P2 in Diff, or Open to Atm) */}
                <path
                  d={
                    connection === 'differential'
                      ? 'M 208 302 L 340 302 L 340 78'
                      : 'M 208 302 L 340 302 L 340 124'
                  }
                  fill="none"
                  stroke="#334155"
                  strokeWidth="18"
                  strokeLinecap="round"
                />
                <path
                  d={
                    connection === 'differential'
                      ? 'M 208 302 L 340 302 L 340 78'
                      : 'M 208 302 L 340 302 L 340 124'
                  }
                  fill="none"
                  stroke={connection === 'differential' ? pStyle.tapFill : '#ffffff'}
                  strokeWidth="12"
                  strokeLinecap="round"
                />
                <path d={`M 205 302 L 340 302 L 340 ${yTube}`} fill="none" stroke={gStyle.color} strokeWidth="11" />
                <text x="340" y="346" fontSize="18" fontWeight="800" fill="#0f172a" textAnchor="middle">
                  A₂
                </text>

                {connection === 'open' && (
                  <g>
                    <line x1="326" y1="118" x2="354" y2="118" stroke="#334155" strokeWidth="3.2" strokeLinecap="round" />
                    <rect x="331" y="114" width="18" height="7" fill="#ffffff" />
                    <text x="362" y="122" fontSize="16" fontWeight="800" fill="#0f172a">
                      P_atm (Open)
                    </text>
                  </g>
                )}

                {calc.isOpenLiquidPipe && (
                  <g>
                    <line x1="62" y1="46" x2="160" y2="46" stroke="#475569" strokeDasharray="3,3" strokeWidth="1.2" />
                    <line x1="62" y1={yWell} x2="115" y2={yWell} stroke="#475569" strokeDasharray="3,3" strokeWidth="1.2" />
                    <line
                      x1="72"
                      y1="49"
                      x2="72"
                      y2={yWell - 3}
                      stroke="#475569"
                      strokeWidth="2.2"
                      markerStart="url(#manoArrowSlateStart)"
                      markerEnd="url(#manoArrowSlateEnd)"
                    />
                    <text x="64" y={(46 + yWell) / 2 + 6} fontSize="17" fontWeight="800" fill="#334155" textAnchor="end">
                      h_a
                    </text>
                  </g>
                )}

                {/* Leveled Reference Lines */}
                <line x1="92" y1={datumY} x2="480" y2={datumY} stroke="#64748b" strokeDasharray="4,4" strokeWidth="1.5" />
                <text x="86" y={datumY + 5} fontSize="14" fontWeight="700" fill="#64748b" textAnchor="end">
                  Datum
                </text>
                <line x1="115" y1={yWell} x2="495" y2={yWell} stroke="#0f172a" strokeDasharray="4,3" strokeWidth="1.4" />
                <line x1="340" y1={yTube} x2="495" y2={yTube} stroke="#0f172a" strokeDasharray="4,3" strokeWidth="1.4" />

                {/* Well drop h1 */}
                <line
                  x1="242"
                  y1={datumY + 1}
                  x2="242"
                  y2={yWell - 1}
                  stroke="#475569"
                  strokeWidth="2.2"
                  markerStart="url(#manoArrowSlateStart)"
                  markerEnd="url(#manoArrowSlateEnd)"
                />
                <text x="252" y={yWell + 18} fontSize="18" fontWeight="800" fill="#334155">
                  h₁
                </text>

                {/* Tube rise h2 */}
                <line
                  x1="382"
                  y1={yTube + 3}
                  x2="382"
                  y2={datumY - 3}
                  stroke="#dc2626"
                  strokeWidth="2.4"
                  markerStart="url(#manoArrowRedStart)"
                  markerEnd="url(#manoArrowRedEnd)"
                />
                <text x="392" y={(yTube + datumY) / 2 + 6} fontSize="19" fontWeight="800" fill="#dc2626">
                  h₂
                </text>

                {/* Overall Δh = h1 + h2 */}
                <line
                  x1="478"
                  y1={yTube + 3}
                  x2="478"
                  y2={yWell - 3}
                  stroke="#0369a1"
                  strokeWidth="2.5"
                  markerStart="url(#manoArrowBlueStart)"
                  markerEnd="url(#manoArrowBlueEnd)"
                />
                <text x="490" y={(yTube + yWell) / 2 + 6} fontSize="19" fontWeight="800" fill="#0369a1">
                  Δh = h₁+h₂
                </text>
              </g>
            );
          })()}

          {/* ================= 4. INVERTED U-TUBE MANOMETER ================= */}
          {mode === 'inverted' && (() => {
            const datumY = 165;
            const halfDeflPx = 8 + visFrac * 44;
            const yLeft = datumY - halfDeflPx;
            const yRight = datumY + halfDeflPx;
            return (
              <g>
                {/* Bottom Venturi Pipe with flowing heavy liquid ρ_f */}
                <rect x="24" y="286" width="592" height="64" rx="6" fill={pStyle.fill} stroke="#1e293b" strokeWidth="2.5" />
                <rect x="26" y="288" width="588" height="60" rx="4" fill="#ef4444" opacity={0.03 + visFrac * 0.22} />
                <polygon points="245,287 305,303 375,303 455,287" fill="#94a3b8" stroke="#334155" strokeWidth="1.5" />
                <polygon points="245,349 305,333 375,333 455,349" fill="#94a3b8" stroke="#334155" strokeWidth="1.5" />
                <text x="36" y="304" fontSize="14" fontWeight="800" fill={pStyle.dotColor}>
                  Flow (ρ_f) →
                </text>
                {Array.from({ length: 8 }).map((_, idx) => {
                  const xPos = 40 + ((idx * 74 + tick * 92) % 540);
                  const distThroat = Math.abs(xPos - 340);
                  const squeeze = Math.exp(-(distThroat * distThroat) / 3600);
                  const yPos = 319 + ((idx % 2 === 0 ? -1 : 1) * (12 * (1 - squeeze * 0.45)));
                  return (
                    <line
                      key={idx}
                      x1={xPos - 18}
                      y1={yPos}
                      x2={xPos}
                      y2={yPos}
                      stroke={pStyle.flowStroke}
                      strokeWidth="2.4"
                      markerEnd="url(#pipeFlowArrow)"
                      opacity="0.82"
                    />
                  );
                })}

                {/* Taps P1 & P2 going UPWARD */}
                <circle cx="160" cy="286" r="4.5" fill="#dc2626" />
                <text x="132" y="274" fontSize="18" fontWeight="800" fill="#dc2626">
                  P₁
                </text>
                <line x1="340" y1="286" x2="340" y2="303" stroke="#0369a1" strokeWidth="4" />
                <circle cx="340" cy="303" r="4" fill="#0369a1" />
                <text x="354" y="274" fontSize="18" fontWeight="800" fill="#0369a1">
                  P₂
                </text>

                {/* Inverted U-Tube Arch */}
                <path
                  d="M 160 286 L 160 88 A 90 40 0 0 1 340 88 L 340 286"
                  fill="none"
                  stroke="#334155"
                  strokeWidth="26"
                  strokeLinecap="round"
                />
                <path
                  d="M 160 286 L 160 88 A 90 40 0 0 1 340 88 L 340 286"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="20"
                  strokeLinecap="round"
                />

                {/* Pipe liquid ρ_f rising from bottom up to menisci */}
                <path d={`M 160 286 L 160 ${yLeft}`} fill="none" stroke={pStyle.tapFill} strokeWidth="18" />
                <path d={`M 340 286 L 340 ${yRight}`} fill="none" stroke={pStyle.tapFill} strokeWidth="18" />

                {/* Lighter Gauge Fluid ρₘ trapped in upper arch */}
                <path
                  d={`M 160 ${yLeft} L 160 88 A 90 40 0 0 1 340 88 L 340 ${yRight}`}
                  fill="none"
                  stroke={gStyle.color}
                  strokeWidth="18"
                />
                <line x1="150" y1={yLeft} x2="170" y2={yLeft} stroke="#0f172a" strokeWidth="2.5" />
                <line x1="330" y1={yRight} x2="350" y2={yRight} stroke="#0f172a" strokeWidth="2.5" />
                <text x="250" y="64" fontSize="18" fontWeight="800" fill={gaugeFluid === 'trapped_air' ? '#854d0e' : '#ffffff'} textAnchor="middle">
                  ρₘ (&lt; ρ_f)
                </text>

                {/* Leveled Dashed Lines & Δh */}
                <line x1="160" y1={yLeft} x2="432" y2={yLeft} stroke="#0f172a" strokeDasharray="4,3" strokeWidth="1.5" />
                <line x1="340" y1={yRight} x2="432" y2={yRight} stroke="#0f172a" strokeDasharray="4,3" strokeWidth="1.5" />
                <line
                  x1="416"
                  y1={yLeft + 3}
                  x2="416"
                  y2={yRight - 3}
                  stroke="#dc2626"
                  strokeWidth="2.6"
                  markerStart="url(#manoArrowRedStart)"
                  markerEnd="url(#manoArrowRedEnd)"
                />
                <text x="432" y={(yLeft + yRight) / 2 + 6} fontSize="22" fontWeight="800" fill="#dc2626">
                  Δh
                </text>
              </g>
            );
          })()}

          {/* Compact Fluid Legend Strip inside Sketch */}
          {(() => {
            const legY = mode === 'inverted' ? 16 : 286;
            return (
              <g>
                <rect x="464" y={legY} width="164" height="72" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.4" />
                <rect x="474" y={legY + 11} width="16" height="16" rx="3" fill={pStyle.tapFill} stroke={pStyle.dotColor} strokeWidth="1.5" />
                <text x="496" y={legY + 24} fontSize="14" fontWeight="800" fill="#0f172a">
                  Pipe: {pStyle.name} (ρ_f)
                </text>
                <rect x="474" y={legY + 38} width="16" height="16" rx="3" fill={gStyle.color} stroke={gStyle.stroke} strokeWidth="1.5" />
                <text x="496" y={legY + 51} fontSize="14" fontWeight="800" fill="#0f172a">
                  Gauge: {gStyle.name} (ρₘ)
                </text>
              </g>
            );
          })()}
        </svg>

        {/* Real-Time Height -> Density -> Calculated Pressure Panel */}
        <div className="mt-1 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="overflow-x-auto">
              <MathRenderer math={calc.formulaLatex} display={false} />
            </div>
            <div className="text-[18px] font-mono tabular-nums font-bold text-blue-700 dark:text-cyan-300 shrink-0">
              Δh = {calc.dhMm.toFixed(1)} mm → {pressureLabel} = {calc.pCalcFromHeight.toFixed(1)} Pa
            </div>
          </div>

          <div className="pt-1.5 border-t border-slate-100 dark:border-slate-800 text-[12px] font-mono tabular-nums text-slate-600 dark:text-slate-300 leading-relaxed space-y-0.5">
            <div>
              Live Height: Δh = {calc.dhMeters.toFixed(4)} m ({calc.dhMm.toFixed(1)} mm)
              {mode === 'inclined' ? ` · L = ${calc.slantL_M.toFixed(4)} m · θ = ${angleDeg}°` : ''}
              {mode === 'well' ? ` · h₂ = ${calc.h2WellM.toFixed(4)} m · A₂/A₁ = ${areaRatio}` : ''}
              {calc.isOpenLiquidPipe ? ` · h_a = ${calc.haMeters.toFixed(4)} m` : ''}
              {' · '}Densities: ρₘ = {rhoMano} kg/m³, ρ_f = {rhoProcess} kg/m³, g = {g} m/s²
            </div>
            <div className="font-semibold text-slate-800 dark:text-slate-100">
              {connection === 'open'
                ? pipeFluid === 'air'
                  ? mode === 'inclined'
                    ? `Real-Time Calc: P₁ = ${rhoMano} × ${g} × ${calc.slantL_M.toFixed(4)} × sin(${angleDeg}°) = ${calc.pCalcFromHeight.toFixed(1)} Pa`
                    : mode === 'well'
                    ? `Real-Time Calc: P₁ = ${rhoMano} × ${g} × ${calc.h2WellM.toFixed(4)} × (1 + ${areaRatio}) = ${calc.pCalcFromHeight.toFixed(1)} Pa`
                    : `Real-Time Calc: P₁ = ${rhoMano} × ${g} × ${calc.dhMeters.toFixed(4)} = ${calc.pCalcFromHeight.toFixed(1)} Pa`
                  : mode === 'inclined'
                  ? `Real-Time Calc: P₁ = (${rhoMano}×${g}×${calc.slantL_M.toFixed(4)}×sin${angleDeg}°) − (${rhoProcess}×${g}×${calc.haMeters.toFixed(4)}) = ${calc.pCalcFromHeight.toFixed(1)} Pa`
                  : mode === 'well'
                  ? `Real-Time Calc: P₁ = (${rhoMano}×${g}×${calc.h2WellM.toFixed(4)}×(1+${areaRatio})) − (${rhoProcess}×${g}×${calc.haMeters.toFixed(4)}) = ${calc.pCalcFromHeight.toFixed(1)} Pa`
                  : `Real-Time Calc: P₁ = (${rhoMano}×${g}×${calc.dhMeters.toFixed(4)}) − (${rhoProcess}×${g}×${calc.haMeters.toFixed(4)}) = ${calc.pCalcFromHeight.toFixed(1)} Pa`
                : mode === 'inclined'
                ? `Real-Time Calc: ΔP = (${rhoMano} − ${rhoProcess}) × ${g} × ${calc.slantL_M.toFixed(4)} × sin(${angleDeg}°) = ${calc.pCalcFromHeight.toFixed(1)} Pa`
                : mode === 'well'
                ? `Real-Time Calc: ΔP = (${rhoMano} − ${rhoProcess}) × ${g} × ${calc.h2WellM.toFixed(4)} × (1 + ${areaRatio}) = ${calc.pCalcFromHeight.toFixed(1)} Pa`
                : mode === 'inverted'
                ? `Real-Time Calc: ΔP = (${rhoProcess} − ${rhoMano}) × ${g} × ${calc.dhMeters.toFixed(4)} = ${calc.pCalcFromHeight.toFixed(1)} Pa`
                : `Real-Time Calc: ΔP = (${rhoMano} − ${rhoProcess}) × ${g} × ${calc.dhMeters.toFixed(4)} = ${calc.pCalcFromHeight.toFixed(1)} Pa`}
            </div>
          </div>
        </div>
      </div>

      {/* Right Selection Panel (No Sliders!) */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5">
        <div className="space-y-2.5">
          <div>
            <div className="text-[18px] font-bold text-slate-600 dark:text-slate-300 mb-1">
              1. Connection Type
            </div>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
              {(
                [
                  ['open', 'Open to Atm'],
                  ['differential', '2-Tap Diff']
                ] as [ConnectionMode, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleConnectionChange(id)}
                  className={`px-2 py-1.5 rounded-lg text-[18px] font-semibold transition-colors cursor-pointer ${
                    connection === id
                      ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[18px] font-bold text-slate-600 dark:text-slate-300 mb-1">
              2. Manometer Geometry
            </div>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
              {(
                [
                  ['vertical', 'Vertical U'],
                  ['inclined', 'Inclined (30°)'],
                  ['well', 'Well-Type'],
                  ['inverted', 'Inverted U']
                ] as [ManometerMode, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleModeChange(id)}
                  className={`px-2 py-1.5 rounded-lg text-[18px] font-semibold transition-colors cursor-pointer ${
                    mode === id
                      ? 'bg-white dark:bg-slate-900 text-blue-600 dark:text-cyan-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[18px] font-bold text-slate-600 dark:text-slate-300 mb-1">
              3. Pipe Fluid (ρ_f)
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {(Object.keys(PIPE_FLUIDS) as PipeFluidKey[]).map((key) => {
                const disabled = mode === 'inverted' && key === 'air';
                return (
                  <button
                    key={key}
                    type="button"
                    disabled={disabled}
                    onClick={() => handlePipeFluidChange(key)}
                    className={`px-2 py-1.5 rounded-lg text-[18px] font-semibold border transition-colors flex items-center justify-center gap-1.5 ${
                      disabled
                        ? 'opacity-40 cursor-not-allowed bg-slate-50 border-slate-200 text-slate-400'
                        : pipeFluid === key
                        ? 'bg-sky-50 dark:bg-sky-950/60 border-sky-500 text-sky-800 dark:text-sky-200 cursor-pointer'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-slate-500 shrink-0"
                      style={{ backgroundColor: PIPE_FLUIDS[key].tapFill }}
                    />
                    <span>{PIPE_FLUIDS[key].name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="text-[18px] font-bold text-slate-600 dark:text-slate-300 mb-1">
              4. Gauge Fluid (ρₘ)
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {(Object.keys(GAUGE_FLUIDS) as GaugeFluidKey[]).map((key) => {
                const disabled =
                  mode === 'inverted'
                    ? key === 'mercury' || key === 'blue_water' || (pipeFluid === 'oil' && key === 'red_oil')
                    : key === 'trapped_air' ||
                      (pipeFluid === 'water' && key !== 'mercury') ||
                      (pipeFluid === 'oil' && key === 'red_oil');
                return (
                  <button
                    key={key}
                    type="button"
                    disabled={disabled}
                    onClick={() => handleGaugeFluidChange(key)}
                    className={`px-2 py-1.5 rounded-lg text-[18px] font-semibold border transition-colors flex items-center justify-center gap-1.5 ${
                      disabled
                        ? 'opacity-40 cursor-not-allowed bg-slate-50 border-slate-200 text-slate-400'
                        : gaugeFluid === key
                        ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-500 text-blue-800 dark:text-blue-200 cursor-pointer'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 cursor-pointer'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-slate-500 shrink-0"
                      style={{ backgroundColor: GAUGE_FLUIDS[key].color }}
                    />
                    <span>{GAUGE_FLUIDS[key].name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="text-[18px] font-bold text-slate-600 dark:text-slate-300 mb-1">
              5. Pressure Pulse
            </div>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
              {(
                [
                  ['gentle', 'Normal Pulse'],
                  ['surge', 'Strong Surge']
                ] as [PulseIntensity, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPulseIntensity(id)}
                  className={`px-2 py-1 rounded-lg text-[18px] font-semibold transition-colors cursor-pointer ${
                    pulseIntensity === id
                      ? 'bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[18px]">
          <p className="text-slate-600 dark:text-slate-300 leading-snug">
            {connection === 'open'
              ? 'One tap (P₁) + open end (P_atm) measures gauge pressure at a single point; fluctuating pipe pressure shifts Δh up and down.'
              : 'Two taps (P₁ & P₂) compare pressure between two points in the pipe, shifting Δh with pressure difference.'}
          </p>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 2. OBSTRUCTION FLOW METER & VELOCITY SIMULATOR
// ============================================================================
type ObstructionType = 'orifice' | 'nozzle' | 'venturi';

const ObstructionFlowSimulator: React.FC = () => {
  const [meter, setMeter] = useState<ObstructionType>('orifice');
  const [v1, setV1] = useState<number>(2.0);
  const [beta, setBeta] = useState<number>(0.5);
  const [playing, setPlaying] = useState<boolean>(true);
  const tick = useAnimationTick(playing);

  const rho = 1000;
  const g = 9.81;
  const pipeDiaM = 0.1;

  const calc = useMemo(() => {
    const d2M = pipeDiaM * beta;
    const area1 = Math.PI * Math.pow(pipeDiaM / 2, 2);
    const area2 = Math.PI * Math.pow(d2M / 2, 2);
    const v2 = v1 / (beta * beta);
    const cd = meter === 'orifice' ? 0.61 : meter === 'nozzle' ? 0.96 : 0.985;
    const permanentLossPct =
      meter === 'orifice'
        ? Math.round((1 - beta * beta) * 85)
        : meter === 'nozzle'
        ? Math.round((1 - beta * beta) * 52)
        : 12;

    // Exact Bernoulli + Discharge Coefficient relationship matching Q = Cd * A2 * sqrt(2*dP / (rho*(1-beta^4)))
    const deltaP = (0.5 * rho * (v2 * v2 - v1 * v1)) / (cd * cd);
    const lossPa = deltaP * (permanentLossPct / 100);
    const deltaHeadM = deltaP / (rho * g);
    const lossHeadM = lossPa / (rho * g);
    const flowM3s = area1 * v1;
    const flowLps = flowM3s * 1000;

    return {
      d2M,
      area1,
      area2,
      v2,
      cd,
      permanentLossPct,
      deltaP,
      lossPa,
      deltaHeadM,
      lossHeadM,
      flowM3s,
      flowLps
    };
  }, [meter, v1, beta]);

  const p1Height = 112;
  const dropPx = Math.min(88, Math.max(10, (calc.deltaP / 95000) * 86));
  const p2Height = Math.max(16, p1Height - dropPx);
  const p3Height = Math.max(p2Height + 4, p1Height - dropPx * (calc.permanentLossPct / 100));

  const pipeTop = 178;
  const pipeCenterY = 232;
  const pipeHalfR = 54;
  const pipeBottom = pipeCenterY + pipeHalfR; // 286
  const halfThroatPx = pipeHalfR * beta;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch w-full">
      <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800 flex-wrap">
          <div className="flex items-center gap-2 text-[18px] font-bold text-slate-800 dark:text-slate-100">
            <Wind className="w-5 h-5 text-teal-600 dark:text-teal-400 shrink-0" />
            <span>Pipe Obstruction &amp; Pressure Profile</span>
          </div>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="px-2.5 py-1 rounded-md text-[18px] font-semibold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center gap-1 cursor-pointer"
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
        </div>

        <svg viewBox="0 0 640 370" className="w-full h-auto max-h-[372px] my-1 select-none">
          <defs>
            <marker id="obsArrowRedStart" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
              <path d="M 6 0 L 0 3 L 6 6 z" fill="#dc2626" />
            </marker>
            <marker id="obsArrowRedEnd" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
              <path d="M 0 0 L 6 3 L 0 6 z" fill="#dc2626" />
            </marker>
            <marker id="obsArrowNavyStart" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
              <path d="M 6 0 L 0 3 L 6 6 z" fill="#0f172a" />
            </marker>
            <marker id="obsArrowNavyEnd" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
              <path d="M 0 0 L 6 3 L 0 6 z" fill="#0f172a" />
            </marker>
          </defs>

          <rect width="640" height="370" rx="10" fill="#ffffff" />

          {/* Main Pipe Body (draw before bore taps so taps sit cleanly on top) */}
          <rect x="64" y={pipeTop} width="548" height={pipeBottom - pipeTop} fill="#e0f2fe" stroke="#0369a1" strokeWidth="2.5" />

          {/* Obstruction Geometry */}
          {meter === 'orifice' && (
            <g>
              <rect x="236" y={pipeTop} width="12" height={pipeHalfR - halfThroatPx} fill="#334155" />
              <rect x="236" y={pipeCenterY + halfThroatPx} width="12" height={pipeHalfR - halfThroatPx} fill="#334155" />
              <path
                d={`M 248 ${pipeCenterY - halfThroatPx} Q 282 ${pipeCenterY - halfThroatPx * 0.78} 302 ${pipeCenterY - halfThroatPx * 0.78} Q 365 ${pipeCenterY - halfThroatPx * 0.8} 440 ${pipeTop + 4}`}
                fill="none"
                stroke="#0284c7"
                strokeWidth="2"
                strokeDasharray="5,4"
              />
              <path
                d={`M 248 ${pipeCenterY + halfThroatPx} Q 282 ${pipeCenterY + halfThroatPx * 0.78} 302 ${pipeCenterY + halfThroatPx * 0.78} Q 365 ${pipeCenterY + halfThroatPx * 0.8} 440 ${pipeBottom - 4}`}
                fill="none"
                stroke="#0284c7"
                strokeWidth="2"
                strokeDasharray="5,4"
              />
              {[
                { cx: 280, cy: 192 },
                { cx: 326, cy: 194 },
                { cx: 280, cy: 272 },
                { cx: 326, cy: 270 }
              ].map((eddy, i) => (
                <circle
                  key={i}
                  cx={eddy.cx}
                  cy={eddy.cy}
                  r="10"
                  fill="none"
                  stroke="#e11d48"
                  strokeWidth="1.8"
                  strokeDasharray="5,4"
                  transform={`rotate(${(tick * (i % 2 === 0 ? 180 : -180)) % 360} ${eddy.cx} ${eddy.cy})`}
                />
              ))}
              <text x="320" y="314" fontSize="16" fontWeight="800" fill="#e11d48" textAnchor="middle">
                Vena Contracta + Eddies (High Loss {calc.permanentLossPct}%)
              </text>
            </g>
          )}

          {meter === 'nozzle' && (
            <g>
              <path
                d={`M 204 ${pipeTop} Q 236 ${pipeTop} 262 ${pipeCenterY - halfThroatPx} L 316 ${pipeCenterY - halfThroatPx} L 316 ${pipeTop} Z`}
                fill="#475569"
              />
              <path
                d={`M 204 ${pipeBottom} Q 236 ${pipeBottom} 262 ${pipeCenterY + halfThroatPx} L 316 ${pipeCenterY + halfThroatPx} L 316 ${pipeBottom} Z`}
                fill="#475569"
              />
              {/* Static bore tap drilled cleanly through Nozzle wall at x=296 */}
              <line x1="296" y1={pipeTop} x2="296" y2={pipeCenterY - halfThroatPx} stroke="#fecaca" strokeWidth="5" />
              <text x="320" y="314" fontSize="16" fontWeight="800" fill="#b45309" textAnchor="middle">
                Rounded Nozzle Inlet · Abrupt Exit ({calc.permanentLossPct}% Loss)
              </text>
            </g>
          )}

          {meter === 'venturi' && (
            <g>
              <polygon
                points={`186,${pipeTop} 260,${pipeCenterY - halfThroatPx} 332,${pipeCenterY - halfThroatPx} 466,${pipeTop}`}
                fill="#475569"
              />
              <polygon
                points={`186,${pipeBottom} 260,${pipeCenterY + halfThroatPx} 332,${pipeCenterY + halfThroatPx} 466,${pipeBottom}`}
                fill="#475569"
              />
              {/* Static bore tap drilled cleanly through Venturi throat wall at x=296 */}
              <line x1="296" y1={pipeTop} x2="296" y2={pipeCenterY - halfThroatPx} stroke="#fecaca" strokeWidth="5" />
              <text x="320" y="314" fontSize="16" fontWeight="800" fill="#059669" textAnchor="middle">
                Gradual 5°–7° Diffuser Cone (Best Recovery: {100 - calc.permanentLossPct}%)
              </text>
            </g>
          )}

          {/* Top 3 Piezometer Pressure Tubes */}
          {[
            { x: 118, h: p1Height, label: 'P₁ Inlet', color: '#2563eb' },
            { x: 296, h: p2Height, label: meter === 'orifice' ? 'P₂ Vena' : 'P₂ Throat', color: '#dc2626' },
            { x: 508, h: p3Height, label: 'P₃ Exit', color: '#059669' }
          ].map((tap) => (
            <g key={tap.label}>
              <rect x={tap.x - 10} y="28" width="20" height={pipeTop - 28} fill="#f8fafc" stroke="#475569" strokeWidth="2" />
              <rect x={tap.x - 7} y={pipeTop - tap.h} width="14" height={tap.h} fill={tap.color} opacity="0.84" />
              <circle cx={tap.x} cy={pipeTop} r="3.5" fill={tap.color} />
              <text x={tap.x} y="21" fontSize="16" fontWeight="800" fill={tap.color} textAnchor="middle">
                {tap.label}
              </text>
            </g>
          ))}

          {/* Δh (ΔP) Dimension Bracket between P1 and P2 levels */}
          <line x1="128" y1={pipeTop - p1Height} x2="545" y2={pipeTop - p1Height} stroke="#94a3b8" strokeDasharray="4,3" strokeWidth="1.4" />
          <line x1="204" y1={pipeTop - p2Height} x2="286" y2={pipeTop - p2Height} stroke="#dc2626" strokeDasharray="3,3" strokeWidth="1.2" />
          <line
            x1="210"
            y1={pipeTop - p1Height + 2}
            x2="210"
            y2={pipeTop - p2Height - 2}
            stroke="#dc2626"
            strokeWidth="2.2"
            markerStart="url(#obsArrowRedStart)"
            markerEnd="url(#obsArrowRedEnd)"
          />
          <text x="196" y={pipeTop - (p1Height + p2Height) / 2 + 4} fontSize="14" fontWeight="800" fill="#dc2626" textAnchor="end">
            Δh = {calc.deltaHeadM.toFixed(2)} m
          </text>

          {/* Permanent Loss Dimension Bracket between P1 datum and P3 level */}
          <line x1="518" y1={pipeTop - p3Height} x2="545" y2={pipeTop - p3Height} stroke="#e11d48" strokeDasharray="3,3" strokeWidth="1.2" />
          <line
            x1="536"
            y1={pipeTop - p1Height + 2}
            x2="536"
            y2={Math.max(pipeTop - p1Height + 4, pipeTop - p3Height - 2)}
            stroke="#e11d48"
            strokeWidth="2"
            markerStart="url(#obsArrowRedStart)"
            markerEnd="url(#obsArrowRedEnd)"
          />
          <text x="546" y={pipeTop - (p1Height + p3Height) / 2 + 5} fontSize="14" fontWeight="800" fill="#e11d48">
            Loss {calc.permanentLossPct}%
          </text>

          {/* Pipe Diameter D1 Dimension on Left & Throat Diameter d2 Dimension */}
          <line
            x1="46"
            y1={pipeTop + 3}
            x2="46"
            y2={pipeBottom - 3}
            stroke="#0f172a"
            strokeWidth="2"
            markerStart="url(#obsArrowNavyStart)"
            markerEnd="url(#obsArrowNavyEnd)"
          />
          <text x="38" y={pipeCenterY + 4} fontSize="13" fontWeight="800" fill="#0f172a" textAnchor="end">
            D₁
          </text>

          {(() => {
            const dimX = meter === 'orifice' ? 242 : 296;
            return (
              <g>
                <line
                  x1={dimX}
                  y1={pipeCenterY - halfThroatPx + 3}
                  x2={dimX}
                  y2={pipeCenterY + halfThroatPx - 3}
                  stroke="#0f172a"
                  strokeWidth="1.8"
                  markerStart="url(#obsArrowNavyStart)"
                  markerEnd="url(#obsArrowNavyEnd)"
                />
                <rect x={dimX + 6} y={pipeCenterY - 10} width="54" height="18" rx="3" fill="#ffffff" opacity="0.85" />
                <text x={dimX + 9} y={pipeCenterY + 4} fontSize="12" fontWeight="800" fill="#0f172a">
                  d₂={(calc.d2M * 1000).toFixed(0)}mm
                </text>
              </g>
            );
          })()}

          {/* Animated Streamline Particles Accelerating Through Throat */}
          {Array.from({ length: 18 }).map((_, i) => {
            const lane = (i % 3) - 1;
            const phase = (i * 0.16 + tick * v1 * 0.15) % 1;
            const x = 72 + phase * 532;

            const throatCenter = meter === 'orifice' ? 292 : 296;
            const distFromThroat = Math.abs(x - throatCenter);
            const squeeze = Math.exp(-Math.pow(distFromThroat / 72, 2));
            const effectiveHalf = 40 * (1 - squeeze * (1 - beta * 0.9));
            const y = pipeCenterY + lane * effectiveHalf * 0.72;
            const dotR = 3 + squeeze * 0.8;
            const streakLen = 8 + squeeze * (calc.v2 / v1) * 6;

            return (
              <g key={i}>
                <line x1={x - streakLen} y1={y} x2={x} y2={y} stroke={squeeze > 0.5 ? '#dc2626' : '#0284c7'} strokeWidth="1.8" />
                <circle cx={x} cy={y} r={dotR} fill={squeeze > 0.5 ? '#dc2626' : '#0369a1'} />
              </g>
            );
          })}

          {/* Bottom Velocity & Discharge Labels */}
          <text x="120" y="350" fontSize="16" fontWeight="800" fill="#0369a1" textAnchor="middle">
            v₁ = {v1.toFixed(1)} m/s
          </text>
          <text x="320" y="350" fontSize="16" fontWeight="800" fill="#dc2626" textAnchor="middle">
            v₂ = {calc.v2.toFixed(2)} m/s
          </text>
          <text x="520" y="350" fontSize="16" fontWeight="800" fill="#0369a1" textAnchor="middle">
            Q = {calc.flowLps.toFixed(1)} L/s
          </text>
        </svg>

        {/* Live Formula & Full ΔP Parameter Values (compact small font for hand-checking) */}
        <div className="mt-1 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="overflow-x-auto">
              <MathRenderer math={String.raw`Q = C_d A_2 \sqrt{\frac{2\Delta P}{\rho(1-\beta^4)}}`} display={false} />
            </div>
            <div className="text-[17px] font-mono tabular-nums font-bold text-teal-700 dark:text-teal-300 shrink-0">
              C_d={calc.cd} · ΔP={(calc.deltaP / 1000).toFixed(2)} kPa
            </div>
          </div>

          <div className="pt-1.5 border-t border-slate-100 dark:border-slate-800 text-[12px] font-mono tabular-nums text-slate-600 dark:text-slate-300 leading-relaxed space-y-0.5">
            <div>
              Values: D₁ = 100 mm (A₁ = {(calc.area1 * 1e3).toFixed(3)}×10⁻³ m²) · d₂ = {(calc.d2M * 1000).toFixed(1)} mm (A₂ = {(calc.area2 * 1e3).toFixed(3)}×10⁻³ m²) · β = {beta.toFixed(2)} · ρ = {rho} kg/m³ · Cd = {calc.cd}
            </div>
            <div className="font-semibold text-slate-800 dark:text-slate-100">
              Calc: ΔP = ½·ρ·(v₂²−v₁²)/Cd² = 0.5×{rho}×({calc.v2.toFixed(2)}²−{v1.toFixed(2)}²)/{calc.cd}² = {calc.deltaP.toFixed(0)} Pa ({(calc.deltaP / 1000).toFixed(2)} kPa) · Δh = {calc.deltaHeadM.toFixed(3)} m · Loss = {(calc.lossPa / 1000).toFixed(2)} kPa
            </div>
          </div>
        </div>
      </div>

      {/* Right Control Panel */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5">
        <div className="space-y-3">
          <div>
            <div className="text-[18px] font-bold text-slate-600 dark:text-slate-300 mb-1.5">
              Obstruction Meter
            </div>
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
              {(
                [
                  ['orifice', 'Orifice'],
                  ['nozzle', 'Nozzle'],
                  ['venturi', 'Venturi']
                ] as [ObstructionType, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setMeter(id)}
                  className={`px-2 py-1.5 rounded-lg text-[18px] font-semibold transition-colors cursor-pointer ${
                    meter === id
                      ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[18px] font-semibold mb-1">
              <span className="text-slate-700 dark:text-slate-300">Inlet Speed (v₁)</span>
              <span className="font-mono tabular-nums text-blue-600 dark:text-cyan-400">{v1.toFixed(1)} m/s</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={4.5}
              step={0.1}
              value={v1}
              onChange={(e) => setV1(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-[18px] font-semibold mb-1">
              <span className="text-slate-700 dark:text-slate-300">Ratio (β = d₂/D₁)</span>
              <span className="font-mono tabular-nums text-rose-600 dark:text-rose-400">{beta.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={0.35}
              max={0.75}
              step={0.05}
              value={beta}
              onChange={(e) => setBeta(Number(e.target.value))}
              className="w-full accent-rose-600 cursor-pointer"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-[18px] text-slate-600 dark:text-slate-400">Throat Speed</div>
              <div className="text-[19px] font-bold font-mono tabular-nums text-rose-600 dark:text-rose-400">
                {calc.v2.toFixed(2)} m/s
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="text-[18px] text-slate-600 dark:text-slate-400">Head Loss</div>
              <div className="text-[19px] font-bold font-mono tabular-nums text-amber-600 dark:text-amber-400">
                {calc.permanentLossPct}% ΔP
              </div>
            </div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[18px] space-y-1">
          <div className="font-bold text-slate-900 dark:text-white">Physical Takeaway:</div>
          <p className="text-slate-600 dark:text-slate-300 leading-snug">
            {meter === 'orifice'
              ? `Sharp plate contracts jet (Cd=0.61), creating high ΔP=${(calc.deltaP / 1000).toFixed(1)} kPa and ~${calc.permanentLossPct}% permanent loss.`
              : meter === 'nozzle'
              ? `Rounded inlet raises Cd=0.96, while abrupt exit causes moderate eddies (${calc.permanentLossPct}% loss).`
              : `Long 5°–7° diffuser recovers 88% of pressure (only 12% permanent head loss).`}
          </p>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 3. OPTICAL FLOW VISUALIZATION SIMULATOR (PIV · Z-TYPE SCHLIEREN · BOS)
// ============================================================================
type VisMode = 'piv' | 'schlieren' | 'bos';
type SchlierenSubject = 'plume' | 'shock';

const FlowVisualizationSimulator: React.FC = () => {
  const [visMode, setVisMode] = useState<VisMode>('piv');
  const [playing, setPlaying] = useState<boolean>(true);

  const clock = useAnimationTick(playing);
  const flowSpeed = 1.6;
  const flowPhase = clock * flowSpeed;
  const seedingOn = true;
  const showVectors = true;
  const knifeEdgePct = 50;
  const schlierenSubject: SchlierenSubject = 'plume';
  const bosDistorted = true;

  // Twin-pulse PIV timing cycle: Pulse 1 -> Δt delay -> Pulse 2 -> Computer readout
  const pulseCycle = (clock * 1.35) % 2.4;
  const isPulse1 = pulseCycle < 0.45;
  const isDeltaTGap = pulseCycle >= 0.45 && pulseCycle < 0.9;
  const isPulse2 = pulseCycle >= 0.9 && pulseCycle < 1.35;
  const isFlashActive = isPulse1 || isPulse2;

  const freestreamMs = +(flowSpeed * 11.5).toFixed(1);
  const maxCamberMs = +(freestreamMs * 1.36).toFixed(1);
  const deltaTUs = Math.max(10, Math.round(32 / flowSpeed));
  const pixelShiftPx = +(flowSpeed * 3.8).toFixed(1);

  const knifeOffsetPx = ((50 - knifeEdgePct) / 40) * 14;
  const bgBrightness = Math.max(0.14, Math.min(0.92, (100 - knifeEdgePct) / 100));

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch w-full">
      {/* Left Textbook Schematic + Live Optical & Computer Simulation Stage */}
      <div className="lg:col-span-8 flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800 flex-wrap">
          <div className="flex items-center gap-2 text-[18px] font-bold text-slate-800 dark:text-slate-100">
            <Eye className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>
              {visMode === 'piv'
                ? 'Textbook PIV Setup: Seeding → Laser Sheet → Camera → Computer'
                : visMode === 'schlieren'
                ? 'Textbook Z-Type Schlieren: Lamp → M₁ → Test Zone → M₂ → Knife-Edge → PC'
                : 'Textbook BOS Setup: Dot Board → Refracted Rays → Camera → DIC Computer'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="px-2.5 py-1 rounded-md text-[18px] font-semibold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center gap-1 cursor-pointer"
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
        </div>

        <svg viewBox="0 0 760 440" className="w-full h-auto max-h-[430px] my-1 select-none">
          <defs>
            <marker id="fvArrowGreen" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
              <path d="M 0 0 L 6 3 L 0 6 z" fill="#22c55e" />
            </marker>
            <marker id="fvArrowCyan" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
              <path d="M 0 0 L 6 3 L 0 6 z" fill="#38bdf8" />
            </marker>
            <marker id="fvArrowAmber" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
              <path d="M 0 0 L 6 3 L 0 6 z" fill="#facc15" />
            </marker>
            <marker id="fvArrowRed" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
              <path d="M 0 0 L 6 3 L 0 6 z" fill="#ef4444" />
            </marker>
            <marker id="fvArrowSlate" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
              <path d="M 0 0 L 6 3 L 0 6 z" fill="#475569" />
            </marker>
            <marker id="fvArrowOrange" markerWidth="6" markerHeight="6" refX="4" refY="3" orient="auto">
              <path d="M 0 0 L 6 3 L 0 6 z" fill="#ea580c" />
            </marker>
            <linearGradient id="laserSheetGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#4ade80" stopOpacity={isFlashActive ? 0.52 : 0.14} />
              <stop offset="100%" stopColor="#22c55e" stopOpacity={isFlashActive ? 0.24 : 0.05} />
            </linearGradient>
            <linearGradient id="schlierenBgGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="100%" stopColor="#fef3c7" />
            </linearGradient>
          </defs>

          {/* ================= MODE 1: TEXTBOOK 2D PIV HARDWARE CHAIN ================= */}
          {visMode === 'piv' && (
            <g>
              <rect width="760" height="440" rx="10" fill="#0b1120" />

              {/* 1. Nd:YAG Double-Pulsed Laser Head (Top-Left) */}
              <rect x="18" y="20" width="132" height="54" rx="7" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
              {/* Laser cooling fins */}
              {[34, 48, 62, 76, 90].map((fx) => (
                <line key={fx} x1={fx} y1="20" x2={fx} y2="28" stroke="#475569" strokeWidth="3" />
              ))}
              <rect x="148" y="39" width="10" height="16" rx="2" fill="#94a3b8" />
              <circle
                cx="34"
                cy="47"
                r="5.5"
                fill={isPulse1 ? '#22c55e' : isPulse2 ? '#4ade80' : '#334155'}
              />
              <text x="88" y="44" fontSize="14" fontWeight="800" fill="#f8fafc" textAnchor="middle">
                Nd:YAG Laser
              </text>
              <text x="88" y="63" fontSize="13" fontWeight="700" fill="#4ade80" textAnchor="middle">
                532 nm Twin-Pulse
              </text>

              {/* 2. Sheet-Forming Optics (Spherical + Cylindrical Lens + 45° Mirror) */}
              {/* Horizontal raw laser beam */}
              <line
                x1="158"
                y1="47"
                x2="310"
                y2="47"
                stroke="#4ade80"
                strokeWidth={isFlashActive ? 5 : 2.2}
                opacity={isFlashActive ? 0.95 : 0.4}
              />
              {/* Spherical Lens */}
              <ellipse cx="206" cy="47" rx="5" ry="17" fill="#38bdf8" fillOpacity="0.4" stroke="#7dd3fc" strokeWidth="1.6" />
              <text x="206" y="15" fontSize="12" fontWeight="700" fill="#bae6fd" textAnchor="middle">
                Sph. Lens
              </text>
              {/* Cylindrical Lens */}
              <path d="M 244 30 Q 256 47 244 64 L 240 64 L 240 30 Z" fill="#38bdf8" fillOpacity="0.45" stroke="#7dd3fc" strokeWidth="1.6" />
              <text x="252" y="82" fontSize="12" fontWeight="700" fill="#bae6fd" textAnchor="middle">
                Cyl. Sheet Lens
              </text>
              {/* 45 deg Dichroic Mirror */}
              <line x1="296" y1="33" x2="324" y2="61" stroke="#e2e8f0" strokeWidth="4.5" strokeLinecap="round" />
              <text x="310" y="22" fontSize="12" fontWeight="700" fill="#e2e8f0" textAnchor="middle">
                45° Mirror
              </text>

              {/* Expanding 2D Laser Light Sheet slicing vertically into Test Section */}
              <polygon
                points="310,47 188,104 432,104"
                fill="#22c55e"
                opacity={isFlashActive ? 0.34 : 0.09}
              />
              <rect
                x="188"
                y="104"
                width="244"
                height="138"
                fill="url(#laserSheetGrad)"
                stroke="#22c55e"
                strokeWidth={isFlashActive ? 1.8 : 0.9}
                strokeDasharray="5,4"
              />
              <text x="394" y="96" fontSize="12" fontWeight="800" fill="#86efac" textAnchor="middle">
                Laser Sheet (~1 mm)
              </text>

              {/* Timing Badge Top-Right of Tunnel */}
              <rect x="382" y="18" width="110" height="32" rx="6" fill="#0f172a" stroke={isFlashActive ? '#22c55e' : '#334155'} strokeWidth="1.5" />
              <text x="437" y="39" fontSize="13" fontWeight="800" fill={isPulse1 ? '#4ade80' : isPulse2 ? '#86efac' : isDeltaTGap ? '#facc15' : '#38bdf8'} textAnchor="middle">
                {isPulse1 ? 'PULSE 1 (t₁)' : isDeltaTGap ? `GAP Δt=${deltaTUs}μs` : isPulse2 ? 'PULSE 2 (t₂)' : 'READOUT'}
              </text>

              {/* 3. Wind Tunnel Duct & Optical Quartz Test Window */}
              {/* Tunnel Walls */}
              <path d="M 18 96 L 166 104 L 454 104 L 490 96" fill="none" stroke="#64748b" strokeWidth="3" />
              <path d="M 18 250 L 166 242 L 454 242 L 490 250" fill="none" stroke="#64748b" strokeWidth="3" />
              <rect x="166" y="104" width="288" height="138" fill="#0f172a" fillOpacity="0.45" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="6,3" />

              {/* Explicit Airflow Direction Arrows (Inlet & Downstream Exit) */}
              <text x="42" y="120" fontSize="12" fontWeight="800" fill="#38bdf8" textAnchor="middle">
                Airflow →
              </text>
              {[142, 174, 206].map((ay) => (
                <line
                  key={`in-${ay}`}
                  x1="20"
                  y1={ay}
                  x2="56"
                  y2={ay}
                  stroke="#38bdf8"
                  strokeWidth="2.4"
                  markerEnd="url(#fvArrowCyan)"
                />
              ))}
              {/* Moving streamline direction arrows upstream of laser sheet */}
              {[136, 174, 212].map((sy, idx) => {
                const sx = 96 + ((flowPhase * 42 + idx * 24) % 62);
                return (
                  <line
                    key={`mid-${sy}`}
                    x1={sx}
                    y1={sy}
                    x2={sx + 20}
                    y2={sy}
                    stroke="#38bdf8"
                    strokeWidth="2"
                    opacity="0.7"
                    markerEnd="url(#fvArrowCyan)"
                  />
                );
              })}
              {/* Downstream exit flow arrows */}
              {[142, 174, 206].map((ay) => (
                <line
                  key={`out-${ay}`}
                  x1="440"
                  y1={ay}
                  x2="478"
                  y2={ay}
                  stroke="#38bdf8"
                  strokeWidth="2.4"
                  markerEnd="url(#fvArrowCyan)"
                />
              ))}
              <text x="462" y="232" fontSize="12" fontWeight="800" fill="#38bdf8" textAnchor="middle">
                Exit →
              </text>
              <text x="454" y="122" fontSize="12" fontWeight="700" fill="#94a3b8" textAnchor="end">
                Quartz Window
              </text>

              {/* 4. Seeding Generator (Laskin Nozzle Atomizer) + Feed Pipe + Injection Rake */}
              <rect x="16" y="280" width="98" height="72" rx="7" fill="#1e293b" stroke="#38bdf8" strokeWidth="1.8" />
              <rect x="24" y="314" width="82" height="30" rx="4" fill="#0369a1" fillOpacity="0.45" />
              <text x="65" y="299" fontSize="13" fontWeight="800" fill="#f8fafc" textAnchor="middle">
                Atomizer
              </text>
              <text x="65" y="334" fontSize="12" fontWeight="700" fill="#bae6fd" textAnchor="middle">
                1–5 μm Fog
              </text>
              {/* Seeding tube rising to injection rake */}
              <path d="M 65 280 L 65 242 L 74 232 L 74 120" fill="none" stroke={seedingOn ? '#7dd3fc' : '#475569'} strokeWidth="5" strokeLinecap="round" />
              <rect x="69" y="120" width="10" height="110" rx="4" fill="#334155" stroke="#94a3b8" strokeWidth="1.4" />
              {/* Seeding Rake Nozzles */}
              {[136, 160, 184, 208].map((ny) => (
                <line key={ny} x1="79" y1={ny} x2="88" y2={ny} stroke={seedingOn ? '#bae6fd' : '#64748b'} strokeWidth="2.5" />
              ))}
              <text x="74" y="268" fontSize="12" fontWeight="700" fill={seedingOn ? '#7dd3fc' : '#f87171'} textAnchor="middle">
                {seedingOn ? 'Seeding Rake' : 'Seeding OFF'}
              </text>

              {/* NACA Airfoil Test Model inside Laser Plane */}
              <path
                d="M 228 176 Q 292 142 384 176 Q 292 188 228 176 Z"
                fill="#475569"
                stroke="#cbd5e1"
                strokeWidth="2"
              />

              {/* Seeded Tracer Particles (Strictly Unidirectional L -> R) */}
              {seedingOn &&
                Array.from({ length: 42 }).map((_, idx) => {
                  const row = Math.floor(idx / 7);
                  const col = idx % 7;
                  const x = 88 + ((col * 56 + flowPhase * 86 + row * 19) % 392);
                  const baseY = 120 + row * 21;
                  const dx = x - 296;
                  const dy = baseY - 174;
                  const nearWing = Math.exp(-(dx * dx) / 7200) * Math.exp(-(dy * dy) / 2200);
                  const yDefl = baseY + (dy >= 0 ? 1 : -1) * nearWing * 22;
                  const wakeSwirl =
                    x > 382 && Math.abs(dy) < 34 ? Math.sin(clock * 6 + idx) * 8 : 0;
                  const py = Math.max(110, Math.min(234, yDefl + wakeSwirl));

                  const inSheet = x >= 190 && x <= 430;
                  const litByLaser = inSheet && isFlashActive;
                  const localVecLen = 10 + flowSpeed * 8 + (dy < 0 ? nearWing * 11 : 0);

                  return (
                    <g key={idx}>
                      {litByLaser && (
                        <>
                          <circle cx={x} cy={py} r="6.2" fill="#4ade80" opacity="0.28" />
                          {/* 90 deg scattered Mie ray toward camera */}
                          {idx % 4 === 0 && (
                            <line
                              x1={x}
                              y1={py + 4}
                              x2={310 + (x - 310) * 0.2}
                              y2="266"
                              stroke="#4ade80"
                              strokeWidth="0.9"
                              strokeDasharray="3,4"
                              opacity="0.45"
                            />
                          )}
                        </>
                      )}
                      <circle
                        cx={x}
                        cy={py}
                        r={litByLaser ? 2.9 : 2.1}
                        fill={litByLaser ? '#bbf7d0' : inSheet ? '#4ade80' : '#94a3b8'}
                        opacity={litByLaser ? 1 : inSheet ? 0.65 : 0.45}
                      />
                      {showVectors && inSheet && (
                        <line
                          x1={x}
                          y1={py}
                          x2={x + localVecLen}
                          y2={py + wakeSwirl * 0.35}
                          stroke={dy < 0 && nearWing > 0.25 ? '#facc15' : '#38bdf8'}
                          strokeWidth="1.6"
                          markerEnd={dy < 0 && nearWing > 0.25 ? 'url(#fvArrowAmber)' : 'url(#fvArrowCyan)'}
                        />
                      )}
                    </g>
                  );
                })}

              {/* 5. High-Speed Dual-Frame CCD/CMOS Camera + 532nm Filter + Lens (Bottom-Center) */}
              {/* FOV Cone */}
              <polygon points="282,268 188,242 432,242 338,268" fill="#38bdf8" opacity={isFlashActive && seedingOn ? 0.14 : 0.04} />
              {/* 532nm Bandpass Filter */}
              <rect x="278" y="266" width="64" height="8" rx="2" fill="#16a34a" stroke="#86efac" strokeWidth="1.4" />
              <text x="352" y="274" fontSize="12" fontWeight="700" fill="#86efac">
                532 nm Filter
              </text>
              {/* Objective Lens */}
              <rect x="284" y="274" width="52" height="18" rx="3" fill="#334155" stroke="#94a3b8" strokeWidth="1.6" />
              <ellipse cx="310" cy="283" rx="20" ry="5" fill="#38bdf8" fillOpacity="0.45" />
              <text x="346" y="291" fontSize="12" fontWeight="700" fill="#cbd5e1">
                Lens
              </text>
              {/* Camera Body + Sensor */}
              <rect x="266" y="292" width="88" height="58" rx="6" fill="#1e293b" stroke="#60a5fa" strokeWidth="2" />
              <rect
                x="284"
                y="298"
                width="52"
                height="12"
                rx="2"
                fill={isFlashActive && seedingOn ? '#4ade80' : '#0f172a'}
                stroke="#38bdf8"
                strokeWidth="1.2"
              />
              <text x="310" y="328" fontSize="13" fontWeight="800" fill="#f8fafc" textAnchor="middle">
                Dual-Frame
              </text>
              <text x="310" y="344" fontSize="12" fontWeight="700" fill="#60a5fa" textAnchor="middle">
                CMOS Camera
              </text>

              {/* 6. Synchronizer / Pulse Delay Controller + BNC Trigger Cables */}
              <rect x="132" y="368" width="136" height="54" rx="7" fill="#1e293b" stroke="#f59e0b" strokeWidth="1.8" />
              <text x="200" y="391" fontSize="13" fontWeight="800" fill="#fef08a" textAnchor="middle">
                Synchronizer
              </text>
              <text x="200" y="410" fontSize="12" fontWeight="700" fill="#cbd5e1" textAnchor="middle">
                Trigger t₁, t₂ (Δt)
              </text>
              {/* Sync Cable -> Laser */}
              <path d="M 132 395 L 12 395 L 12 47 L 18 47" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="4,3" />
              {/* Sync Cable -> Camera */}
              <path d="M 268 386 L 310 386 L 310 350" fill="none" stroke="#f59e0b" strokeWidth="1.8" strokeDasharray="4,3" />
              {/* Camera Link Data Cable -> Computer */}
              <path d="M 354 322 L 474 322 L 474 388 L 502 388" fill="none" stroke="#38bdf8" strokeWidth="2.4" markerEnd="url(#fvArrowCyan)" />
              <text x="424" y="314" fontSize="12" fontWeight="700" fill="#7dd3fc" textAnchor="middle">
                Frame A &amp; B Data
              </text>

              {/* 7. Computer / Cross-Correlation Processor Monitor (Right Panel) */}
              <rect x="504" y="18" width="240" height="404" rx="10" fill="#1e293b" stroke="#64748b" strokeWidth="2.2" />
              <rect x="514" y="28" width="220" height="384" rx="6" fill="#020617" />
              <text x="624" y="48" fontSize="14" fontWeight="800" fill="#38bdf8" textAnchor="middle">
                Computer: PIV Processor
              </text>

              {/* Sub-panel A: Zoomed 32x32 Interrogation Window */}
              <rect x="524" y="58" width="200" height="106" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="1.4" />
              <text x="532" y="75" fontSize="12" fontWeight="700" fill="#cbd5e1">
                1. Interrogation Cell (t₁ → t₂)
              </text>
              {/* Grid lines */}
              {[574, 624, 674].map((gx) => (
                <line key={gx} x1={gx} y1="82" x2={gx} y2="156" stroke="#1e293b" strokeWidth="1" />
              ))}
              {[106, 131].map((gy) => (
                <line key={gy} x1="532" y1={gy} x2="716" y2={gy} stroke="#1e293b" strokeWidth="1" />
              ))}
              {seedingOn ? (
                [
                  { x1: 546, y1: 98, dx: pixelShiftPx * 2.2, dy: -2 },
                  { x1: 598, y1: 118, dx: pixelShiftPx * 2.4, dy: -3 },
                  { x1: 650, y1: 102, dx: pixelShiftPx * 2.1, dy: 1 },
                  { x1: 568, y1: 140, dx: pixelShiftPx * 2.0, dy: 2 },
                  { x1: 632, y1: 142, dx: pixelShiftPx * 2.2, dy: 0 }
                ].map((pt, i) => (
                  <g key={i}>
                    {/* Frame 1 position (cyan ring) */}
                    <circle cx={pt.x1} cy={pt.y1} r="4" fill="none" stroke="#38bdf8" strokeWidth="1.8" />
                    {/* Displacement vector Δs */}
                    <line
                      x1={pt.x1}
                      y1={pt.y1}
                      x2={pt.x1 + pt.dx}
                      y2={pt.y1 + pt.dy}
                      stroke="#facc15"
                      strokeWidth="1.6"
                    />
                    {/* Frame 2 position (bright green dot) */}
                    <circle cx={pt.x1 + pt.dx} cy={pt.y1 + pt.dy} r="3.5" fill="#4ade80" />
                  </g>
                ))
              ) : (
                <text x="624" y="124" fontSize="13" fontWeight="700" fill="#f87171" textAnchor="middle">
                  No Seeded Particles!
                </text>
              )}

              {/* Sub-panel B: 2D Cross-Correlation Peak R(Δx, Δy) */}
              <rect x="524" y="172" width="200" height="104" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="1.4" />
              <text x="532" y="189" fontSize="12" fontWeight="700" fill="#cbd5e1">
                2. Cross-Correlation Peak R(Δs)
              </text>
              <line x1="538" y1="258" x2="710" y2="258" stroke="#475569" strokeWidth="1.4" />
              {seedingOn ? (
                (() => {
                  const peakX = 562 + flowSpeed * 32;
                  return (
                    <g>
                      <path
                        d={`M 538 256 L ${peakX - 24} 255 Q ${peakX - 10} 252 ${peakX} 200 Q ${peakX + 10} 252 ${peakX + 24} 255 L 710 256`}
                        fill="#22c55e"
                        fillOpacity="0.28"
                        stroke="#4ade80"
                        strokeWidth="2.2"
                      />
                      <line x1={peakX} y1="200" x2={peakX} y2="258" stroke="#facc15" strokeDasharray="3,3" strokeWidth="1.2" />
                      <text x={peakX} y="272" fontSize="12" fontWeight="800" fill="#facc15" textAnchor="middle">
                        Δs = {pixelShiftPx} px
                      </text>
                    </g>
                  );
                })()
              ) : (
                <path d="M 538 255 Q 624 252 710 256" fill="none" stroke="#ef4444" strokeWidth="1.8" />
              )}

              {/* Sub-panel C: Computed Velocity Vector Output */}
              <rect x="524" y="284" width="200" height="118" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="1.4" />
              <text x="532" y="302" fontSize="12" fontWeight="700" fill="#cbd5e1">
                3. Velocity Map V = Δs / (M·Δt)
              </text>
              <path d="M 578 346 Q 618 326 672 346 Q 618 354 578 346 Z" fill="#334155" stroke="#94a3b8" strokeWidth="1.2" />
              {seedingOn &&
                [318, 336, 366].map((ry) =>
                  [544, 588, 636, 680].map((rx) => (
                    <line
                      key={`${rx}-${ry}`}
                      x1={rx}
                      y1={ry}
                      x2={rx + 10 + flowSpeed * 4}
                      y2={ry}
                      stroke={ry === 318 ? '#facc15' : '#38bdf8'}
                      strokeWidth="1.6"
                      markerEnd={ry === 318 ? 'url(#fvArrowAmber)' : 'url(#fvArrowCyan)'}
                    />
                  ))
                )}
              <text x="624" y="392" fontSize="12.5" fontWeight="800" fill={seedingOn ? '#4ade80' : '#f87171'} textAnchor="middle">
                {seedingOn ? `V∞ = ${freestreamMs} · Peak = ${maxCamberMs} m/s` : 'V = 0 (Seed Required)'}
              </text>
            </g>
          )}

          {/* ================= MODE 2: TEXTBOOK Z-TYPE MIRROR SCHLIEREN ================= */}
          {visMode === 'schlieren' && (
            <g>
              <rect width="760" height="440" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />

              {/* 1. Light Source + Condenser Lens + Entrance Slit (Top-Left at focal distance f₁) */}
              <rect x="18" y="28" width="52" height="40" rx="6" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
              <circle cx="44" cy="48" r="9" fill="#facc15" stroke="#b45309" strokeWidth="1.6" />
              <text x="44" y="20" fontSize="13" fontWeight="800" fill="#854d0e" textAnchor="middle">
                Lamp
              </text>
              {/* Condenser Lens */}
              <ellipse cx="82" cy="48" rx="4.5" ry="15" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.5" />
              {/* Entrance Slit Plate */}
              <line x1="98" y1="24" x2="98" y2="42" stroke="#0f172a" strokeWidth="4" />
              <line x1="98" y1="54" x2="98" y2="72" stroke="#0f172a" strokeWidth="4" />
              <text x="98" y="88" fontSize="12" fontWeight="800" fill="#0f172a" textAnchor="middle">
                Slit (f₁)
              </text>

              {/* Diverging Light Cone from Slit -> Mirror M₁ */}
              <polygon points="98,48 64,126 64,274" fill="#fef08a" opacity="0.55" />
              <line x1="98" y1="48" x2="64" y2="128" stroke="#eab308" strokeWidth="1.8" />
              <line x1="98" y1="48" x2="64" y2="200" stroke="#eab308" strokeWidth="1.8" />
              <line x1="98" y1="48" x2="64" y2="272" stroke="#eab308" strokeWidth="1.8" />

              {/* 2. Parabolic Mirror M₁ (Collimating) */}
              <path d="M 74 118 Q 50 200 74 282" fill="none" stroke="#1d4ed8" strokeWidth="8" strokeLinecap="round" />
              <text x="58" y="304" fontSize="14" fontWeight="800" fill="#1e40af" textAnchor="middle">
                Parabolic M₁
              </text>

              {/* 3. Test Section (Parallel Collimated Beam Zone) */}
              <rect x="176" y="114" width="182" height="172" rx="6" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="5,4" />
              <text x="267" y="106" fontSize="13" fontWeight="800" fill="#334155" textAnchor="middle">
                Test Zone (Zero Seeding · ∇ρ)
              </text>

              {/* Test Phenomenon: Heated Plume or Supersonic Wedge Shock */}
              {schlierenSubject === 'plume' ? (
                <g>
                  <rect x="260" y="256" width="14" height="30" fill="#e2e8f0" stroke="#475569" strokeWidth="1.5" />
                  <path
                    d={`M 267 256 Q ${261 + Math.sin(clock * 6) * 3} 238 267 228 Q ${273 + Math.sin(clock * 6) * 3} 238 267 256`}
                    fill="#f97316"
                  />
                  <path
                    d={`M 267 226 Q ${248 + Math.sin(flowPhase * 3.2) * 14} 172 267 120 Q ${286 + Math.cos(flowPhase * 3.2) * 14} 172 267 226`}
                    fill="#fb923c"
                    opacity="0.28"
                  />
                  {/* Strictly upward-rising thermal plume eddies */}
                  {[0, 1, 2, 3].map((i) => {
                    const rise = (i * 0.25 + flowPhase * 0.52) % 1;
                    const py = 232 - rise * 108;
                    const px = 267 + Math.sin(flowPhase * 3 + i * 1.7) * (4 + rise * 7);
                    return (
                      <circle
                        key={`sch-puff-${i}`}
                        cx={px}
                        cy={py}
                        r={4.5 + rise * 5}
                        fill="#ea580c"
                        opacity={(1 - rise) * 0.36}
                      />
                    );
                  })}
                  {/* Explicit Upward Buoyant Flow Direction Arrows */}
                  <line
                    x1="210"
                    y1="254"
                    x2="210"
                    y2="144"
                    stroke="#ea580c"
                    strokeWidth="2.4"
                    strokeDasharray="6,4"
                    markerEnd="url(#fvArrowOrange)"
                  />
                  <line
                    x1="324"
                    y1="254"
                    x2="324"
                    y2="144"
                    stroke="#ea580c"
                    strokeWidth="2.4"
                    strokeDasharray="6,4"
                    markerEnd="url(#fvArrowOrange)"
                  />
                  <text x="210" y="131" fontSize="12" fontWeight="800" fill="#c2410c" textAnchor="middle">
                    Flow ↑
                  </text>
                  <text x="324" y="131" fontSize="12" fontWeight="800" fill="#c2410c" textAnchor="middle">
                    Flow ↑
                  </text>
                  <text x="267" y="304" fontSize="13" fontWeight="800" fill="#c2410c" textAnchor="middle">
                    Heated Plume (∂ρ/∂y)
                  </text>
                </g>
              ) : (
                <g>
                  <polygon points="212,200 264,174 264,226" fill="#475569" stroke="#0f172a" strokeWidth="1.5" />
                  {/* Oblique Shock Lines */}
                  <line x1="212" y1="200" x2="344" y2="124" stroke="#dc2626" strokeWidth="2.6" strokeDasharray="6,3" />
                  <line x1="212" y1="200" x2="344" y2="276" stroke="#dc2626" strokeWidth="2.6" strokeDasharray="6,3" />
                  <text x="267" y="304" fontSize="13" fontWeight="800" fill="#dc2626" textAnchor="middle">
                    Mach Shock Cone (∇n)
                  </text>
                </g>
              )}

              {/* Parallel Collimated Rays M₁ -> Test Zone -> Refracted Rays -> M₂ -> Knife-Edge -> Camera */}
              {[-62, -40, -18, 4, 26, 48, 68].map((offset, idx) => {
                const y = 200 + offset;
                const inGradientZone =
                  schlierenSubject === 'plume'
                    ? idx >= 1 && idx <= 5
                    : idx >= 1 && idx <= 5;
                // Animated refraction angle ε proportional to density gradient ∂ρ/∂y
                const bend = inGradientZone
                  ? (schlierenSubject === 'plume'
                      ? Math.sin(flowPhase * 3.4 + idx * 1.1) * 13
                      : (idx % 2 === 0 ? -1 : 1) * (9 + Math.sin(flowPhase * 4 + idx) * 4))
                  : 0;

                const yAtM2 = y + bend;
                // Focal plane at knife-edge (x=368, y=354)
                // Positive bend (downward) lands lower at focal plane (hits knife-edge blade!)
                // Negative bend (upward) clears above the blade -> passes to camera!
                const focalHitY = 354 + bend * 1.15;
                const knifeTipY = 354 + knifeOffsetPx;
                const isBlockedByKnife = focalHitY > knifeTipY;
                const rayColor =
                  Math.abs(bend) > 4
                    ? isBlockedByKnife
                      ? '#dc2626'
                      : '#16a34a'
                    : '#eab308';

                return (
                  <g key={idx}>
                    {/* Parallel collimated segment M1 -> Test Zone */}
                    <line x1="64" y1={y} x2="266" y2={y} stroke="#eab308" strokeWidth="1.8" opacity="0.85" />
                    {/* Refracted segment Test Zone -> Mirror M2 */}
                    <line x1="266" y1={y} x2="466" y2={yAtM2} stroke={rayColor} strokeWidth="2" opacity="0.9" />
                    {/* Converging segment M2 -> Focal Knife-Edge Plane (x=368) */}
                    <line
                      x1="466"
                      y1={yAtM2}
                      x2="368"
                      y2={focalHitY}
                      stroke={rayColor}
                      strokeWidth="1.6"
                      opacity="0.85"
                    />
                    {/* Rays that clear above the razor knife-edge continue through Imaging Lens -> Camera */}
                    {!isBlockedByKnife && (
                      <line
                        x1="368"
                        y1={focalHitY}
                        x2="460"
                        y2={354 + (focalHitY - 354) * 0.45}
                        stroke={rayColor}
                        strokeWidth="1.6"
                        opacity="0.85"
                      />
                    )}
                  </g>
                );
              })}

              {/* 4. Parabolic Mirror M₂ (Focusing) */}
              <path d="M 456 118 Q 480 200 456 282" fill="none" stroke="#1d4ed8" strokeWidth="8" strokeLinecap="round" />
              <text x="466" y="304" fontSize="14" fontWeight="800" fill="#1e40af" textAnchor="middle">
                Parabolic M₂
              </text>

              {/* 5. Razor Knife-Edge at Focal Plane f₂ (x=368) */}
              <rect x="362" y={354 + knifeOffsetPx} width="12" height="36" fill="#0f172a" />
              <polygon points={`362,${354 + knifeOffsetPx} 374,${354 + knifeOffsetPx} 368,${348 + knifeOffsetPx}`} fill="#334155" />
              <text x="354" y="410" fontSize="13" fontWeight="800" fill="#0f172a" textAnchor="middle">
                Knife-Edge ({knifeEdgePct}%)
              </text>

              {/* 6. Imaging Lens + Camera Sensor */}
              <ellipse cx="418" cy="354" rx="5" ry="20" fill="#bae6fd" stroke="#0284c7" strokeWidth="1.6" />
              <text x="418" y="328" fontSize="12" fontWeight="700" fill="#0369a1" textAnchor="middle">
                Lens
              </text>
              <rect x="444" y="330" width="54" height="48" rx="6" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
              <rect x="448" y="338" width="8" height="32" rx="1" fill="#38bdf8" />
              <text x="475" y="359" fontSize="12" fontWeight="800" fill="#ffffff" textAnchor="middle">
                CAM
              </text>
              {/* Camera Link -> PC */}
              <line x1="498" y1="354" x2="516" y2="354" stroke="#0284c7" strokeWidth="2.4" markerEnd="url(#fvArrowCyan)" />

              {/* 7. Computer Acquisition & Contrast Image Monitor */}
              <rect x="518" y="18" width="226" height="404" rx="10" fill="#0f172a" stroke="#475569" strokeWidth="2.2" />
              <rect x="528" y="28" width="206" height="384" rx="6" fill="#020617" />
              <text x="631" y="48" fontSize="14" fontWeight="800" fill="#facc15" textAnchor="middle">
                Computer: Schlieren Readout
              </text>

              {/* Live Camera Grayscale Contrast Image */}
              <rect
                x="538"
                y="58"
                width="186"
                height="182"
                rx="6"
                fill={`rgb(${Math.round(bgBrightness * 220)}, ${Math.round(bgBrightness * 225)}, ${Math.round(bgBrightness * 235)})`}
                stroke="#475569"
                strokeWidth="1.5"
              />
              {schlierenSubject === 'plume' ? (
                <g>
                  {/* Dark refraction side (blocked by knife edge) */}
                  <path
                    d={`M 624 234 Q ${608 + Math.sin(flowPhase * 3.4) * 14} 150 622 68 Q ${636 + Math.sin(flowPhase * 3.4) * 10} 150 624 234`}
                    fill="#0f172a"
                    opacity={0.35 + (knifeEdgePct / 100) * 0.55}
                  />
                  {/* Bright refraction side (clears knife edge) */}
                  <path
                    d={`M 636 234 Q ${652 + Math.cos(flowPhase * 3.4) * 14} 150 638 68 Q ${644 + Math.cos(flowPhase * 3.4) * 10} 150 636 234`}
                    fill="#ffffff"
                    opacity={0.45 + (knifeEdgePct / 100) * 0.5}
                  />
                  <rect x="625" y="218" width="12" height="20" fill="#334155" />
                  {/* Upward flow reference arrow inside camera contrast image */}
                  <line
                    x1="564"
                    y1="216"
                    x2="564"
                    y2="92"
                    stroke="#ea580c"
                    strokeWidth="2.2"
                    strokeDasharray="5,4"
                    markerEnd="url(#fvArrowOrange)"
                  />
                  <text x="564" y="82" fontSize="11.5" fontWeight="800" fill="#c2410c" textAnchor="middle">
                    Flow ↑
                  </text>
                </g>
              ) : (
                <g>
                  <polygon points="564,148 606,128 606,168" fill="#0f172a" />
                  <line x1="564" y1="148" x2="708" y2="74" stroke="#ffffff" strokeWidth="4" opacity={0.45 + (knifeEdgePct / 100) * 0.55} />
                  <line x1="564" y1="148" x2="708" y2="222" stroke="#0f172a" strokeWidth="4" opacity={0.45 + (knifeEdgePct / 100) * 0.55} />
                </g>
              )}
              <text x="631" y="256" fontSize="12" fontWeight="700" fill="#cbd5e1" textAnchor="middle">
                Camera Contrast (Pass vs Cut)
              </text>

              {/* Computer Pixel Intensity Waveform ΔI/I₀ vs y */}
              <rect x="538" y="268" width="186" height="132" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="1.4" />
              <text x="546" y="286" fontSize="12" fontWeight="700" fill="#cbd5e1">
                Intensity ΔI / I₀ ∝ ∂ρ/∂y
              </text>
              <line x1="548" y1="336" x2="714" y2="336" stroke="#475569" strokeDasharray="3,3" strokeWidth="1.2" />
              {(() => {
                const amp = (18 + (knifeEdgePct / 100) * 20) * (0.65 + 0.35 * Math.sin(flowPhase * 3));
                return (
                  <path
                    d={`M 548 336 L 594 336 Q 612 ${336 - amp} 631 336 Q 650 ${336 + amp} 668 336 L 714 336`}
                    fill="none"
                    stroke="#facc15"
                    strokeWidth="2.4"
                  />
                );
              })()}
              <text x="631" y="388" fontSize="12" fontWeight="700" fill="#94a3b8" textAnchor="middle">
                Bright (+ΔI) vs Dark (−ΔI)
              </text>
            </g>
          )}

          {/* ================= MODE 3: BACKGROUND ORIENTED SCHLIEREN (BOS) ================= */}
          {visMode === 'bos' && (
            <g>
              <rect width="760" height="440" rx="10" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.5" />

              {/* 1. Backlit LED Diffuser + Printed Dot Pattern Board (Left) */}
              <rect x="18" y="48" width="16" height="270" rx="4" fill="#fef08a" stroke="#eab308" strokeWidth="1.6" />
              <text x="26" y="36" fontSize="12" fontWeight="800" fill="#854d0e" textAnchor="middle">
                LED
              </text>
              <rect x="38" y="48" width="56" height="270" rx="4" fill="#f8fafc" stroke="#334155" strokeWidth="2" />
              {Array.from({ length: 24 }).map((_, idx) => {
                const dx = 50 + (idx % 2) * 28;
                const dy = 66 + Math.floor(idx / 2) * 21;
                return <circle key={idx} cx={dx} cy={dy} r="3.2" fill="#0f172a" />;
              })}
              <text x="66" y="338" fontSize="13" fontWeight="800" fill="#0f172a" textAnchor="middle">
                Dot Board
              </text>

              {/* 2. Density Gradient Zone at Z_D */}
              <rect x="172" y="88" width="128" height="190" rx="8" fill="#fff7ed" stroke="#fb923c" strokeDasharray="5,3" strokeWidth="1.6" />
              {/* Jet Nozzle Origin at Bottom */}
              <rect x="228" y="266" width="16" height="14" rx="2" fill="#334155" stroke="#0f172a" strokeWidth="1.2" />
              {bosDistorted && (
                <g>
                  <path
                    d={`M 236 266 Q ${204 + Math.sin(flowPhase * 3.4) * 18} 182 236 96 Q ${268 + Math.cos(flowPhase * 3.4) * 18} 182 236 266`}
                    fill="#f97316"
                    opacity="0.32"
                  />
                  {/* Strictly upward-moving density jet eddies */}
                  {[0, 1, 2, 3].map((i) => {
                    const rise = (i * 0.25 + flowPhase * 0.62) % 1;
                    const py = 260 - rise * 158;
                    const px = 236 + Math.sin(flowPhase * 3.2 + i * 1.5) * (4 + rise * 9);
                    return (
                      <circle
                        key={`bos-eddy-${i}`}
                        cx={px}
                        cy={py}
                        r={5 + rise * 6}
                        fill="#ea580c"
                        opacity={(1 - rise) * 0.42}
                      />
                    );
                  })}
                  {/* Explicit Upward Jet Flow Direction Arrows */}
                  <line
                    x1="192"
                    y1="258"
                    x2="192"
                    y2="110"
                    stroke="#ea580c"
                    strokeWidth="2.4"
                    strokeDasharray="6,4"
                    markerEnd="url(#fvArrowOrange)"
                  />
                  <line
                    x1="280"
                    y1="258"
                    x2="280"
                    y2="110"
                    stroke="#ea580c"
                    strokeWidth="2.4"
                    strokeDasharray="6,4"
                    markerEnd="url(#fvArrowOrange)"
                  />
                </g>
              )}
              <text x="236" y="76" fontSize="13" fontWeight="800" fill="#c2410c" textAnchor="middle">
                {bosDistorted ? 'Density Jet (Z_D)' : 'Flow OFF (Calm)'}
              </text>
              <text x="236" y="298" fontSize="12.5" fontWeight="800" fill="#c2410c" textAnchor="middle">
                Jet Flow ↑
              </text>

              {/* Refracted Optical Rays from Dots -> Telephoto Lens -> Camera */}
              {[90, 134, 182, 228, 272].map((ry, idx) => {
                const bend =
                  bosDistorted && idx >= 1 && idx <= 3
                    ? Math.sin(flowPhase * 3.2 + idx * 1.4) * 15
                    : 0;
                return (
                  <g key={idx}>
                    <line x1="94" y1={ry} x2="236" y2={ry} stroke="#94a3b8" strokeWidth="1.4" strokeDasharray="4,3" />
                    <line
                      x1="236"
                      y1={ry}
                      x2="376"
                      y2={182 + (ry + bend - 182) * 0.14}
                      stroke={Math.abs(bend) > 3 ? '#dc2626' : '#0284c7'}
                      strokeWidth="1.9"
                    />
                  </g>
                );
              })}

              {/* 3. Telephoto Lens + Digital CMOS Camera */}
              <rect x="372" y="156" width="28" height="52" rx="4" fill="#334155" stroke="#0f172a" strokeWidth="1.8" />
              <ellipse cx="376" cy="182" rx="5" ry="20" fill="#38bdf8" fillOpacity="0.65" />
              <rect x="400" y="148" width="70" height="68" rx="8" fill="#1e293b" stroke="#0f172a" strokeWidth="2" />
              <rect x="405" y="160" width="8" height="44" rx="2" fill="#38bdf8" />
              <text x="438" y="186" fontSize="13" fontWeight="800" fill="#ffffff" textAnchor="middle">
                CMOS
              </text>
              <text x="422" y="238" fontSize="13" fontWeight="800" fill="#0f172a" textAnchor="middle">
                Digital Camera
              </text>
              <line x1="470" y1="182" x2="500" y2="182" stroke="#0284c7" strokeWidth="2.4" markerEnd="url(#fvArrowCyan)" />

              {/* Dimension Z_D & Z_B */}
              <line x1="66" y1="362" x2="236" y2="362" stroke="#475569" strokeWidth="1.6" />
              <text x="151" y="382" fontSize="13" fontWeight="800" fill="#334155" textAnchor="middle">
                Z_D (Target → Flow)
              </text>
              <line x1="236" y1="362" x2="400" y2="362" stroke="#475569" strokeWidth="1.6" />
              <text x="318" y="382" fontSize="13" fontWeight="800" fill="#334155" textAnchor="middle">
                Z_B (Camera Distance)
              </text>

              {/* 4. Computer DIC Cross-Correlation Processor */}
              <rect x="504" y="18" width="240" height="404" rx="10" fill="#0f172a" stroke="#475569" strokeWidth="2.2" />
              <rect x="514" y="28" width="220" height="384" rx="6" fill="#020617" />
              <text x="624" y="48" fontSize="14" fontWeight="800" fill="#38bdf8" textAnchor="middle">
                Computer: BOS DIC Reader
              </text>

              {/* Reference vs Shifted Dots Comparison */}
              <rect x="524" y="58" width="200" height="214" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
              <text x="624" y="76" fontSize="12" fontWeight="800" fill="#0f172a" textAnchor="middle">
                Gray = Ref (t₀) · Red = Shifted (t)
              </text>
              {Array.from({ length: 36 }).map((_, idx) => {
                const gx = 546 + (idx % 6) * 31;
                const gy = 96 + Math.floor(idx / 6) * 31;
                const dxc = gx - 624;
                const dyc = gy - 172;
                const dist = Math.sqrt(dxc * dxc + dyc * dyc);
                const shift =
                  bosDistorted && dist < 76
                    ? (1 - dist / 76) * 9 * Math.sin(flowPhase * 3 + idx * 0.8)
                    : 0;
                return (
                  <g key={idx}>
                    <circle cx={gx} cy={gy} r="3.4" fill="#cbd5e1" />
                    {Math.abs(shift) > 1.2 && (
                      <line
                        x1={gx}
                        y1={gy}
                        x2={gx + shift}
                        y2={gy - Math.abs(shift) * 0.4}
                        stroke="#dc2626"
                        strokeWidth="1.4"
                      />
                    )}
                    <circle
                      cx={gx + shift}
                      cy={gy - Math.abs(shift) * 0.4}
                      r="3.6"
                      fill={Math.abs(shift) > 1.2 ? '#dc2626' : '#0f172a'}
                    />
                  </g>
                );
              })}

              {/* Reconstructed Density Field Bar */}
              <rect x="524" y="282" width="200" height="118" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="1.4" />
              <text x="532" y="302" fontSize="12" fontWeight="700" fill="#cbd5e1">
                Reconstructed ∇ρ (Poisson):
              </text>
              <rect x="538" y="314" width="172" height="36" rx="5" fill="#1e293b" />
              {bosDistorted ? (
                <ellipse
                  cx="624"
                  cy="332"
                  rx="48"
                  ry="14"
                  fill="#f97316"
                  opacity={0.45 + 0.3 * Math.sin(flowPhase * 3)}
                />
              ) : (
                <text x="624" y="337" fontSize="12" fontWeight="700" fill="#94a3b8" textAnchor="middle">
                  Zero Density Gradient
                </text>
              )}
              <text x="624" y="376" fontSize="13" fontWeight="800" fill={bosDistorted ? '#fb7185' : '#4ade80'} textAnchor="middle">
                {bosDistorted ? `Peak Shift Δs ≈ ${(flowSpeed * 2.1).toFixed(1)} px` : 'Δs = 0.0 px (Reference)'}
              </text>
              <text x="624" y="394" fontSize="12" fontWeight="700" fill="#94a3b8" textAnchor="middle">
                ε = Δs / Z_D → ∫∇²ρ = 0
              </text>
            </g>
          )}
        </svg>

        <div className="mt-1 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-[18px]">
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            {visMode === 'piv'
              ? seedingOn
                ? `Active PIV: Laser Pulse Δt = ${deltaTUs} μs · V∞ = ${freestreamMs} m/s`
                : 'Seeding OFF: Laser sheet passes invisible air — Camera & Computer read 0 vectors'
              : visMode === 'schlieren'
              ? `Z-Type Schlieren: Knife Cutoff ${knifeEdgePct}% · Green = Pass, Red = Blocked`
              : bosDistorted
              ? 'BOS Active: Camera captures refracted dot shifts for computer DIC tracking'
              : 'BOS Reference Shot (Flow OFF): Calm dot baseline saved in computer'}
          </span>
        </div>
      </div>

      {/* Right Panel: 3 Technique Buttons in a Row at Top + Bulleted Working Description */}
      <div className="lg:col-span-4 flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5">
        <div className="space-y-3">
          {/* Top-Right: Three Option Buttons in a Row */}
          <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
            {(
              [
                ['piv', 'PIV'],
                ['schlieren', 'Schlieren'],
                ['bos', 'BOS']
              ] as [VisMode, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setVisMode(id)}
                className={`px-2 py-2 rounded-lg text-[18px] font-bold transition-colors cursor-pointer ${
                  visMode === id
                    ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Bulleted Explanation of How Flow Visualization Works for Selected Technique */}
          <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5">
            <div className="text-[19px] font-extrabold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-1.5">
              {visMode === 'piv'
                ? 'How Laser PIV Works:'
                : visMode === 'schlieren'
                ? 'How Z-Type Schlieren Works:'
                : 'How BOS Works:'}
            </div>

            {visMode === 'piv' && (
              <ul className="space-y-2 text-[18px] text-slate-700 dark:text-slate-200 leading-snug list-disc pl-5">
                <li>
                  <strong>Seeding:</strong> Atomizer injects 1–5 μm fog droplets upstream so particles follow the airflow.
                </li>
                <li>
                  <strong>Laser Sheet:</strong> Twin 532 nm Nd:YAG flashes pass through cylindrical lenses to light a 1 mm slice Δt apart.
                </li>
                <li>
                  <strong>Camera Capture:</strong> A 90° dual-frame CMOS camera with a 532 nm filter records Frame t₁ and Frame t₂.
                </li>
                <li>
                  <strong>Computer Readout:</strong> Software cross-correlates interrogation cells to find shift Δs and compute V = Δs / Δt.
                </li>
              </ul>
            )}

            {visMode === 'schlieren' && (
              <ul className="space-y-2 text-[18px] text-slate-700 dark:text-slate-200 leading-snug list-disc pl-5">
                <li>
                  <strong>Parallel Beam:</strong> Lamp + slit (f₁) feeds Parabolic Mirror M₁, sending collimated rays across the test zone (zero seeding).
                </li>
                <li>
                  <strong>Flow Refraction:</strong> Density gradients (∂ρ/∂y) bend rays proportionally to refractive index changes (n − 1 = Kρ).
                </li>
                <li>
                  <strong>Knife-Edge Cutoff:</strong> Mirror M₂ focuses rays onto a razor blade at f₂; blocked rays turn dark, cleared rays turn bright.
                </li>
                <li>
                  <strong>Computer Readout:</strong> Camera records light intensity changes ΔI/I₀ to visualize thermal plumes and shocks.
                </li>
              </ul>
            )}

            {visMode === 'bos' && (
              <ul className="space-y-2 text-[18px] text-slate-700 dark:text-slate-200 leading-snug list-disc pl-5">
                <li>
                  <strong>Dot Backdrop:</strong> Backlit LED diffuser illuminates a high-contrast dot pattern board behind the flow.
                </li>
                <li>
                  <strong>Ray Bending:</strong> Density variations in the jet refract rays traveling from the dots toward the telephoto lens.
                </li>
                <li>
                  <strong>Camera Capture:</strong> One digital camera captures a distorted image and compares it with a calm reference frame (t₀).
                </li>
                <li>
                  <strong>Computer Readout:</strong> Cross-correlation measures pixel shift Δs and integrates density gradients (∇ρ).
                </li>
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 4. ELECTRIC FIELD, MAGNETIC FIELD & OPTICAL/ACOUSTIC WAVE SENSORS SIMULATOR
// ============================================================================
type FieldSensorMode = 'electric' | 'magnetic' | 'optical' | 'wave';

const FieldWaveSensorSimulator: React.FC = () => {
  const [sensorMode, setSensorMode] = useState<FieldSensorMode>('optical');
  const [distanceMm, setDistanceMm] = useState<number>(80);
  const [targetSpeed, setTargetSpeed] = useState<number>(12);
  const [playing, setPlaying] = useState<boolean>(true);
  const tick = useAnimationTick(playing);

  const metrics = useMemo(() => {
    if (sensorMode === 'electric') {
      const capPf = +(180 / Math.max(8, distanceMm * 0.25)).toFixed(2);
      const triggered = distanceMm <= 65;
      return {
        label: 'Capacitive Fringe Field',
        readout: `C = ${capPf} pF (${triggered ? 'DETECTED' : 'CLEAR'})`,
        formula: String.raw`C = \frac{\varepsilon\,A}{d}`,
        note: 'Target enters the electric fringe field, raising dielectric permittivity and capacitance.'
      };
    }
    if (sensorMode === 'magnetic') {
      const freqHz = Math.round(Math.abs(targetSpeed) * 14);
      const fluxMt = +(420 / Math.max(10, distanceMm * 0.45)).toFixed(1);
      return {
        label: 'Magnetic Hall / Inductive',
        readout: `B=${fluxMt} mT · ${freqHz} Hz`,
        formula: String.raw`V_H = \frac{I\,B}{n\,e\,t}`,
        note: 'Moving gear teeth modulate magnetic flux lines, creating voltage pulses proportional to speed.'
      };
    }
    if (sensorMode === 'optical') {
      const distM = distanceMm / 20;
      const tofNs = +((2 * distM) / 0.3).toFixed(1);
      return {
        label: 'Optical Laser ToF',
        readout: `d=${distM.toFixed(2)} m · Δt=${tofNs} ns`,
        formula: String.raw`d = \frac{c\,\Delta t}{2}`,
        note: 'A laser pulse bounces off the target; round-trip time Δt computes exact distance.'
      };
    }
    const cSound = 343;
    const f0 = 40000;
    const dopplerHz = Math.round((2 * f0 * targetSpeed) / cSound);
    const distM = distanceMm / 100;
    const echoMs = +(((2 * distM) / cSound) * 1000).toFixed(2);
    return {
      label: 'Ultrasonic / Doppler Wave',
      readout: `d=${distM.toFixed(2)} m · Δf=${dopplerHz >= 0 ? '+' : ''}${dopplerHz} Hz (${echoMs} ms)`,
      formula: String.raw`\Delta f = \frac{2\,f_0\,v}{c_{\text{wave}}}`,
      note: 'Echo delay measures distance while target speed shifts returning wave frequency.'
    };
  }, [sensorMode, distanceMm, targetSpeed]);

  const targetX = 185 + ((distanceMm - 15) / 185) * 330;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch w-full">
      <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800 flex-wrap">
          <div className="flex items-center gap-2 text-[18px] font-bold text-slate-800 dark:text-slate-100">
            <Radio className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <span>{metrics.label}</span>
          </div>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="px-2.5 py-1 rounded-md text-[18px] font-semibold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center gap-1 cursor-pointer"
          >
            {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{playing ? 'Pause' : 'Play'}</span>
          </button>
        </div>

        <svg viewBox="0 0 640 355" className="w-full h-auto max-h-[355px] my-1 select-none">
          <rect width="640" height="355" rx="10" fill="#ffffff" />

          {/* Sensor Probe Body on Left */}
          <rect x="28" y="118" width="96" height="84" rx="8" fill="#475569" stroke="#1e293b" strokeWidth="2.5" />
          <rect x="124" y="128" width="14" height="64" rx="3" fill={sensorMode === 'electric' ? '#f59e0b' : sensorMode === 'magnetic' ? '#ec4899' : '#2563eb'} />
          <text x="76" y="166" fontSize="19" fontWeight="800" fill="#ffffff" textAnchor="middle">
            PROBE
          </text>

          {/* Moving Target Block on Right */}
          {sensorMode === 'magnetic' ? (
            <g transform={`translate(${targetX}, 160) rotate(${(tick * targetSpeed * 12) % 360})`}>
              <circle cx="0" cy="0" r="46" fill="#cbd5e1" stroke="#334155" strokeWidth="2.5" />
              {Array.from({ length: 8 }).map((_, i) => (
                <rect
                  key={i}
                  x="-7"
                  y="-58"
                  width="14"
                  height="16"
                  rx="2"
                  fill="#475569"
                  transform={`rotate(${i * 45})`}
                />
              ))}
              <circle cx="0" cy="0" r="14" fill="#475569" />
            </g>
          ) : (
            <g>
              <rect x={targetX} y="102" width="38" height="116" rx="6" fill="#0f172a" stroke="#334155" strokeWidth="2" />
              <text x={targetX + 19} y="92" fontSize="19" fontWeight="800" fill="#0f172a" textAnchor="middle">
                Target
              </text>
              {targetSpeed !== 0 && (
                <text x={targetX + 19} y="242" fontSize="19" fontWeight="800" fill={targetSpeed > 0 ? '#dc2626' : '#0284c7'} textAnchor="middle">
                  {targetSpeed > 0 ? `← ${targetSpeed} m/s` : `${Math.abs(targetSpeed)} m/s →`}
                </text>
              )}
            </g>
          )}

          {/* Mode-Specific Field or Wave Visualization */}
          {sensorMode === 'electric' && (
            <g>
              {[1, 2, 3, 4].map((ring) => {
                const rad = ring * 34 + ((tick * 16) % 14);
                const hit = 138 + rad >= targetX;
                return (
                  <path
                    key={ring}
                    d={`M 138 ${160 - ring * 14} Q ${138 + rad} 160 138 ${160 + ring * 14}`}
                    fill="none"
                    stroke={hit ? '#dc2626' : '#f59e0b'}
                    strokeWidth={hit ? '3' : '2'}
                    strokeDasharray="6,4"
                  />
                );
              })}
              <text x="330" y="48" fontSize="19" fontWeight="800" fill="#b45309" textAnchor="middle">
                Electric Fringe Field (Dielectric Raises C)
              </text>
            </g>
          )}

          {sensorMode === 'magnetic' && (
            <g>
              {[-30, -10, 10, 30].map((off, idx) => (
                <path
                  key={idx}
                  d={`M 138 ${160 + off} Q ${(138 + targetX) / 2} ${160 + off * 1.4 + Math.sin(tick * targetSpeed * 0.5 + idx) * 8} ${targetX - 48} ${160 + off}`}
                  fill="none"
                  stroke="#db2777"
                  strokeWidth="2.5"
                />
              ))}
              <text x="330" y="48" fontSize="19" fontWeight="800" fill="#be185d" textAnchor="middle">
                Magnetic Flux → Hall Pulses
              </text>
            </g>
          )}

          {sensorMode === 'optical' && (
            <g>
              <line x1="138" y1="150" x2={targetX} y2="150" stroke="#ef4444" strokeWidth="3.5" />
              <line x1={targetX} y1="150" x2="138" y2="176" stroke="#22c55e" strokeWidth="2.5" strokeDasharray="6,4" />
              {(() => {
                const cycle = (tick * 1.8) % 2;
                const px = cycle < 1 ? 138 + cycle * (targetX - 138) : targetX - (cycle - 1) * (targetX - 138);
                const py = cycle < 1 ? 150 : 150 + (cycle - 1) * 26;
                return <circle cx={px} cy={py} r="6" fill={cycle < 1 ? '#dc2626' : '#16a34a'} />;
              })()}
              <text x="330" y="48" fontSize="19" fontWeight="800" fill="#dc2626" textAnchor="middle">
                Laser Pulse Round-Trip (ToF)
              </text>
            </g>
          )}

          {sensorMode === 'wave' && (
            <g>
              {[0, 1, 2, 3].map((i) => {
                const span = Math.max(40, targetX - 138);
                const prog = ((tick * 0.8 + i * 0.25) % 1) * span;
                return (
                  <path
                    key={`tx-${i}`}
                    d={`M ${138 + prog} 125 A 45 45 0 0 1 ${138 + prog} 195`}
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="2.5"
                    opacity={1 - prog / (span * 1.2)}
                  />
                );
              })}
              {[0, 1, 2, 3].map((i) => {
                const span = Math.max(40, targetX - 138);
                const dopplerStretch = 1 - targetSpeed * 0.018;
                const prog = ((tick * 0.8 * (1 / dopplerStretch) + i * 0.25) % 1) * span;
                return (
                  <path
                    key={`rx-${i}`}
                    d={`M ${targetX - prog} 130 A 40 40 0 0 0 ${targetX - prog} 190`}
                    fill="none"
                    stroke="#d97706"
                    strokeWidth="2.5"
                    opacity={1 - prog / (span * 1.2)}
                  />
                );
              })}
              <text x="330" y="48" fontSize="19" fontWeight="800" fill="#1d4ed8" textAnchor="middle">
                Tx Chirps vs. Doppler Echoes
              </text>
            </g>
          )}

          {/* Distance Dimension Arrow */}
          <line x1="138" y1="286" x2={targetX} y2="286" stroke="#0f172a" strokeWidth="2" />
          <text x={(138 + targetX) / 2} y="314" fontSize="19" fontWeight="800" fill="#0f172a" textAnchor="middle">
            Gap = {distanceMm} mm
          </text>
        </svg>

        <div className="mt-1 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="overflow-x-auto">
            <MathRenderer math={metrics.formula} display={false} />
          </div>
          <div className="text-[18px] font-mono tabular-nums font-bold text-indigo-700 dark:text-cyan-300 shrink-0">
            {metrics.readout}
          </div>
        </div>
      </div>

      {/* Right Control Panel */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5">
        <div className="space-y-3">
          <div>
            <div className="text-[18px] font-bold text-slate-600 dark:text-slate-300 mb-1.5">
              Field or Wave Mode
            </div>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
              {(
                [
                  ['electric', 'Electric'],
                  ['magnetic', 'Magnetic'],
                  ['optical', 'Optical'],
                  ['wave', 'Doppler']
                ] as [FieldSensorMode, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSensorMode(id)}
                  className={`px-2 py-1.5 rounded-lg text-[18px] font-semibold transition-colors cursor-pointer ${
                    sensorMode === id
                      ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[18px] font-semibold mb-1">
              <span className="text-slate-700 dark:text-slate-300">Distance</span>
              <span className="font-mono tabular-nums text-indigo-600 dark:text-cyan-400">
                {distanceMm} mm
              </span>
            </div>
            <input
              type="range"
              min={20}
              max={190}
              step={5}
              value={distanceMm}
              onChange={(e) => setDistanceMm(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </div>

          {(sensorMode === 'magnetic' || sensorMode === 'wave') && (
            <div>
              <div className="flex justify-between text-[18px] font-semibold mb-1">
                <span className="text-slate-700 dark:text-slate-300">Speed (v)</span>
                <span className="font-mono tabular-nums text-rose-600 dark:text-rose-400">
                  {targetSpeed > 0 ? `+${targetSpeed}` : targetSpeed} m/s
                </span>
              </div>
              <input
                type="range"
                min={-25}
                max={25}
                step={1}
                value={targetSpeed}
                onChange={(e) => setTargetSpeed(Number(e.target.value))}
                className="w-full accent-rose-600 cursor-pointer"
              />
            </div>
          )}
        </div>

        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[18px] space-y-1">
          <div className="font-bold text-slate-900 dark:text-white">Non-Contact Sensing:</div>
          <p className="text-slate-600 dark:text-slate-300 leading-snug">{metrics.note}</p>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 5. VIBRATION TO ELECTRICAL SIGNAL TRANSDUCTION SIMULATOR
// ============================================================================
type VibrationTransducerMode = 'piezo' | 'velocity' | 'proximity';
type VibrationCondition = 'harmonic' | 'fault';

const VIB_SENSITIVITIES: Record<VibrationTransducerMode, number[]> = {
  piezo: [50, 100, 200],      // mV/g
  velocity: [10, 20, 40],     // mV/(mm/s)
  proximity: [4, 8, 12]       // mV/um (= V/mm)
};

const formatMv = (mvAbs: number): string => {
  if (mvAbs >= 1000) return `${(mvAbs / 1000).toFixed(2)} V`;
  if (mvAbs >= 10) return `${mvAbs.toFixed(0)} mV`;
  return `${mvAbs.toFixed(1)} mV`;
};

const niceScopeCeil = (rawMv: number): number => {
  const safe = Math.max(5, rawMv * 1.15);
  const steps = [10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000];
  return steps.find((s) => s >= safe) ?? Math.ceil(safe / 5000) * 5000;
};

const VibrationSignalSimulator: React.FC = () => {
  const [transducer, setTransducer] = useState<VibrationTransducerMode>('piezo');
  const [freqHz, setFreqHz] = useState<number>(35);
  const [ampUm, setAmpUm] = useState<number>(120);
  const [sensIdx, setSensIdx] = useState<number>(1);
  const [condition, setCondition] = useState<VibrationCondition>('harmonic');
  const [playing, setPlaying] = useState<boolean>(true);
  const tick = useAnimationTick(playing);

  const sensitivity = VIB_SENSITIVITIES[transducer][sensIdx];
  const faultRatio = condition === 'fault' ? 0.18 : 0;

  // Normalized kinematic evaluation at electrical phase theta
  const evalKinematics = (theta: number) => {
    const dispNorm = Math.sin(theta) + faultRatio * Math.sin(3 * theta); // normalized to Y0
    const velNorm = Math.cos(theta) + 3 * faultRatio * Math.cos(3 * theta); // normalized to omega*Y0
    const accNorm = -(Math.sin(theta) + 9 * faultRatio * Math.sin(3 * theta)); // normalized to omega^2*Y0
    return { dispNorm, velNorm, accNorm };
  };

  const physics = useMemo(() => {
    const omega = 2 * Math.PI * freqHz;
    const yPeakM = ampUm * 1e-6;
    const vPeakMmS = omega * ampUm * 1e-3;
    const aPeakMS2 = omega * omega * yPeakM;
    const aPeakG = aPeakMS2 / 9.81;

    // Evaluate true peak & RMS over one cycle (taking 3x harmonic into account)
    let sumSq = 0;
    let peakMv = 0;
    let maxDispFactor = 0;
    const samples = 180;
    for (let i = 0; i < samples; i++) {
      const th = (i / samples) * 2 * Math.PI;
      const dF = Math.sin(th) + faultRatio * Math.sin(3 * th);
      const vF = Math.cos(th) + 3 * faultRatio * Math.cos(3 * th);
      const aF = -(Math.sin(th) + 9 * faultRatio * Math.sin(3 * th));
      maxDispFactor = Math.max(maxDispFactor, Math.abs(dF));

      let mv = 0;
      if (transducer === 'piezo') {
        mv = sensitivity * aPeakG * aF;
      } else if (transducer === 'velocity') {
        mv = sensitivity * vPeakMmS * vF;
      } else {
        mv = sensitivity * ampUm * dF;
      }
      peakMv = Math.max(peakMv, Math.abs(mv));
      sumSq += mv * mv;
    }
    const rmsMv = Math.sqrt(sumSq / samples);
    const scopeCeilMv = niceScopeCeil(peakMv);

    const sensUnit =
      transducer === 'piezo' ? 'mV/g' : transducer === 'velocity' ? 'mV/(mm/s)' : 'V/mm';
    const sensDisplay =
      transducer === 'proximity' ? `${sensitivity} ${sensUnit}` : `${sensitivity} ${sensUnit}`;

    const formula =
      transducer === 'piezo'
        ? String.raw`V_{\text{out}}(t) = S_a \frac{a(t)}{g} = -S_a \frac{(2\pi f)^2 Y_0}{g}\sin(2\pi f t)`
        : transducer === 'velocity'
        ? String.raw`V_{\text{out}}(t) = -N\frac{d\Phi}{dt} = S_v\,(2\pi f\,Y_0)\cos(2\pi f t)`
        : String.raw`V_{\text{out}}(t) = V_{\text{DC}} + S_d\,y(t) = -8.0 + S_d\,Y_0\sin(2\pi f t)`;

    const readout =
      transducer === 'piezo'
        ? `a_pk=${aPeakG.toFixed(2)} g · V_pk=±${formatMv(peakMv)} · V_rms=${formatMv(rmsMv)}`
        : transducer === 'velocity'
        ? `v_pk=${vPeakMmS.toFixed(1)} mm/s · V_pk=±${formatMv(peakMv)} · V_rms=${formatMv(rmsMv)}`
        : `Δy=±${ampUm} µm · ΔV_pk=±${formatMv(peakMv)} (DC -8.0 V)`;

    const detailCalc =
      transducer === 'piezo'
        ? `ω = 2π(${freqHz}) = ${omega.toFixed(1)} rad/s | a_pk = ω²Y₀ = ${aPeakMS2.toFixed(2)} m/s² (${aPeakG.toFixed(2)} g)${condition === 'fault' ? ' × fault peak' : ''} | Sₐ = ${sensitivity} mV/g | V_pk = ±${formatMv(peakMv)} | V_pp = ${formatMv(2 * peakMv)} | V_rms = ${formatMv(rmsMv)}`
        : transducer === 'velocity'
        ? `ω = 2π(${freqHz}) = ${omega.toFixed(1)} rad/s | v_pk = ωY₀ = ${vPeakMmS.toFixed(2)} mm/s | Sᵥ = ${sensitivity} mV/(mm/s) | Phase = +90° lead | V_pk = ±${formatMv(peakMv)} | V_pp = ${formatMv(2 * peakMv)} | V_rms = ${formatMv(rmsMv)}`
        : `Nominal Gap d₀ = 1.50 mm (-8.00 V DC) | d(t) = 1.50 mm ∓ ${(ampUm / 1000).toFixed(3)} mm | S_d = ${sensitivity} V/mm | Phase = 0° (in-phase) | ΔV_pk = ±${formatMv(peakMv)} | V_rms(AC) = ${formatMv(rmsMv)}`;

    const explanation =
      transducer === 'piezo'
        ? 'Machine acceleration squeezes the PZT crystal via seismic mass inertia, generating charge q ∝ a(t) that the IEPE preamp outputs as voltage (180° out of phase with y, scaling with f²).'
        : transducer === 'velocity'
        ? 'A vibrating magnet oscillates inside a spring-suspended copper pickup coil. By Faraday’s law, induced voltage is proportional to velocity v(t) = dy/dt (90° phase lead, linear with f).'
        : 'An RF probe tip induces eddy currents in the vibrating steel shaft. Gap changes Δd = −y(t) modulate RF coil impedance, outputting displacement voltage directly (0° phase, flat with f).';

    return {
      omega,
      yPeakM,
      vPeakMmS,
      aPeakMS2,
      aPeakG,
      peakMv,
      rmsMv,
      scopeCeilMv,
      maxDispFactor: Math.max(1, maxDispFactor),
      sensDisplay,
      formula,
      readout,
      detailCalc,
      explanation
    };
  }, [transducer, freqHz, ampUm, sensitivity, faultRatio, condition]);

  // Visual slow-motion phase so human eye can see crystal squeeze / coil cutting / gap change
  const visualFreq = 0.38 + (freqHz / 100) * 0.9;
  const thetaNow = tick * 2 * Math.PI * visualFreq;
  const nowK = evalKinematics(thetaNow);

  // Instantaneous voltage normalized to [-1, 1] on scope
  const getVoltageMv = (k: { dispNorm: number; velNorm: number; accNorm: number }) => {
    if (transducer === 'piezo') return sensitivity * physics.aPeakG * k.accNorm;
    if (transducer === 'velocity') return sensitivity * physics.vPeakMmS * k.velNorm;
    return sensitivity * ampUm * k.dispNorm;
  };

  const nowVoltageMv = getVoltageMv(nowK);
  const nowDispPx = (nowK.dispNorm / physics.maxDispFactor) * (10 + (ampUm / 300) * 14);
  const nowSqueeze = -nowK.accNorm; // positive when base accelerates upward & crushes crystal

  // Oscilloscope geometry (80 ms sliding window ending at t_now on right edge)
  const scopeX0 = 342;
  const scopeX1 = 616;
  const scopeW = scopeX1 - scopeX0;
  const scopeYMid = 192;
  const scopeHalfH = 92;
  const windowSec = 0.08; // 80 ms

  const { dispPath, voltPath, nowDispY, nowVoltY } = useMemo(() => {
    const pts = 180;
    const dPts: string[] = [];
    const vPts: string[] = [];
    let endDispY = scopeYMid;
    let endVoltY = scopeYMid;

    for (let i = 0; i <= pts; i++) {
      const u = i / pts;
      const x = scopeX0 + u * scopeW;
      const th = thetaNow - 2 * Math.PI * freqHz * windowSec * (1 - u);
      const dispNorm = Math.sin(th) + faultRatio * Math.sin(3 * th);
      const velNorm = Math.cos(th) + 3 * faultRatio * Math.cos(3 * th);
      const accNorm = -(Math.sin(th) + 9 * faultRatio * Math.sin(3 * th));
      const dispNormVis = (dispNorm / physics.maxDispFactor) * (0.28 + (ampUm / 300) * 0.56);
      const yD = scopeYMid - dispNormVis * scopeHalfH;
      const vMv =
        transducer === 'piezo'
          ? sensitivity * physics.aPeakG * accNorm
          : transducer === 'velocity'
          ? sensitivity * physics.vPeakMmS * velNorm
          : sensitivity * ampUm * dispNorm;
      const yV = scopeYMid - Math.max(-1.05, Math.min(1.05, vMv / physics.scopeCeilMv)) * scopeHalfH;
      dPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${yD.toFixed(1)}`);
      vPts.push(`${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${yV.toFixed(1)}`);
      if (i === pts) {
        endDispY = yD;
        endVoltY = yV;
      }
    }
    return {
      dispPath: dPts.join(' '),
      voltPath: vPts.join(' '),
      nowDispY: endDispY,
      nowVoltY: endVoltY
    };
  }, [thetaNow, freqHz, ampUm, transducer, sensitivity, faultRatio, physics, scopeW]);

  const voltColor =
    transducer === 'piezo' ? '#dc2626' : transducer === 'velocity' ? '#059669' : '#7c3aed';
  const modeLabel =
    transducer === 'piezo'
      ? 'IEPE Piezo Accelerometer'
      : transducer === 'velocity'
      ? 'Electrodynamic Velocity Coil'
      : 'Eddy-Current Proximity Probe';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch w-full">
      <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800 flex-wrap">
          <div className="flex items-center gap-2 text-[18px] font-bold text-slate-800 dark:text-slate-100">
            <Activity className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />
            <span>{modeLabel}</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="px-2.5 py-1 rounded-md text-[18px] font-semibold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center gap-1 cursor-pointer"
            >
              {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{playing ? 'Pause' : 'Play'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setTransducer('piezo');
                setFreqHz(35);
                setAmpUm(120);
                setSensIdx(1);
                setCondition('harmonic');
                setPlaying(true);
              }}
              className="px-2 py-1 rounded-md text-[18px] font-semibold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center gap-1 cursor-pointer"
              title="Reset"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        <svg viewBox="0 0 640 365" className="w-full h-auto max-h-[365px] my-1 select-none">
          <rect width="640" height="365" rx="10" fill="#ffffff" />

          {/* Left Stage Header */}
          <rect x="12" y="10" width="286" height="345" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="155" y="34" fontSize="18" fontWeight="800" fill="#0f172a" textAnchor="middle">
            1. Mechanical Sensor Cutaway
          </text>
          <text x="155" y="54" fontSize="13" fontWeight="700" fill="#475569" textAnchor="middle">
            Slow-Mo View (True f = {freqHz} Hz, Y₀ = {ampUm} µm)
          </text>

          {/* Reference Displacement Axis on Far Left */}
          <line x1="36" y1="165" x2="36" y2="275" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="4,3" />
          <line x1="28" y1="220" x2="44" y2="220" stroke="#0284c7" strokeWidth="2" />
          <circle cx="36" cy={220 - nowDispPx} r="5" fill="#0284c7" />
          <text x="36" y="152" fontSize="13" fontWeight="800" fill="#0284c7" textAnchor="middle">
            y(t)
          </text>

          {/* MODE A: IEPE PIEZO ACCELEROMETER */}
          {transducer === 'piezo' && (
            <g>
              {/* Vibrating Machine Table + Sensor Assembly moving by -nowDispPx */}
              <g transform={`translate(0, ${-nowDispPx})`}>
                {/* Machine housing */}
                <rect x="64" y="254" width="182" height="34" rx="5" fill="#64748b" stroke="#1e293b" strokeWidth="2" />
                <text x="155" y="276" fontSize="14" fontWeight="800" fill="#ffffff" textAnchor="middle">
                  Vibrating Machine
                </text>
                {/* Mounting stud */}
                <rect x="145" y="242" width="20" height="12" fill="#94a3b8" stroke="#334155" strokeWidth="1.5" />

                {/* Accelerometer Outer Steel Case */}
                <rect x="92" y="102" width="126" height="140" rx="10" fill="#e2e8f0" stroke="#1e293b" strokeWidth="2.5" />
                {/* Steel Base */}
                <rect x="96" y="220" width="118" height="18" fill="#475569" />

                {/* PZT Piezo Crystal (changes color & slight thickness with squeeze) */}
                {(() => {
                  const squeezePx = Math.max(-3, Math.min(3, nowSqueeze * 2.5));
                  const crystColor =
                    nowSqueeze > 0.15 ? '#fca5a5' : nowSqueeze < -0.15 ? '#93c5fd' : '#fde68a';
                  const crystStroke =
                    nowSqueeze > 0.15 ? '#dc2626' : nowSqueeze < -0.15 ? '#2563eb' : '#d97706';
                  return (
                    <g>
                      <rect
                        x="108"
                        y={192 + squeezePx}
                        width="94"
                        height={26 - squeezePx}
                        rx="3"
                        fill={crystColor}
                        stroke={crystStroke}
                        strokeWidth="2.5"
                      />
                      <text x="155" y="210" fontSize="13" fontWeight="800" fill="#0f172a" textAnchor="middle">
                        PZT Crystal
                      </text>
                      {/* Dynamic +/- surface charge indicators */}
                      {Math.abs(nowSqueeze) > 0.12 && (
                        <g fontSize="13" fontWeight="900" textAnchor="middle">
                          <text x="120" y={188 + squeezePx} fill={nowSqueeze > 0 ? '#dc2626' : '#2563eb'}>
                            {nowSqueeze > 0 ? '+++' : '− − −'}
                          </text>
                          <text x="190" y={188 + squeezePx} fill={nowSqueeze > 0 ? '#dc2626' : '#2563eb'}>
                            {nowSqueeze > 0 ? '+++' : '− − −'}
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })()}

                {/* Inertial Tungsten Seismic Mass */}
                <rect
                  x="110"
                  y={136 + nowSqueeze * 3.5}
                  width="90"
                  height="48"
                  rx="5"
                  fill="#334155"
                  stroke="#0f172a"
                  strokeWidth="2"
                />
                <text x="155" y={165 + nowSqueeze * 3.5} fontSize="13" fontWeight="800" fill="#f8fafc" textAnchor="middle">
                  Seismic Mass m
                </text>

                {/* Preload spring */}
                <line x1="155" y1="122" x2="155" y2={136 + nowSqueeze * 3.5} stroke="#475569" strokeWidth="3" strokeDasharray="4,2" />

                {/* IEPE Preamp IC */}
                <rect x="122" y="106" width="66" height="20" rx="3" fill="#0f172a" stroke="#dc2626" strokeWidth="1.5" />
                <text x="155" y="120" fontSize="12" fontWeight="800" fill="#fca5a5" textAnchor="middle">
                  IEPE Amp
                </text>

                {/* BNC Connector on right side of cap */}
                <rect x="218" y="110" width="22" height="14" rx="2" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.5" />
              </g>

              {/* Vibration Ground Springs at Bottom */}
              <path d="M 95 292 L 105 304 L 95 316 L 105 328" fill="none" stroke="#64748b" strokeWidth="2.5" />
              <path d="M 215 292 L 225 304 L 215 316 L 225 328" fill="none" stroke="#64748b" strokeWidth="2.5" />
              <line x1="70" y1="330" x2="240" y2="330" stroke="#334155" strokeWidth="3" />
              <text x="155" y="347" fontSize="13" fontWeight="700" fill="#334155" textAnchor="middle">
                Inertia squeezes PZT → charge q ∝ a(t)
              </text>
            </g>
          )}

          {/* MODE B: ELECTRODYNAMIC VELOCITY COIL */}
          {transducer === 'velocity' && (
            <g>
              {/* Stationary outer housing + copper coil on soft isolation springs */}
              <rect x="86" y="96" width="138" height="148" rx="10" fill="#f1f5f9" stroke="#334155" strokeWidth="2.5" />
              {/* Soft suspension springs from housing top to coil */}
              <path d="M 122 100 L 128 112 L 116 122 L 128 132" fill="none" stroke="#64748b" strokeWidth="2" />
              <path d="M 188 100 L 194 112 L 182 122 L 194 132" fill="none" stroke="#64748b" strokeWidth="2" />

              {/* Stationary Pickup Copper Coil Bobbin */}
              <rect x="108" y="132" width="18" height="72" rx="3" fill="#d97706" stroke="#92400e" strokeWidth="2" />
              <rect x="184" y="132" width="18" height="72" rx="3" fill="#d97706" stroke="#92400e" strokeWidth="2" />
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <g key={i}>
                  <line x1="108" y1={140 + i * 11} x2="126" y2={140 + i * 11} stroke="#fef3c7" strokeWidth="1.5" />
                  <line x1="184" y1={140 + i * 11} x2="202" y2={140 + i * 11} stroke="#fef3c7" strokeWidth="1.5" />
                </g>
              ))}
              <text x="155" y="114" fontSize="12" fontWeight="800" fill="#92400e" textAnchor="middle">
                Stationary Coil
              </text>

              {/* Vibrating Machine + Permanent Magnet oscillating inside coil */}
              <g transform={`translate(0, ${-nowDispPx})`}>
                <rect x="64" y="258" width="182" height="32" rx="5" fill="#64748b" stroke="#1e293b" strokeWidth="2" />
                <text x="155" y="279" fontSize="14" fontWeight="800" fill="#ffffff" textAnchor="middle">
                  Vibrating Machine
                </text>
                {/* Push rod */}
                <rect x="148" y="200" width="14" height="58" fill="#475569" stroke="#1e293b" strokeWidth="1.5" />
                {/* Magnet N / S */}
                <rect x="134" y="142" width="42" height="29" rx="2" fill="#ef4444" stroke="#991b1b" strokeWidth="1.5" />
                <rect x="134" y="171" width="42" height="29" rx="2" fill="#3b82f6" stroke="#1e40af" strokeWidth="1.5" />
                <text x="155" y="162" fontSize="14" fontWeight="900" fill="#ffffff" textAnchor="middle">
                  N
                </text>
                <text x="155" y="191" fontSize="14" fontWeight="900" fill="#ffffff" textAnchor="middle">
                  S
                </text>
                {/* Flux lines cutting coil */}
                <path d="M 134 156 Q 116 170 134 186" fill="none" stroke="#059669" strokeWidth="2" strokeDasharray="4,2" />
                <path d="M 176 156 Q 194 170 176 186" fill="none" stroke="#059669" strokeWidth="2" strokeDasharray="4,2" />
              </g>

              {/* Velocity vector badge */}
              <text x="155" y="236" fontSize="13" fontWeight="800" fill="#059669" textAnchor="middle">
                v(t) = {(nowK.velNorm * physics.vPeakMmS).toFixed(1)} mm/s
              </text>

              <line x1="70" y1="330" x2="240" y2="330" stroke="#334155" strokeWidth="3" />
              <text x="155" y="347" fontSize="13" fontWeight="700" fill="#334155" textAnchor="middle">
                Flux cuts coil → EMF e(t) ∝ v(t)
              </text>
            </g>
          )}

          {/* MODE C: EDDY-CURRENT PROXIMITY PROBE */}
          {transducer === 'proximity' && (
            <g>
              {/* Stationary Probe Bracket on Top */}
              <rect x="92" y="72" width="126" height="22" rx="4" fill="#334155" />
              <text x="155" y="88" fontSize="13" fontWeight="800" fill="#ffffff" textAnchor="middle">
                Fixed Probe Mount
              </text>
              {/* Threaded Proximity Probe */}
              <rect x="137" y="94" width="36" height="66" fill="#94a3b8" stroke="#1e293b" strokeWidth="2" />
              <rect x="139" y="160" width="32" height="16" rx="3" fill="#7c3aed" stroke="#4c1d95" strokeWidth="2" />
              <text x="155" y="132" fontSize="12" fontWeight="800" fill="#0f172a" textAnchor="middle">
                RF Coil
              </text>

              {/* Vibrating Steel Shaft/Target below probe */}
              <g transform={`translate(0, ${-nowDispPx})`}>
                <rect x="74" y="220" width="162" height="58" rx="8" fill="#475569" stroke="#0f172a" strokeWidth="2.5" />
                <text x="155" y="252" fontSize="14" fontWeight="800" fill="#ffffff" textAnchor="middle">
                  Vibrating Steel Shaft
                </text>
                {/* Induced eddy current loops on shaft surface */}
                <ellipse
                  cx="155"
                  cy="226"
                  rx={26 + nowDispPx * 0.4}
                  ry="4"
                  fill="none"
                  stroke="#a855f7"
                  strokeWidth="2.5"
                />
              </g>

              {/* RF Field & Live Air Gap d(t) */}
              <path
                d={`M 142 176 Q 155 ${198 - nowDispPx * 0.5} 168 176`}
                fill="none"
                stroke="#7c3aed"
                strokeWidth="2.5"
                strokeDasharray="4,3"
              />
              <line x1="216" y1="176" x2="216" y2={220 - nowDispPx} stroke="#7c3aed" strokeWidth="2" />
              <text x="224" y="202" fontSize="13" fontWeight="800" fill="#6d28d9">
                d(t)
              </text>

              {/* Proximitor Demodulator box */}
              <rect x="214" y="100" width="68" height="32" rx="4" fill="#ede9fe" stroke="#7c3aed" strokeWidth="1.8" />
              <text x="248" y="121" fontSize="12" fontWeight="800" fill="#5b21b6" textAnchor="middle">
                RF Demod
              </text>
              <line x1="173" y1="116" x2="214" y2="116" stroke="#7c3aed" strokeWidth="2.5" />

              <line x1="70" y1="330" x2="240" y2="330" stroke="#334155" strokeWidth="3" />
              <text x="155" y="347" fontSize="13" fontWeight="700" fill="#334155" textAnchor="middle">
                Gap d(t) loads RF → V(t) ∝ y(t)
              </text>
            </g>
          )}

          {/* Connecting Signal Cable from Left Sensor to Right Oscilloscope */}
          <path
            d={`M 240 ${transducer === 'piezo' ? 117 - nowDispPx : transducer === 'velocity' ? 150 : 116} C 292 117, 294 ${nowVoltY}, ${scopeX1} ${nowVoltY}`}
            fill="none"
            stroke="none"
          />
          <line x1="298" y1="192" x2="324" y2="192" stroke={voltColor} strokeWidth="3.5" />
          <polygon points="324,192 314,186 314,198" fill={voltColor} />
          <text x="311" y="178" fontSize="12" fontWeight="800" fill={voltColor} textAnchor="middle">
            V(t)
          </text>

          {/* Right Stage: Live Oscilloscope */}
          <rect x="324" y="10" width="304" height="345" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
          <text x="476" y="34" fontSize="18" fontWeight="800" fill="#f8fafc" textAnchor="middle">
            2. Electrical Signal Scope
          </text>

          {/* Scope Legend */}
          <g fontSize="13" fontWeight="700">
            <line x1="342" y1="53" x2="364" y2="53" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="5,3" />
            <text x="369" y="57" fill="#7dd3fc">y(t) Mech</text>
            <line x1="466" y1="53" x2="488" y2="53" stroke={voltColor} strokeWidth="3" />
            <text x="493" y="57" fill="#f8fafc">V_out(t)</text>
          </g>

          {/* Oscilloscope Plot Box */}
          <rect x={scopeX0} y={scopeYMid - scopeHalfH - 8} width={scopeW} height={scopeHalfH * 2 + 16} rx="6" fill="#020617" stroke="#334155" strokeWidth="1.5" />

          {/* Grid Lines */}
          {[-1, -0.5, 0, 0.5, 1].map((gFrac) => {
            const gy = scopeYMid - gFrac * scopeHalfH;
            return (
              <line
                key={gFrac}
                x1={scopeX0}
                y1={gy}
                x2={scopeX1}
                y2={gy}
                stroke={gFrac === 0 ? '#475569' : '#1e293b'}
                strokeWidth={gFrac === 0 ? '1.5' : '1'}
                strokeDasharray={gFrac === 0 ? undefined : '3,3'}
              />
            );
          })}
          {[0.25, 0.5, 0.75].map((xFrac) => (
            <line
              key={xFrac}
              x1={scopeX0 + xFrac * scopeW}
              y1={scopeYMid - scopeHalfH - 8}
              x2={scopeX0 + xFrac * scopeW}
              y2={scopeYMid + scopeHalfH + 8}
              stroke="#1e293b"
              strokeWidth="1"
              strokeDasharray="3,3"
            />
          ))}

          {/* Scale Labels */}
          <text x={scopeX0 + 6} y={scopeYMid - scopeHalfH + 8} fontSize="12" fontWeight="700" fill="#cbd5e1">
            +{formatMv(physics.scopeCeilMv)}
          </text>
          <text x={scopeX0 + 6} y={scopeYMid - 4} fontSize="12" fontWeight="700" fill="#94a3b8">
            0 V
          </text>
          <text x={scopeX0 + 6} y={scopeYMid + scopeHalfH + 2} fontSize="12" fontWeight="700" fill="#cbd5e1">
            −{formatMv(physics.scopeCeilMv)}
          </text>

          {/* Waveforms */}
          <path d={dispPath} fill="none" stroke="#38bdf8" strokeWidth="2.2" strokeDasharray="6,4" opacity="0.9" />
          <path d={voltPath} fill="none" stroke={voltColor} strokeWidth="3.2" />

          {/* Live Right-Edge Instantaneous Dots matching Left Cutaway */}
          <line x1={scopeX1} y1={scopeYMid - scopeHalfH - 4} x2={scopeX1} y2={scopeYMid + scopeHalfH + 4} stroke="#475569" strokeWidth="1.5" />
          <circle cx={scopeX1} cy={nowDispY} r="4.5" fill="#38bdf8" stroke="#020617" strokeWidth="1.5" />
          <circle cx={scopeX1} cy={nowVoltY} r="5.5" fill={voltColor} stroke="#ffffff" strokeWidth="1.5" />

          {/* Time axis & live readout footer inside Scope */}
          <text x={scopeX0} y="314" fontSize="12" fontWeight="700" fill="#94a3b8">
            t − 80 ms
          </text>
          <text x={scopeX1} y="314" fontSize="12" fontWeight="700" fill="#f8fafc" textAnchor="end">
            t (now)
          </text>
          <rect x={scopeX0} y="324" width={scopeW} height="24" rx="4" fill="#1e293b" />
          <text x="479" y="340" fontSize="13" fontWeight="800" fill="#fde047" textAnchor="middle">
            Live V(t) = {nowVoltageMv >= 0 ? '+' : '−'}
            {formatMv(Math.abs(nowVoltageMv))} | Phase:{' '}
            {transducer === 'piezo' ? '180°' : transducer === 'velocity' ? '+90°' : '0°'}
          </text>
        </svg>

        {/* Governing Equation & Full Live Calculation Readout */}
        <div className="mt-1 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="overflow-x-auto">
              <MathRenderer math={physics.formula} display={false} />
            </div>
            <div className="text-[18px] font-mono tabular-nums font-bold text-rose-700 dark:text-cyan-300 shrink-0">
              {physics.readout}
            </div>
          </div>
          <div className="text-[12px] font-mono tabular-nums text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800 pt-1">
            {physics.detailCalc}
          </div>
        </div>
      </div>

      {/* Right Control Panel */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5">
        <div className="space-y-3">
          <div>
            <div className="text-[18px] font-bold text-slate-600 dark:text-slate-300 mb-1.5">
              Transducer Principle
            </div>
            <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
              {(
                [
                  ['piezo', 'Piezo'],
                  ['velocity', 'Velocity'],
                  ['proximity', 'Eddy Gap']
                ] as [VibrationTransducerMode, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTransducer(id)}
                  className={`px-1.5 py-1.5 rounded-lg text-[18px] font-semibold transition-colors cursor-pointer ${
                    transducer === id
                      ? 'bg-white dark:bg-slate-900 text-rose-600 dark:text-rose-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[18px] font-semibold mb-1">
              <span className="text-slate-700 dark:text-slate-300">Frequency (f)</span>
              <span className="font-mono tabular-nums text-rose-600 dark:text-rose-400">
                {freqHz} Hz ({freqHz * 60} RPM)
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={100}
              step={5}
              value={freqHz}
              onChange={(e) => setFreqHz(Number(e.target.value))}
              className="w-full accent-rose-600 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-[18px] font-semibold mb-1">
              <span className="text-slate-700 dark:text-slate-300">Amplitude (Y₀)</span>
              <span className="font-mono tabular-nums text-sky-600 dark:text-sky-400">
                ±{ampUm} µm
              </span>
            </div>
            <input
              type="range"
              min={20}
              max={300}
              step={10}
              value={ampUm}
              onChange={(e) => setAmpUm(Number(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex justify-between text-[18px] font-semibold mb-1">
              <span className="text-slate-700 dark:text-slate-300">Sensitivity (S)</span>
              <span className="font-mono tabular-nums text-indigo-600 dark:text-indigo-400">
                {physics.sensDisplay}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
              {VIB_SENSITIVITIES[transducer].map((val, idx) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setSensIdx(idx)}
                  className={`px-2 py-1 rounded-lg text-[18px] font-semibold transition-colors cursor-pointer ${
                    sensIdx === idx
                      ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-[18px] font-bold text-slate-600 dark:text-slate-300 mb-1">
              Machine Condition
            </div>
            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
              {(
                [
                  ['harmonic', 'Balanced (1×)'],
                  ['fault', 'Fault (+3×)']
                ] as [VibrationCondition, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setCondition(id)}
                  className={`px-2 py-1.5 rounded-lg text-[18px] font-semibold transition-colors cursor-pointer ${
                    condition === id
                      ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[18px] space-y-1">
          <div className="font-bold text-slate-900 dark:text-white">How Vibration Becomes Voltage:</div>
          <p className="text-slate-600 dark:text-slate-300 leading-snug">{physics.explanation}</p>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 6. C-TYPE BOURDON TUBE PRESSURE GAUGE SIMULATOR
// ============================================================================
type BourdonMaterialKey = 'bronze' | 'steel';
type BourdonInputMode = 'manual' | 'pulsating';

const BOURDON_MATERIALS: Record<
  BourdonMaterialKey,
  { name: string; maxBar: number; modulusGPa: number; tubeColor: string; tubeFill: string }
> = {
  bronze: {
    name: 'Phosphor Bronze',
    maxBar: 10,
    modulusGPa: 110,
    tubeColor: '#b45309',
    tubeFill: '#fef3c7'
  },
  steel: {
    name: '316 Stainless Steel',
    maxBar: 25,
    modulusGPa: 193,
    tubeColor: '#475569',
    tubeFill: '#e2e8f0'
  }
};

const BourdonGaugeSimulator: React.FC = () => {
  const [material, setMaterial] = useState<BourdonMaterialKey>('bronze');
  const [inputMode, setInputMode] = useState<BourdonInputMode>('manual');
  const [manualBar, setManualBar] = useState<number>(5.5);
  const [playing, setPlaying] = useState<boolean>(true);
  const tick = useAnimationTick(playing && inputMode === 'pulsating');

  const mat = BOURDON_MATERIALS[material];

  const handleMaterialChange = (next: BourdonMaterialKey) => {
    const prevMax = BOURDON_MATERIALS[material].maxBar;
    const nextMax = BOURDON_MATERIALS[next].maxBar;
    setMaterial(next);
    setManualBar((p) => Number(((p / prevMax) * nextMax).toFixed(1)));
  };

  // Active pressure (bar)
  const activeBar =
    inputMode === 'pulsating'
      ? Math.max(0.2, Math.min(mat.maxBar, mat.maxBar * (0.5 + 0.42 * Math.sin(tick * 2.1))))
      : Math.min(mat.maxBar, manualBar);

  const frac = Math.max(0, Math.min(1, activeBar / mat.maxBar)); // 0 -> 1

  // Exact mechanical C-tube uncurling kinematics
  // Root is clamped at angle 115 deg around initial center (156, 174) with R0 = 72
  const R0 = 72;
  const beta0Deg = 240; // sweeps from 115 deg clockwise to 355 deg
  const rootAngleRad = (115 * Math.PI) / 180;
  const rootX = 156 + R0 * Math.cos(rootAngleRad); // 125.6
  const rootY = 174 + R0 * Math.sin(rootAngleRad); // 239.3

  const R = R0 + frac * 12; // 72 -> 84 as pressure rounds oval & uncurls C-tube
  const Cx = rootX - R * Math.cos(rootAngleRad);
  const Cy = rootY - R * Math.sin(rootAngleRad);
  const betaDeg = (beta0Deg * R0) / R; // constant arc length S = R0 * beta0
  const tipAngleRad = ((115 + betaDeg) * Math.PI) / 180;
  const tipX = Cx + R * Math.cos(tipAngleRad);
  const tipY = Cy + R * Math.sin(tipAngleRad);

  // Build C-tube arc path from root -> tip
  const largeArc = betaDeg > 180 ? 1 : 0;
  const cTubePath = `M ${rootX.toFixed(1)} ${rootY.toFixed(1)} A ${R.toFixed(1)} ${R.toFixed(1)} 0 ${largeArc} 1 ${tipX.toFixed(1)} ${tipY.toFixed(1)}`;

  // Pinion (dial center inside mechanism) at (156, 174), Sector gear pivot at (190, 228)
  const pinionX = 156;
  const pinionY = 174;
  const sectorX = 190;
  const sectorY = 228;
  // Center distance = 63.8 px -> Pinion r = 12, Sector pitch r = 51.8 (Gear ratio 4.32:1)
  const pinionDeg = 135 + frac * 270; // 135° (7:30) -> 405° (4:30)
  const sectorSweepDeg = (frac * 270) / 4.32; // ~62.5° CCW
  const armAngleRad = ((10 - sectorSweepDeg) * Math.PI) / 180;
  const armLen = 58;
  const armPinX = sectorX + armLen * Math.cos(armAngleRad);
  const armPinY = sectorY + armLen * Math.sin(armAngleRad);

  // Dial needle coordinates (Right Panel, cx=480, cy=178, radius=112)
  const dialCx = 480;
  const dialCy = 178;
  const dialR = 112;
  const needleRad = (pinionDeg * Math.PI) / 180;
  const needleTipX = dialCx + 86 * Math.cos(needleRad);
  const needleTipY = dialCy + 86 * Math.sin(needleRad);
  const needleTailX = dialCx - 20 * Math.cos(needleRad);
  const needleTailY = dialCy - 20 * Math.sin(needleRad);

  // Internal mechanism ghost needle on left panel
  const mechNeedleRad = (pinionDeg * Math.PI) / 180;
  const mechTipX = pinionX + 52 * Math.cos(mechNeedleRad);
  const mechTipY = pinionY + 52 * Math.sin(mechNeedleRad);

  // Live physical metrics
  const pKpa = activeBar * 100;
  const pPsi = activeBar * 14.5038;
  const tipTravelMm = frac * (material === 'bronze' ? 3.8 : 3.2);
  const sectorRotDeg = sectorSweepDeg;
  const needleDeflectDeg = frac * 270;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch w-full">
      <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800 flex-wrap">
          <div className="flex items-center gap-2 text-[18px] font-bold text-slate-800 dark:text-slate-100">
            <Gauge className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>C-Type Bourdon Tube &amp; Gear Linkage</span>
          </div>
          <div className="flex items-center gap-1.5">
            {inputMode === 'pulsating' && (
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="px-2.5 py-1 rounded-md text-[18px] font-semibold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center gap-1 cursor-pointer"
              >
                {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{playing ? 'Pause' : 'Play'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                setMaterial('bronze');
                setInputMode('manual');
                setManualBar(5.5);
                setPlaying(true);
              }}
              className="px-2.5 py-1 rounded-md text-[18px] font-semibold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <svg viewBox="0 0 640 365" className="w-full h-auto max-h-[365px] my-1 select-none">
          <rect width="640" height="365" rx="10" fill="#ffffff" />

          {/* LEFT PANEL: Internal Cutaway Mechanism */}
          <rect x="12" y="10" width="314" height="345" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="169" y="34" fontSize="18" fontWeight="800" fill="#0f172a" textAnchor="middle">
            1. Internal C-Tube Mechanism
          </text>

          {/* Gauge Case Backing Circle */}
          <circle cx="169" cy="174" r="112" fill="#ffffff" stroke="#94a3b8" strokeWidth="2.5" strokeDasharray="5,4" />

          {/* Brass Inlet Socket */}
          <rect x="108" y="250" width="36" height="44" rx="4" fill="#d97706" stroke="#78350f" strokeWidth="2" />
          <rect x="118" y="294" width="16" height="22" fill="#f59e0b" stroke="#78350f" strokeWidth="1.5" />
          {/* Internal fluid channel into C-tube */}
          <line x1="126" y1="316" x2="126" y2="240" stroke="#ef4444" strokeWidth="5" opacity={0.35 + frac * 0.65} />
          <text x="169" y="308" fontSize="14" fontWeight="800" fill="#dc2626" textAnchor="start">
            P_in = {activeBar.toFixed(1)} bar
          </text>

          {/* Dashed Reference Unpressurized C-Tube Ghost (P = 0) */}
          <path
            d={`M ${rootX.toFixed(1)} ${rootY.toFixed(1)} A 72 72 0 1 1 227.7 167.7`}
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray="4,4"
          />

          {/* Live C-Type Oval Tube (Outer metallic wall + inner pressurized fluid core) */}
          <path
            d={cTubePath}
            fill="none"
            stroke={mat.tubeColor}
            strokeWidth="18"
            strokeLinecap="round"
          />
          <path
            d={cTubePath}
            fill="none"
            stroke={mat.tubeFill}
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d={cTubePath}
            fill="none"
            stroke="#ef4444"
            strokeWidth="7"
            strokeLinecap="round"
            opacity={0.18 + frac * 0.78}
          />

          {/* Sealed Free Tip Cap */}
          <circle cx={tipX} cy={tipY} r="7" fill="#334155" stroke="#0f172a" strokeWidth="1.5" />
          {frac > 0.05 && (
            <text x={Math.min(280, tipX + 12)} y={Math.max(58, tipY - 12)} fontSize="13" fontWeight="800" fill="#dc2626">
              Tip Uncurls ↑
            </text>
          )}

          {/* Connecting Rod Link (Tip -> Sector Gear Lever Arm Pin) */}
          <line
            x1={tipX}
            y1={tipY}
            x2={armPinX}
            y2={armPinY}
            stroke="#0284c7"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <circle cx={tipX} cy={tipY} r="3.5" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.5" />
          <circle cx={armPinX} cy={armPinY} r="4.5" fill="#bae6fd" stroke="#0369a1" strokeWidth="1.5" />

          {/* Sector Gear (Quadrant) rotating around (sectorX, sectorY) */}
          <g transform={`translate(${sectorX}, ${sectorY}) rotate(${-sectorSweepDeg})`}>
            {/* Sector arm to link pin */}
            <line x1="0" y1="0" x2={armLen * Math.cos((10 * Math.PI) / 180)} y2={armLen * Math.sin((10 * Math.PI) / 180)} stroke="#b45309" strokeWidth="7" strokeLinecap="round" />
            {/* Gear Quadrant Arc meshing with Pinion at top-left (-122 deg) */}
            <path
              d="M -46 -22 A 52 52 0 0 1 2 -52 L 0 0 Z"
              fill="#fde68a"
              stroke="#b45309"
              strokeWidth="2"
            />
            {/* Sector gear teeth */}
            {[-148, -138, -128, -118, -108, -98, -88].map((ang) => {
              const r1 = 50;
              const r2 = 55;
              const rad = (ang * Math.PI) / 180;
              return (
                <line
                  key={ang}
                  x1={r1 * Math.cos(rad)}
                  y1={r1 * Math.sin(rad)}
                  x2={r2 * Math.cos(rad)}
                  y2={r2 * Math.sin(rad)}
                  stroke="#92400e"
                  strokeWidth="3"
                />
              );
            })}
          </g>
          <circle cx={sectorX} cy={sectorY} r="5.5" fill="#78350f" stroke="#fef3c7" strokeWidth="1.5" />

          {/* Central Pinion Gear + Hairspring + Internal Pointer */}
          <g transform={`translate(${pinionX}, ${pinionY}) rotate(${pinionDeg})`}>
            <circle cx="0" cy="0" r="13" fill="#cbd5e1" stroke="#334155" strokeWidth="2" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((ang) => {
              const rad = (ang * Math.PI) / 180;
              return (
                <line
                  key={ang}
                  x1={11 * Math.cos(rad)}
                  y1={11 * Math.sin(rad)}
                  x2={15.5 * Math.cos(rad)}
                  y2={15.5 * Math.sin(rad)}
                  stroke="#334155"
                  strokeWidth="2.5"
                />
              );
            })}
          </g>
          {/* Hairspring Spiral */}
          <path
            d={`M ${pinionX} ${pinionY} m -6 0 a 6 6 0 1 0 12 0 a 9 9 0 1 0 -18 0`}
            fill="none"
            stroke="#d97706"
            strokeWidth="1.5"
            opacity="0.8"
          />
          {/* Internal Pointer Ghost */}
          <line
            x1={pinionX}
            y1={pinionY}
            x2={mechTipX}
            y2={mechTipY}
            stroke="#dc2626"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.8"
          />
          <circle cx={pinionX} cy={pinionY} r="4.5" fill="#0f172a" />

          {/* Bottom-Left Inset: Oval Cross-Section A-A Rounding Out */}
          <rect x="20" y="272" width="84" height="75" rx="6" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
          <text x="62" y="287" fontSize="12" fontWeight="800" fill="#0f172a" textAnchor="middle">
            Sec A-A
          </text>
          <ellipse
            cx="62"
            cy="315"
            rx={19 - frac * 3.5}
            ry={8 + frac * 5.5}
            fill={frac > 0.1 ? '#fecaca' : '#f1f5f9'}
            stroke={mat.tubeColor}
            strokeWidth="3"
          />
          <text x="62" y="341" fontSize="11" fontWeight="700" fill="#dc2626" textAnchor="middle">
            {frac < 0.25 ? 'Flat Oval' : frac < 0.7 ? 'Rounding' : 'Circular!'}
          </text>

          {/* Connecting Motion Arrow to Right Dial */}
          <line x1="326" y1="178" x2="346" y2="178" stroke="#d97706" strokeWidth="3.5" />
          <polygon points="348,178 338,172 338,184" fill="#d97706" />

          {/* RIGHT PANEL: Front Calibrated Dial Face */}
          <rect x="348" y="10" width="280" height="345" rx="8" fill="#0f172a" stroke="#334155" strokeWidth="1.5" />
          <text x="488" y="34" fontSize="18" fontWeight="800" fill="#f8fafc" textAnchor="middle">
            2. Calibrated Dial Deflection
          </text>

          {/* Outer Brass Bezel + White Dial Face */}
          <circle cx={dialCx} cy={dialCy} r={dialR + 10} fill="#d97706" stroke="#78350f" strokeWidth="3" />
          <circle cx={dialCx} cy={dialCy} r={dialR} fill="#ffffff" stroke="#334155" strokeWidth="2" />

          {/* 270 deg Scale Ticks and Labels (0 to mat.maxBar) */}
          {Array.from({ length: 51 }).map((_, idx) => {
            const tickFrac = idx / 50;
            const angRad = ((135 + tickFrac * 270) * Math.PI) / 180;
            const isMajor = idx % 5 === 0;
            const rInner = isMajor ? dialR - 18 : dialR - 10;
            const rOuter = dialR - 4;
            const x1 = dialCx + rInner * Math.cos(angRad);
            const y1 = dialCy + rInner * Math.sin(angRad);
            const x2 = dialCx + rOuter * Math.cos(angRad);
            const y2 = dialCy + rOuter * Math.sin(angRad);
            const labelVal = (tickFrac * mat.maxBar).toFixed(0);
            const lx = dialCx + (dialR - 33) * Math.cos(angRad);
            const ly = dialCy + (dialR - 33) * Math.sin(angRad) + 5;
            return (
              <g key={idx}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={tickFrac > 0.8 ? '#dc2626' : '#0f172a'}
                  strokeWidth={isMajor ? '2.5' : '1.2'}
                />
                {isMajor && (
                  <text
                    x={lx}
                    y={ly}
                    fontSize="14"
                    fontWeight="800"
                    fill={tickFrac > 0.8 ? '#dc2626' : '#0f172a'}
                    textAnchor="middle"
                  >
                    {labelVal}
                  </text>
                )}
              </g>
            );
          })}

          <text x={dialCx} y={dialCy - 32} fontSize="14" fontWeight="800" fill="#475569" textAnchor="middle">
            BOURDON
          </text>
          <text x={dialCx} y={dialCy + 52} fontSize="15" fontWeight="800" fill="#0f172a" textAnchor="middle">
            bar ({mat.maxBar} max)
          </text>
          <text x={dialCx} y={dialCy + 70} fontSize="13" fontWeight="700" fill="#0369a1" textAnchor="middle">
            {pKpa.toFixed(0)} kPa
          </text>

          {/* Dial Needle */}
          <line
            x1={needleTailX}
            y1={needleTailY}
            x2={needleTipX}
            y2={needleTipY}
            stroke="#dc2626"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <circle cx={dialCx} cy={dialCy} r="9" fill="#1e293b" stroke="#94a3b8" strokeWidth="2" />

          {/* Digital Deflection Summary Bar below Dial */}
          <rect x="364" y="314" width="248" height="30" rx="5" fill="#1e293b" />
          <text x="488" y="334" fontSize="14" fontWeight="800" fill="#fde047" textAnchor="middle">
            Needle Sweep: {needleDeflectDeg.toFixed(1)}° / 270°
          </text>
        </svg>

        {/* Governing Relation & Detailed Step Readout */}
        <div className="mt-1 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-1.5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="overflow-x-auto">
              <MathRenderer
                math={String.raw`\Delta\theta_{\text{needle}} = G_{\text{gear}}\,\Delta\phi_{\text{sector}} \propto \frac{P\,R^2}{E\,t^3}`}
                display={false}
              />
            </div>
            <div className="text-[18px] font-mono tabular-nums font-bold text-amber-700 dark:text-amber-300 shrink-0">
              {activeBar.toFixed(1)} bar · {needleDeflectDeg.toFixed(0)}°
            </div>
          </div>
          <div className="text-[12px] font-mono tabular-nums text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800 pt-1">
            P = {activeBar.toFixed(2)} bar ({pKpa.toFixed(0)} kPa, {pPsi.toFixed(1)} psi) | Material: {mat.name} (E = {mat.modulusGPa} GPa) | Tip Travel δ ≈ {tipTravelMm.toFixed(2)} mm | Sector Δφ = {sectorRotDeg.toFixed(1)}° × 4.32 Gear = {needleDeflectDeg.toFixed(1)}° Needle
          </div>
        </div>
      </div>

      {/* Right Control Panel */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5">
        <div className="space-y-3">
          <div>
            <div className="text-[18px] font-bold text-slate-600 dark:text-slate-300 mb-1.5">
              Input Pressure Source
            </div>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
              {(
                [
                  ['manual', 'Manual P'],
                  ['pulsating', 'Pump Pulse']
                ] as [BourdonInputMode, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setInputMode(id)}
                  className={`px-2 py-1.5 rounded-lg text-[18px] font-semibold transition-colors cursor-pointer ${
                    inputMode === id
                      ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[18px] font-semibold mb-1">
              <span className="text-slate-700 dark:text-slate-300">Applied Pressure (P)</span>
              <span className="font-mono tabular-nums text-rose-600 dark:text-rose-400">
                {activeBar.toFixed(1)} bar
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={mat.maxBar}
              step={0.1}
              value={activeBar}
              disabled={inputMode === 'pulsating'}
              onChange={(e) => setManualBar(Number(e.target.value))}
              className="w-full accent-rose-600 cursor-pointer disabled:opacity-60"
            />
          </div>

          <div>
            <div className="text-[18px] font-bold text-slate-600 dark:text-slate-300 mb-1.5">
              C-Tube Alloy &amp; Range
            </div>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
              {(
                [
                  ['bronze', 'Bronze (10 bar)'],
                  ['steel', 'Steel (25 bar)']
                ] as [BourdonMaterialKey, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleMaterialChange(id)}
                  className={`px-2 py-1.5 rounded-lg text-[18px] font-semibold transition-colors cursor-pointer ${
                    material === id
                      ? 'bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-[18px] space-y-1">
            <div className="font-bold text-amber-900 dark:text-amber-200">4-Step Needle Action:</div>
            <p className="text-amber-900/90 dark:text-amber-100/90 leading-snug">
              1. Pressure rounds the flat oval tube. 2. Hoop stress uncurls the C-arc tip outward. 3. Link pulls the sector gear. 4. Pinion multiplies tip travel into a 270° needle sweep.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Unit4InteractiveSims: React.FC<Unit4InteractiveSimsProps> = ({ simType }) => {
  switch (simType) {
    case 'manometer':
      return <ManometerSimulator />;
    case 'obstruction':
      return <ObstructionFlowSimulator />;
    case 'flow_vis':
      return <FlowVisualizationSimulator />;
    case 'field_wave':
      return <FieldWaveSensorSimulator />;
    case 'vibration':
      return <VibrationSignalSimulator />;
    case 'bourdon':
      return <BourdonGaugeSimulator />;
    case 'loadcell':
      return <LoadCellChainSim />;
    case 'multiaxis':
      return <MultiAxisHandSim />;
    case 'dispenser':
      return <DispenserLabSim />;
    default:
      return null;
  }
};
