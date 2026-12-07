import React, { useState, useEffect, useMemo } from 'react';
import { Play, Pause, RotateCcw, Gauge, Wind, Eye, Radio } from 'lucide-react';
import { MathRenderer } from './MathRenderer';

export type Unit4SimType = 'manometer' | 'obstruction' | 'flow_vis' | 'field_wave';

interface Unit4InteractiveSimsProps {
  simType: Unit4SimType;
  compact?: boolean;
}

const useAnimationTick = (playing: boolean) => {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!playing) return;
    let rafId = 0;
    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      setTick((t) => t + dt);
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [playing]);
  return tick;
};

// ============================================================================
// 1. MANOMETER ORIENTATION, FLUID VELOCITY & PRESSURE SIMULATOR
// ============================================================================
type ManometerMode = 'vertical' | 'inclined' | 'well' | 'differential';

const MANO_FLUIDS = {
  water: { name: 'Water', rho: 1000, color: '#0ea5e9', stroke: '#0369a1' },
  oil: { name: 'Oil', rho: 820, color: '#ef4444', stroke: '#b91c1c' },
  mercury: { name: 'Mercury', rho: 13600, color: '#64748b', stroke: '#334155' }
};

const ManometerSimulator: React.FC = () => {
  const [mode, setMode] = useState<ManometerMode>('inclined');
  const [manoFluid, setManoFluid] = useState<keyof typeof MANO_FLUIDS>('oil');
  const [flowVelocity, setFlowVelocity] = useState<number>(18);
  const [angleDeg, setAngleDeg] = useState<number>(30);
  const [areaRatio, setAreaRatio] = useState<number>(0.05);
  const [playing, setPlaying] = useState<boolean>(true);
  const tick = useAnimationTick(playing);

  const g = 9.81;
  const rhoProcess = mode === 'differential' ? 1000 : 1.225;
  const rhoMano = MANO_FLUIDS[manoFluid].rho;
  const fluidStyle = MANO_FLUIDS[manoFluid];

  const calc = useMemo(() => {
    const vEff = mode === 'differential' ? flowVelocity * 0.14 : flowVelocity;
    const deltaP = 0.5 * rhoProcess * vEff * vEff;
    const effectiveRhoDiff = Math.max(200, rhoMano - (mode === 'differential' ? rhoProcess : 1.2));
    const hMeters = deltaP / (effectiveRhoDiff * g);
    const hMm = hMeters * 1000;

    const thetaRad = (angleDeg * Math.PI) / 180;
    const sinTheta = Math.max(0.15, Math.sin(thetaRad));
    const slantLengthMm = mode === 'inclined' ? hMm / sinTheta : hMm;
    const wellDropMm = mode === 'well' ? hMm * (areaRatio / (1 + areaRatio)) : hMm / 2;
    const wellRiseMm = mode === 'well' ? hMm * (1 / (1 + areaRatio)) : hMm / 2;
    const sensitivityGain = mode === 'inclined' ? 1 / sinTheta : 1;

    let formulaLatex = String.raw`\Delta P = (\rho_m - \rho_f)\,g\,h`;
    if (mode === 'inclined') {
      formulaLatex = String.raw`\Delta P = (\rho_m - \rho_f)\,g\,L\,\sin\theta`;
    } else if (mode === 'well') {
      formulaLatex = String.raw`\Delta P = \rho_m\,g\,h_2\!\left(1 + \frac{A_2}{A_1}\right)`;
    } else if (mode === 'differential') {
      formulaLatex = String.raw`P_A - P_B = (\rho_m - \rho_f)\,g\,h`;
    }

    return {
      vEff,
      deltaP,
      effectiveRhoDiff,
      hMm,
      slantLengthMm,
      wellDropMm,
      wellRiseMm,
      sensitivityGain,
      formulaLatex
    };
  }, [mode, flowVelocity, angleDeg, areaRatio, rhoMano, rhoProcess]);

  const normDeflect = Math.min(1, calc.hMm / 120);
  const pxShift = normDeflect * 64;
  const thetaRad = (angleDeg * Math.PI) / 180;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch w-full">
      {/* Left Interactive Stage */}
      <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800 flex-wrap">
          <div className="flex items-center gap-2 text-[18px] font-bold text-slate-800 dark:text-slate-100">
            <Gauge className="w-5 h-5 text-blue-600 dark:text-cyan-400 shrink-0" />
            <span>Hydrostatic Column &amp; Flow Tap</span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="px-2.5 py-1 rounded-md text-[18px] font-semibold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center gap-1 cursor-pointer hover:border-blue-500"
            >
              {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{playing ? 'Pause' : 'Play'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setFlowVelocity(18);
                setAngleDeg(30);
                setAreaRatio(0.05);
              }}
              className="px-2.5 py-1 rounded-md text-[18px] font-semibold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center gap-1 cursor-pointer hover:border-blue-500"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <svg viewBox="0 0 640 360" className="w-full h-auto max-h-[360px] my-1 select-none">
          <rect width="640" height="360" rx="10" fill="#ffffff" />

          {/* Top Process Flow Duct / Pipe */}
          <rect x="24" y="18" width="592" height="68" rx="8" fill="#eff6ff" stroke="#3b82f6" strokeWidth="2" />
          <line x1="24" y1="18" x2="616" y2="18" stroke="#1e40af" strokeWidth="3" />
          <line x1="24" y1="86" x2="616" y2="86" stroke="#1e40af" strokeWidth="3" />
          <text x="36" y="42" fontSize="19" fontWeight="700" fill="#1e3a8a">
            {mode === 'differential' ? 'Liquid Pipe' : 'Air Duct'} · v = {calc.vEff.toFixed(1)} m/s
          </text>

          {/* Animated Flow Particles in Pipe */}
          {Array.from({ length: 11 }).map((_, idx) => {
            const speedPx = Math.max(15, flowVelocity * 5.2);
            const xPos = 35 + ((idx * 54 + tick * speedPx) % 565);
            const yPos = 54 + ((idx % 3) - 1) * 12;
            return (
              <g key={idx}>
                <circle cx={xPos} cy={yPos} r="3.5" fill="#2563eb" opacity="0.75" />
                <line
                  x1={xPos - 14}
                  y1={yPos}
                  x2={xPos - 4}
                  y2={yPos}
                  stroke="#3b82f6"
                  strokeWidth="1.5"
                  opacity="0.6"
                />
              </g>
            );
          })}

          {/* Pressure Taps from Pipe to Manometer */}
          {mode === 'differential' ? (
            <>
              <path d="M 160 86 L 160 155" stroke="#dc2626" strokeWidth="6" fill="none" />
              <path d="M 160 86 L 160 155" stroke="#fecaca" strokeWidth="2.5" fill="none" />
              <circle cx="160" cy="86" r="4.5" fill="#dc2626" />
              <text x="172" y="114" fontSize="19" fontWeight="700" fill="#b91c1c">
                P₁ High
              </text>

              <polygon points="350,20 410,36 470,20" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
              <polygon points="350,84 410,68 470,84" fill="#cbd5e1" stroke="#475569" strokeWidth="1.5" />
              <path d="M 410 84 L 410 155" stroke="#0284c7" strokeWidth="6" fill="none" />
              <path d="M 410 84 L 410 155" stroke="#bae6fd" strokeWidth="2.5" fill="none" />
              <circle cx="410" cy="84" r="4.5" fill="#0284c7" />
              <text x="422" y="114" fontSize="19" fontWeight="700" fill="#0369a1">
                P₂ Throat
              </text>
            </>
          ) : (
            <>
              <path d="M 160 86 L 160 54 L 195 54" stroke="#dc2626" strokeWidth="5" fill="none" strokeLinecap="round" />
              <path d="M 160 86 L 160 155" stroke="#dc2626" strokeWidth="6" fill="none" />
              <text x="172" y="114" fontSize="19" fontWeight="700" fill="#b91c1c">
                P_total
              </text>

              <text x="360" y="114" fontSize="19" fontWeight="700" fill="#475569">
                P_ref (Static)
              </text>
            </>
          )}

          {/* ================= MANOMETER GEOMETRIES ================= */}
          {(mode === 'vertical' || mode === 'differential') && (
            <g>
              <path
                d="M 160 150 L 160 305 A 90 40 0 0 0 340 305 L 340 150"
                fill="none"
                stroke="#334155"
                strokeWidth="26"
                strokeLinecap="round"
              />
              <path
                d="M 160 150 L 160 305 A 90 40 0 0 0 340 305 L 340 150"
                fill="none"
                stroke="#f8fafc"
                strokeWidth="20"
                strokeLinecap="round"
              />
              <path
                d={`M 160 ${232 + pxShift * 0.55} L 160 305 A 90 40 0 0 0 340 305 L 340 ${232 - pxShift * 0.55}`}
                fill="none"
                stroke={fluidStyle.color}
                strokeWidth="17"
              />
              <line x1="130" y1="232" x2="375" y2="232" stroke="#94a3b8" strokeDasharray="4,4" strokeWidth="1.5" />
              <line
                x1="145"
                y1={232 + pxShift * 0.55}
                x2="395"
                y2={232 + pxShift * 0.55}
                stroke="#0f172a"
                strokeDasharray="3,3"
                strokeWidth="1.2"
              />
              <line
                x1="340"
                y1={232 - pxShift * 0.55}
                x2="395"
                y2={232 - pxShift * 0.55}
                stroke="#0f172a"
                strokeDasharray="3,3"
                strokeWidth="1.2"
              />
              <line
                x1="385"
                y1={232 - pxShift * 0.55}
                x2="385"
                y2={232 + pxShift * 0.55}
                stroke="#dc2626"
                strokeWidth="2.5"
              />
              <text x="396" y="238" fontSize="20" fontWeight="800" fill="#dc2626">
                h = {calc.hMm.toFixed(1)} mm
              </text>
              {mode === 'differential' && (
                <path d="M 410 150 L 340 150" stroke="#0284c7" strokeWidth="6" fill="none" />
              )}
            </g>
          )}

          {mode === 'inclined' && (
            <g>
              <rect x="132" y="205" width="58" height="106" rx="6" fill="#f8fafc" stroke="#334155" strokeWidth="3" />
              <rect
                x="135"
                y={255 + pxShift * 0.14}
                width="52"
                height={53 - pxShift * 0.14}
                fill={fluidStyle.color}
                opacity="0.9"
              />
              <path d="M 160 150 L 160 205" stroke="#dc2626" strokeWidth="6" fill="none" />

              {(() => {
                const originX = 188;
                const originY = 298;
                const tubeLen = 275;
                const endX = originX + tubeLen * Math.cos(thetaRad);
                const endY = originY - tubeLen * Math.sin(thetaRad);
                const fillLen = Math.min(tubeLen - 16, 48 + Math.min(1, calc.slantLengthMm / 240) * 195);
                const fillX = originX + fillLen * Math.cos(thetaRad);
                const fillY = originY - fillLen * Math.sin(thetaRad);
                return (
                  <g>
                    <line
                      x1={originX}
                      y1={originY}
                      x2={endX}
                      y2={endY}
                      stroke="#334155"
                      strokeWidth="18"
                      strokeLinecap="round"
                    />
                    <line
                      x1={originX}
                      y1={originY}
                      x2={endX}
                      y2={endY}
                      stroke="#f8fafc"
                      strokeWidth="12"
                      strokeLinecap="round"
                    />
                    <line
                      x1={originX}
                      y1={originY}
                      x2={fillX}
                      y2={fillY}
                      stroke={fluidStyle.color}
                      strokeWidth="10"
                      strokeLinecap="round"
                    />
                    <line x1={originX} y1={originY} x2="500" y2={originY} stroke="#64748b" strokeDasharray="4,4" strokeWidth="1.5" />
                    <path
                      d={`M ${originX + 65} ${originY} A 65 65 0 0 0 ${originX + 65 * Math.cos(thetaRad)} ${originY - 65 * Math.sin(thetaRad)}`}
                      fill="none"
                      stroke="#0f172a"
                      strokeWidth="2"
                    />
                    <text x={originX + 76} y={originY - 10} fontSize="19" fontWeight="800" fill="#0f172a">
                      θ = {angleDeg}°
                    </text>

                    <line x1={fillX} y1={fillY} x2={fillX} y2={255} stroke="#0f172a" strokeDasharray="3,3" strokeWidth="1.5" />
                    <text
                      x={fillX > 410 ? fillX - 12 : fillX + 10}
                      y={Math.max(150, fillY - 10)}
                      fontSize="19"
                      fontWeight="800"
                      fill="#dc2626"
                      textAnchor={fillX > 410 ? 'end' : 'start'}
                    >
                      L = {calc.slantLengthMm.toFixed(0)} mm ({calc.sensitivityGain.toFixed(1)}×)
                    </text>
                  </g>
                );
              })()}
            </g>
          )}

          {mode === 'well' && (
            <g>
              <rect x="120" y="176" width="96" height="140" rx="6" fill="#f8fafc" stroke="#334155" strokeWidth="3" />
              <rect
                x="123"
                y={248 + pxShift * 0.14}
                width="90"
                height={65 - pxShift * 0.14}
                fill={fluidStyle.color}
              />
              <path d="M 160 150 L 160 176" stroke="#dc2626" strokeWidth="6" fill="none" />
              <text x="168" y="344" fontSize="19" fontWeight="700" fill="#334155" textAnchor="middle">
                Well A₁
              </text>

              <path d="M 216 302 L 350 302 L 350 140" fill="none" stroke="#334155" strokeWidth="18" strokeLinecap="round" />
              <path d="M 216 302 L 350 302 L 350 140" fill="none" stroke="#f8fafc" strokeWidth="12" strokeLinecap="round" />
              <path
                d={`M 213 302 L 350 302 L 350 ${248 - pxShift * 1.1}`}
                fill="none"
                stroke={fluidStyle.color}
                strokeWidth="10"
              />
              <text x="350" y="344" fontSize="19" fontWeight="700" fill="#334155" textAnchor="middle">
                Tube A₂
              </text>

              <line x1="120" y1="248" x2="395" y2="248" stroke="#94a3b8" strokeDasharray="4,4" strokeWidth="1.5" />
              <line x1="382" y1="248" x2="382" y2={248 - pxShift * 1.1} stroke="#dc2626" strokeWidth="2.5" />
              <text x="394" y="214" fontSize="19" fontWeight="800" fill="#dc2626">
                h₂ = {calc.wellRiseMm.toFixed(1)} mm
              </text>
              <text x="394" y="240" fontSize="19" fontWeight="700" fill="#475569">
                h₁ = {calc.wellDropMm.toFixed(1)} mm
              </text>
            </g>
          )}
        </svg>

        {/* Live Formula Card */}
        <div className="mt-1 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="overflow-x-auto">
            <MathRenderer math={calc.formulaLatex} display={false} />
          </div>
          <div className="text-[18px] font-mono tabular-nums font-bold text-blue-700 dark:text-cyan-300 shrink-0">
            ΔP = {calc.deltaP.toFixed(0)} Pa · h = {calc.hMm.toFixed(1)} mm
          </div>
        </div>
      </div>

      {/* Right Control & Concept Panel */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5">
        <div className="space-y-3">
          <div>
            <div className="text-[18px] font-bold text-slate-600 dark:text-slate-300 mb-1.5">
              Manometer Type
            </div>
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
              {(
                [
                  ['vertical', 'Vertical U'],
                  ['inclined', 'Inclined (θ)'],
                  ['well', 'Well-Type'],
                  ['differential', 'Differential']
                ] as [ManometerMode, string][]
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setMode(id)}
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
              Indicator Liquid
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {(Object.keys(MANO_FLUIDS) as (keyof typeof MANO_FLUIDS)[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setManoFluid(key)}
                  className={`px-2 py-1.5 rounded-lg text-[18px] font-semibold border transition-colors cursor-pointer ${
                    manoFluid === key
                      ? 'bg-blue-50 dark:bg-blue-950/60 border-blue-500 text-blue-700 dark:text-blue-300'
                      : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {MANO_FLUIDS[key].name}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-[18px] font-semibold mb-1">
              <span className="text-slate-700 dark:text-slate-300">Velocity (v)</span>
              <span className="font-mono tabular-nums text-blue-600 dark:text-cyan-400">
                {calc.vEff.toFixed(1)} m/s
              </span>
            </div>
            <input
              type="range"
              min={2}
              max={38}
              step={0.5}
              value={flowVelocity}
              onChange={(e) => setFlowVelocity(Number(e.target.value))}
              className="w-full accent-blue-600 cursor-pointer"
            />
          </div>

          {mode === 'inclined' && (
            <div>
              <div className="flex justify-between text-[18px] font-semibold mb-1">
                <span className="text-slate-700 dark:text-slate-300">Angle (θ)</span>
                <span className="font-mono tabular-nums text-rose-600 dark:text-rose-400">
                  {angleDeg}° ({calc.sensitivityGain.toFixed(1)}×)
                </span>
              </div>
              <input
                type="range"
                min={15}
                max={90}
                step={5}
                value={angleDeg}
                onChange={(e) => setAngleDeg(Number(e.target.value))}
                className="w-full accent-rose-600 cursor-pointer"
              />
            </div>
          )}

          {mode === 'well' && (
            <div>
              <div className="flex justify-between text-[18px] font-semibold mb-1">
                <span className="text-slate-700 dark:text-slate-300">Ratio (A₂/A₁)</span>
                <span className="font-mono tabular-nums text-amber-600 dark:text-amber-400">
                  {areaRatio.toFixed(2)}
                </span>
              </div>
              <input
                type="range"
                min={0.02}
                max={0.25}
                step={0.01}
                value={areaRatio}
                onChange={(e) => setAreaRatio(Number(e.target.value))}
                className="w-full accent-amber-600 cursor-pointer"
              />
            </div>
          )}
        </div>

        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1 text-[18px]">
          <div className="font-bold text-slate-900 dark:text-white">How It Responds:</div>
          <p className="text-slate-600 dark:text-slate-300 leading-snug">
            {mode === 'inclined'
              ? `θ = ${angleDeg}° stretches h = ${calc.hMm.toFixed(1)} mm to L = ${calc.slantLengthMm.toFixed(0)} mm along the scale.`
              : mode === 'well'
              ? `Wide well A₁ concentrates motion onto one narrow scale (h₂ = ${calc.wellRiseMm.toFixed(1)} mm).`
              : mode === 'differential'
              ? `Faster pipe flow lowers throat pressure P₂, pulling column height h upward.`
              : `Higher airspeed increases stagnation nose pressure, pushing the right column up.`}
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
  const pipeDiaM = 0.1;

  const calc = useMemo(() => {
    const throatAreaRatio = beta * beta;
    const v2 = v1 / throatAreaRatio;
    const cd = meter === 'orifice' ? 0.61 : meter === 'nozzle' ? 0.96 : 0.985;
    const permanentLossPct =
      meter === 'orifice' ? Math.round((1 - beta * beta) * 78) : meter === 'nozzle' ? 42 : 12;

    const deltaP = (0.5 * rho * (v2 * v2 - v1 * v1)) / (cd * cd) * 0.65;
    const lossPa = deltaP * (permanentLossPct / 100);
    const area2 = Math.PI * Math.pow((pipeDiaM * beta) / 2, 2);
    const flowLps = Math.PI * Math.pow(pipeDiaM / 2, 2) * v1 * 1000;

    return { v2, cd, permanentLossPct, deltaP, lossPa, area2, flowLps };
  }, [meter, v1, beta]);

  const p1Height = 105;
  const dropPx = Math.min(82, (calc.deltaP / 45000) * 80);
  const p2Height = Math.max(16, p1Height - dropPx);
  const p3Height = Math.max(p2Height + 4, p1Height - dropPx * (calc.permanentLossPct / 100));

  const halfThroatPx = 56 * beta;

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

        <svg viewBox="0 0 640 360" className="w-full h-auto max-h-[360px] my-1 select-none">
          <rect width="640" height="360" rx="10" fill="#ffffff" />

          {/* Top 3 Piezometer Pressure Tubes */}
          {[
            { x: 110, h: p1Height, label: 'P₁ Inlet', color: '#2563eb' },
            { x: 300, h: p2Height, label: 'P₂ Throat', color: '#dc2626' },
            { x: 475, h: p3Height, label: 'P₃ Exit', color: '#059669' }
          ].map((tap) => (
            <g key={tap.label}>
              <rect x={tap.x - 10} y="28" width="20" height="144" fill="#f8fafc" stroke="#475569" strokeWidth="2" />
              <rect x={tap.x - 7} y={172 - tap.h} width="14" height={tap.h} fill={tap.color} opacity="0.8" />
              <text x={tap.x} y="22" fontSize="19" fontWeight="800" fill={tap.color} textAnchor="middle">
                {tap.label}
              </text>
            </g>
          ))}

          {/* Permanent Loss Marker between P1 and P3 */}
          <line x1="120" y1={172 - p1Height} x2="508" y2={172 - p1Height} stroke="#94a3b8" strokeDasharray="4,3" strokeWidth="1.5" />
          <line x1="498" y1={172 - p1Height} x2="498" y2={172 - p3Height} stroke="#e11d48" strokeWidth="2.5" />
          <text x="510" y={172 - (p1Height + p3Height) / 2 + 6} fontSize="19" fontWeight="800" fill="#e11d48">
            Loss {calc.permanentLossPct}%
          </text>

          {/* Main Pipe Body */}
          <rect x="28" y="174" width="584" height="112" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2.5" />

          {/* Obstruction Geometry */}
          {meter === 'orifice' && (
            <g>
              <rect x="244" y="174" width="12" height={56 - halfThroatPx} fill="#334155" />
              <rect x="244" y={230 + halfThroatPx} width="12" height={56 - halfThroatPx} fill="#334155" />
              <path
                d={`M 256 ${230 - halfThroatPx} Q 290 ${230 - halfThroatPx * 0.78} 315 ${230 - halfThroatPx * 0.78} Q 375 ${230 - halfThroatPx * 0.8} 440 178`}
                fill="none"
                stroke="#0284c7"
                strokeWidth="2"
                strokeDasharray="5,4"
              />
              <path
                d={`M 256 ${230 + halfThroatPx} Q 290 ${230 + halfThroatPx * 0.78} 315 ${230 + halfThroatPx * 0.78} Q 375 ${230 + halfThroatPx * 0.8} 440 282`}
                fill="none"
                stroke="#0284c7"
                strokeWidth="2"
                strokeDasharray="5,4"
              />
              {[
                { cx: 292, cy: 190 },
                { cx: 332, cy: 192 },
                { cx: 292, cy: 270 },
                { cx: 332, cy: 268 }
              ].map((eddy, i) => (
                <circle
                  key={i}
                  cx={eddy.cx}
                  cy={eddy.cy}
                  r="11"
                  fill="none"
                  stroke="#e11d48"
                  strokeWidth="1.8"
                  strokeDasharray="6,4"
                  transform={`rotate(${(tick * (i % 2 === 0 ? 180 : -180)) % 360} ${eddy.cx} ${eddy.cy})`}
                />
              ))}
              <text x="320" y="312" fontSize="19" fontWeight="800" fill="#e11d48" textAnchor="middle">
                Vena Contracta + Eddies (High Loss)
              </text>
            </g>
          )}

          {meter === 'nozzle' && (
            <g>
              <path
                d={`M 210 174 Q 240 174 265 ${230 - halfThroatPx} L 315 ${230 - halfThroatPx} L 315 174 Z`}
                fill="#475569"
              />
              <path
                d={`M 210 286 Q 240 286 265 ${230 + halfThroatPx} L 315 ${230 + halfThroatPx} L 315 286 Z`}
                fill="#475569"
              />
              <text x="320" y="312" fontSize="19" fontWeight="800" fill="#b45309" textAnchor="middle">
                Smooth Inlet · Abrupt Exit
              </text>
            </g>
          )}

          {meter === 'venturi' && (
            <g>
              <polygon
                points={`190,174 265,${230 - halfThroatPx} 335,${230 - halfThroatPx} 470,174`}
                fill="#475569"
              />
              <polygon
                points={`190,286 265,${230 + halfThroatPx} 335,${230 + halfThroatPx} 470,286`}
                fill="#475569"
              />
              <text x="320" y="312" fontSize="19" fontWeight="800" fill="#059669" textAnchor="middle">
                Gradual Cone (Best Recovery)
              </text>
            </g>
          )}

          {/* Animated Streamline Particles Accelerating Through Throat */}
          {Array.from({ length: 18 }).map((_, i) => {
            const lane = (i % 3) - 1;
            const phase = (i * 0.16 + tick * v1 * 0.15) % 1;
            const x = 35 + phase * 570;

            const distFromThroat = Math.abs(x - 310);
            const squeeze = Math.exp(-Math.pow(distFromThroat / 75, 2));
            const effectiveHalf = 42 * (1 - squeeze * (1 - beta * 0.92));
            const y = 230 + lane * effectiveHalf * 0.72;
            const dotR = 3.2 + squeeze * 0.8;
            const streakLen = 8 + squeeze * (calc.v2 / v1) * 7;

            return (
              <g key={i}>
                <line x1={x - streakLen} y1={y} x2={x} y2={y} stroke={squeeze > 0.5 ? '#dc2626' : '#0284c7'} strokeWidth="2" />
                <circle cx={x} cy={y} r={dotR} fill={squeeze > 0.5 ? '#dc2626' : '#0369a1'} />
              </g>
            );
          })}

          {/* Bottom Velocity Labels */}
          <text x="110" y="346" fontSize="19" fontWeight="800" fill="#0369a1" textAnchor="middle">
            v₁ = {v1.toFixed(1)} m/s
          </text>
          <text x="320" y="346" fontSize="19" fontWeight="800" fill="#dc2626" textAnchor="middle">
            v₂ = {calc.v2.toFixed(1)} m/s
          </text>
          <text x="530" y="346" fontSize="19" fontWeight="800" fill="#0369a1" textAnchor="middle">
            Q = {calc.flowLps.toFixed(1)} L/s
          </text>
        </svg>

        <div className="mt-1 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="overflow-x-auto">
            <MathRenderer math={String.raw`Q = C_d A_2 \sqrt{\frac{2\Delta P}{\rho(1-\beta^4)}}`} display={false} />
          </div>
          <div className="text-[18px] font-mono tabular-nums font-bold text-teal-700 dark:text-teal-300 shrink-0">
            C_d={calc.cd} · ΔP={(calc.deltaP / 1000).toFixed(1)} kPa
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
              <span className="text-slate-700 dark:text-slate-300">Ratio (β = d/D)</span>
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
              ? 'Sharp plate sheds turbulent eddies behind vena contracta, wasting ~60–75% of ΔP.'
              : meter === 'nozzle'
              ? 'Rounded inlet gives high Cd ≈ 0.96, while the abrupt exit causes moderate eddies.'
              : 'Long exit diffuser slows flow smoothly, recovering 85–90% of upstream pressure P₁.'}
          </p>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// 3. OPTICAL FLOW VISUALIZATION SIMULATOR (PIV · SCHLIEREN · BOS)
// ============================================================================
type VisMode = 'piv' | 'schlieren' | 'bos';

const FlowVisualizationSimulator: React.FC = () => {
  const [visMode, setVisMode] = useState<VisMode>('piv');
  const [flowSpeed, setFlowSpeed] = useState<number>(1.8);
  const [knifeEdgePct, setKnifeEdgePct] = useState<number>(50);
  const [showVectors, setShowVectors] = useState<boolean>(true);
  const [bosDistorted, setBosDistorted] = useState<boolean>(true);
  const [playing, setPlaying] = useState<boolean>(true);
  const tick = useAnimationTick(playing);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch w-full">
      <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3">
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800 flex-wrap">
          <div className="flex items-center gap-2 text-[18px] font-bold text-slate-800 dark:text-slate-100">
            <Eye className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>
              {visMode === 'piv'
                ? 'PIV Laser Sheet Tracking'
                : visMode === 'schlieren'
                ? 'Z-Type Mirror Schlieren'
                : 'Background Oriented Schlieren'}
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

        <svg viewBox="0 0 640 360" className="w-full h-auto max-h-[360px] my-1 select-none">
          {visMode === 'piv' && (
            <g>
              <rect width="640" height="360" rx="10" fill="#090d16" />
              <polygon points="320,12 20,295 620,295" fill="#22c55e" opacity="0.12" />
              <rect x="20" y="55" width="600" height="255" fill="#16a34a" opacity="0.06" stroke="#22c55e" strokeWidth="1" strokeDasharray="4,4" />
              <text x="320" y="36" fontSize="19" fontWeight="800" fill="#4ade80" textAnchor="middle">
                Pulsed Green Laser Sheet (532 nm)
              </text>

              <path d="M 165 182 Q 245 142 365 182 Q 255 198 165 182 Z" fill="#334155" stroke="#94a3b8" strokeWidth="2" />

              {Array.from({ length: 36 }).map((_, idx) => {
                const row = Math.floor(idx / 6);
                const col = idx % 6;
                const x = 40 + ((col * 100 + tick * 80 * flowSpeed + row * 28) % 575);
                const baseY = 82 + row * 41;
                const dx = x - 255;
                const dy = baseY - 180;
                const nearWing = Math.exp(-(dx * dx) / 9000) * Math.exp(-(dy * dy) / 2800);
                const y = baseY + (dy >= 0 ? 1 : -1) * nearWing * 26;
                const wakeSwirl = x > 350 && Math.abs(dy) < 42 ? Math.sin(tick * 5 + idx) * 9 : 0;
                const py = y + wakeSwirl;
                const localSpeed = 12 + flowSpeed * 12 + (dy < 0 ? nearWing * 14 : 0);

                return (
                  <g key={idx}>
                    <circle cx={x} cy={py} r="2.8" fill="#86efac" />
                    {showVectors && (
                      <line
                        x1={x}
                        y1={py}
                        x2={x + localSpeed}
                        y2={py + wakeSwirl * 0.35}
                        stroke={dy < 0 && nearWing > 0.2 ? '#facc15' : '#38bdf8'}
                        strokeWidth="1.6"
                      />
                    )}
                  </g>
                );
              })}

              <text x="320" y="342" fontSize="19" fontWeight="700" fill="#cbd5e1" textAnchor="middle">
                V = Δs / Δt · Velocity Vectors &amp; Wake Vortices
              </text>
            </g>
          )}

          {visMode === 'schlieren' && (
            <g>
              <rect width="640" height="360" rx="10" fill="#ffffff" />
              <circle cx="46" cy="92" r="10" fill="#facc15" stroke="#ca8a04" strokeWidth="2" />
              <text x="46" y="66" fontSize="19" fontWeight="800" fill="#854d0e" textAnchor="middle">
                LED
              </text>

              <path d="M 105 42 Q 82 140 105 238" fill="none" stroke="#1e40af" strokeWidth="7" strokeLinecap="round" />
              <text x="64" y="262" fontSize="19" fontWeight="800" fill="#1e40af">
                Mirror 1
              </text>

              <path d="M 525 42 Q 548 140 525 238" fill="none" stroke="#1e40af" strokeWidth="7" strokeLinecap="round" />
              <text x="530" y="262" fontSize="19" fontWeight="800" fill="#1e40af">
                Mirror 2
              </text>

              <line x1="56" y1="92" x2="96" y2="62" stroke="#eab308" strokeWidth="2" />
              <line x1="56" y1="92" x2="94" y2="140" stroke="#eab308" strokeWidth="2" />
              <line x1="56" y1="92" x2="96" y2="218" stroke="#eab308" strokeWidth="2" />

              {[-62, -32, 0, 32, 62].map((offset, idx) => {
                const y = 140 + offset;
                const bend = Math.sin(tick * 3 * flowSpeed + idx) * (idx === 2 || idx === 3 ? 11 : 4);
                return (
                  <g key={idx}>
                    <line x1="96" y1={y} x2="310" y2={y} stroke="#f59e0b" strokeWidth="2" opacity="0.85" />
                    <line x1="310" y1={y} x2="532" y2={y + bend} stroke={Math.abs(bend) > 6 ? '#dc2626' : '#f59e0b'} strokeWidth="2" />
                  </g>
                );
              })}

              <rect x="303" y="218" width="14" height="32" fill="#e2e8f0" stroke="#64748b" />
              <path
                d={`M 310 218 Q ${304 + Math.sin(tick * 5) * 4} 195 310 185 Q ${316 + Math.sin(tick * 5) * 4} 195 310 218`}
                fill="#f97316"
              />
              <path
                d={`M 310 182 Q ${295 + Math.sin(tick * 4) * 10} 130 310 68 Q ${325 + Math.cos(tick * 4) * 10} 130 310 182`}
                fill="#fb923c"
                opacity="0.22"
              />
              <text x="310" y="274" fontSize="19" fontWeight="800" fill="#c2410c" textAnchor="middle">
                Density Plume
              </text>

              <line x1="532" y1="78" x2="430" y2="295" stroke="#f59e0b" strokeWidth="1.8" />
              <line x1="532" y1="202" x2="430" y2="295" stroke="#f59e0b" strokeWidth="1.8" />

              <rect x="424" y={295 + (50 - knifeEdgePct) * 0.25} width="12" height="26" fill="#0f172a" />
              <text x="360" y="344" fontSize="19" fontWeight="800" fill="#0f172a">
                Cutoff ({knifeEdgePct}%)
              </text>

              <rect x="32" y="276" width="228" height="72" rx="8" fill={knifeEdgePct > 65 ? '#1e293b' : '#94a3b8'} stroke="#0f172a" strokeWidth="2" />
              <path
                d={`M 146 344 Q ${133 + Math.sin(tick * 4) * 8} 312 146 282 Q ${159 + Math.cos(tick * 4) * 8} 312 146 344`}
                fill="#f8fafc"
                opacity={0.3 + (knifeEdgePct / 100) * 0.65}
              />
              <text x="146" y="302" fontSize="19" fontWeight="800" fill="#0f172a" textAnchor="middle">
                Camera Preview
              </text>
            </g>
          )}

          {visMode === 'bos' && (
            <g>
              <rect width="640" height="360" rx="10" fill="#ffffff" />
              <text x="320" y="32" fontSize="19" fontWeight="800" fill="#0f172a" textAnchor="middle">
                BOS: Camera Tracks Shifted Dots
              </text>

              <rect x="350" y="50" width="260" height="250" rx="8" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" />
              {Array.from({ length: 64 }).map((_, idx) => {
                const gx = 370 + (idx % 8) * 32;
                const gy = 70 + Math.floor(idx / 8) * 30;
                const dxCenter = gx - 480;
                const dyCenter = gy - 175;
                const dist = Math.sqrt(dxCenter * dxCenter + dyCenter * dyCenter);
                const shift = bosDistorted && dist < 85 ? (1 - dist / 85) * 9 * Math.sin(tick * 3 + idx) : 0;
                return (
                  <g key={idx}>
                    <circle cx={gx} cy={gy} r="3.5" fill="#cbd5e1" />
                    <circle cx={gx + shift} cy={gy - Math.abs(shift) * 0.5} r="4" fill={Math.abs(shift) > 1.5 ? '#dc2626' : '#0f172a'} />
                  </g>
                );
              })}

              <rect x="44" y="148" width="76" height="54" rx="8" fill="#1e293b" />
              <circle cx="122" cy="175" r="14" fill="#38bdf8" stroke="#0f172a" strokeWidth="3" />
              <text x="82" y="232" fontSize="19" fontWeight="800" fill="#0f172a" textAnchor="middle">
                Camera
              </text>

              <polygon points="136,175 350,70 350,280" fill="#38bdf8" opacity="0.1" />
              <ellipse cx="255" cy="175" rx="34" ry="62" fill="#f97316" opacity="0.2" stroke="#ea580c" strokeDasharray="5,3" />
              <text x="255" y="266" fontSize="19" fontWeight="800" fill="#c2410c" textAnchor="middle">
                Shock / Jet
              </text>
              <text x="320" y="342" fontSize="19" fontWeight="700" fill="#334155" textAnchor="middle">
                Red = Refracted Dots · Gray = Reference
              </text>
            </g>
          )}
        </svg>

        <div className="mt-1 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between text-[18px]">
          <span className="font-semibold text-slate-700 dark:text-slate-300">
            {visMode === 'piv'
              ? 'Quantitative Velocity Map (requires seeding fog)'
              : visMode === 'schlieren'
              ? 'Qualitative Shock / Density Contrast (zero seeding)'
              : 'Mirror-Free Digital Density Field (1 camera + dots)'}
          </span>
        </div>
      </div>

      {/* Right Control Panel */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5">
        <div className="space-y-3">
          <div>
            <div className="text-[18px] font-bold text-slate-600 dark:text-slate-300 mb-1.5">
              Optical Technique
            </div>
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
                  className={`px-2 py-1.5 rounded-lg text-[18px] font-semibold transition-colors cursor-pointer ${
                    visMode === id
                      ? 'bg-white dark:bg-slate-900 text-emerald-600 dark:text-emerald-400 shadow-xs'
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
              <span className="text-slate-700 dark:text-slate-300">Flow Speed</span>
              <span className="font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
                {flowSpeed.toFixed(1)}×
              </span>
            </div>
            <input
              type="range"
              min={0.5}
              max={3.5}
              step={0.2}
              value={flowSpeed}
              onChange={(e) => setFlowSpeed(Number(e.target.value))}
              className="w-full accent-emerald-600 cursor-pointer"
            />
          </div>

          {visMode === 'piv' && (
            <label className="flex items-center gap-2 text-[18px] font-semibold text-slate-700 dark:text-slate-200 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showVectors}
                onChange={(e) => setShowVectors(e.target.checked)}
                className="accent-emerald-600 w-5 h-5"
              />
              <span>Show Velocity Vectors (Δs / Δt)</span>
            </label>
          )}

          {visMode === 'schlieren' && (
            <div>
              <div className="flex justify-between text-[18px] font-semibold mb-1">
                <span className="text-slate-700 dark:text-slate-300">Knife Cutoff</span>
                <span className="font-mono tabular-nums text-amber-600 dark:text-amber-400">
                  {knifeEdgePct}%
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={90}
                step={5}
                value={knifeEdgePct}
                onChange={(e) => setKnifeEdgePct(Number(e.target.value))}
                className="w-full accent-amber-600 cursor-pointer"
              />
            </div>
          )}

          {visMode === 'bos' && (
            <button
              type="button"
              onClick={() => setBosDistorted((d) => !d)}
              className={`w-full py-2 px-3 rounded-lg text-[18px] font-semibold border cursor-pointer transition-colors ${
                bosDistorted
                  ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-400 text-rose-700 dark:text-rose-300'
                  : 'bg-slate-50 dark:bg-slate-950 border-slate-300 text-slate-700 dark:text-slate-300'
              }`}
            >
              {bosDistorted ? 'Flow ON (Dots Shifted)' : 'Flow OFF (Calm Reference)'}
            </button>
          )}
        </div>

        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[18px] space-y-1">
          <div className="font-bold text-slate-900 dark:text-white">How It Works:</div>
          <p className="text-slate-600 dark:text-slate-300 leading-snug">
            {visMode === 'piv'
              ? 'Twin laser flashes track fog droplets across Δt to map velocity V = Δs / Δt.'
              : visMode === 'schlieren'
              ? 'Warm or compressed air bends light; a knife-edge turns bends into bright/dark contrast.'
              : 'One camera tracks how airflow shifts background dots compared to a calm reference photo.'}
          </p>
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
    default:
      return null;
  }
};
