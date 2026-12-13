import React, { useState, useMemo, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  StepForward,
  Hand,
  Sparkles,
  Layers,
  Move
} from 'lucide-react';
import { MathRenderer } from '../MathRenderer';
import { useAnimationTick } from './useAnimationTick';

type AxisId = 'Fx' | 'Fy' | 'Fz' | 'Mx' | 'My' | 'Mz';

interface AxisMeta {
  id: AxisId;
  label: string;
  actionLabel: string;
  unit: string;
  maxVal: number;
  voltagePerUnit: number; // nominal mV per N or N·m
  caption: string;
}

const AXES: AxisMeta[] = [
  {
    id: 'Fx',
    label: 'Fx (Side Push)',
    actionLabel: 'Push / Pull Sideways (X)',
    unit: 'N',
    maxVal: 50,
    voltagePerUnit: 0.2, // 50 N -> 10 mV
    caption: 'Sideways X force bends the Left/Right spokes axially while slightly coupling into My pitch and Fy.'
  },
  {
    id: 'Fy',
    label: 'Fy (Front/Back)',
    actionLabel: 'Pull / Shift Along Y',
    unit: 'N',
    maxVal: 50,
    voltagePerUnit: 0.2,
    caption: 'Y-axis force loads the Top/Bottom spokes and creates slight Mx roll crosstalk in raw bridge voltages.'
  },
  {
    id: 'Fz',
    label: 'Fz (Press / Lift)',
    actionLabel: 'Press Down (−) / Lift Up (+)',
    unit: 'N',
    maxVal: 50,
    voltagePerUnit: 0.2,
    caption: 'Vertical Z force bends all four Maltese-cross spokes together—lifting (+Fz) or pressing (−Fz).'
  },
  {
    id: 'Mx',
    label: 'Mx (Roll)',
    actionLabel: 'Roll Wrist About X',
    unit: 'N·m',
    maxVal: 10,
    voltagePerUnit: 1.0, // 10 N·m -> 10 mV
    caption: 'Roll torque Mx twists the wrist about X, putting Top and Bottom spokes in opposite vertical bending.'
  },
  {
    id: 'My',
    label: 'My (Pitch)',
    actionLabel: 'Pitch Wrist About Y',
    unit: 'N·m',
    maxVal: 10,
    voltagePerUnit: 1.0,
    caption: 'Pitch torque My nods the gripper about Y, putting Left and Right spokes in opposite bending.'
  },
  {
    id: 'Mz',
    label: 'Mz (Yaw Twist)',
    actionLabel: 'Twist Yaw About Z',
    unit: 'N·m',
    maxVal: 10,
    voltagePerUnit: 1.0,
    caption: 'Yaw twist Mz shears all four spokes tangentially around the puck hub—stretching one side face and squeezing the other.'
  }
];

interface DemoStep {
  name: string;
  caption: string;
  loads: [number, number, number, number, number, number]; // [Fx, Fy, Fz, Mx, My, Mz]
  primaryAxis: AxisId;
}

const AUTO_DEMO_STEPS: DemoStep[] = [
  {
    name: '1. Grip',
    caption: 'Auto Demo (1/5 · Grip): Fingers close and establish steady Y/Z contact preload on the block.',
    loads: [0, 18, -12, 0, 0, 0],
    primaryAxis: 'Fy'
  },
  {
    name: '2. Lift',
    caption: 'Auto Demo (2/5 · Lift): Wrist lifts upward (+Fz = +40 N) to weigh the gripped workpiece.',
    loads: [0, 0, 40, 0, 0, 0],
    primaryAxis: 'Fz'
  },
  {
    name: '3. Push',
    caption: 'Auto Demo (3/5 · Push): Hand pushes sideways (+Fx = +38 N); notice crosstalk into My when decoupling is OFF.',
    loads: [38, 0, 0, 0, 0, 0],
    primaryAxis: 'Fx'
  },
  {
    name: '4. Press',
    caption: 'Auto Demo (4/5 · Press): Hand presses downward (−Fz = −42 N) like force-controlled grinding.',
    loads: [0, 0, -42, 0, 0, 0],
    primaryAxis: 'Fz'
  },
  {
    name: '5. Twist',
    caption: 'Auto Demo (5/5 · Twist): Wrist applies yaw torque (+Mz = +8.5 N·m) to tighten or turn the block.',
    loads: [0, 0, 0, 0, 0, 8.5],
    primaryAxis: 'Mz'
  }
];

// Realistic 6x6 mechanical coupling matrix [S] mapping true [Fx,Fy,Fz,Mx,My,Mz] -> raw [V1..V6] in mV
// Diagonal terms = nominal sensitivity; off-diagonal terms = realistic 10%-22% mechanical spoke crosstalk.
const SENSITIVITY_S: number[][] = [
  [0.20, 0.036, -0.024, 0.02, 0.22, -0.08],
  [0.034, 0.20, 0.022, -0.21, 0.02, 0.07],
  [-0.022, 0.025, 0.20, 0.06, -0.05, 0.04],
  [0.012, -0.038, 0.015, 1.00, 0.09, -0.06],
  [0.042, 0.010, -0.018, 0.08, 1.00, 0.05],
  [-0.016, 0.014, 0.012, -0.05, 0.06, 1.00]
];

function invertMatrix6x6(mat: number[][]): number[][] {
  const n = 6;
  const aug = mat.map((row, i) => [
    ...row,
    ...Array.from({ length: n }, (_, j) => (i === j ? 1 : 0))
  ]);

  for (let col = 0; col < n; col++) {
    let pivotRow = col;
    for (let r = col + 1; r < n; r++) {
      if (Math.abs(aug[r][col]) > Math.abs(aug[pivotRow][col])) {
        pivotRow = r;
      }
    }
    const tmp = aug[col];
    aug[col] = aug[pivotRow];
    aug[pivotRow] = tmp;

    const pivot = aug[col][col] || 1e-9;
    for (let j = 0; j < 2 * n; j++) {
      aug[col][j] /= pivot;
    }
    for (let r = 0; r < n; r++) {
      if (r === col) continue;
      const factor = aug[r][col];
      for (let j = 0; j < 2 * n; j++) {
        aug[r][j] -= factor * aug[col][j];
      }
    }
  }
  return aug.map((row) => row.slice(n));
}

function matVec6(mat: number[][], vec: number[]): number[] {
  return mat.map((row) => row.reduce((sum, val, idx) => sum + val * vec[idx], 0));
}

export const MultiAxisHandSim: React.FC = () => {
  const [selectedAxis, setSelectedAxis] = useState<AxisId>('Fx');
  const [sliderFrac, setSliderFrac] = useState<number>(0.75); // -1 to +1
  const [crosstalkOn, setCrosstalkOn] = useState<boolean>(true);
  const [autoDemo, setAutoDemo] = useState<boolean>(false);
  const [playing, setPlaying] = useState<boolean>(true);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const tick = useAnimationTick(playing);

  const decouplingC = useMemo(() => invertMatrix6x6(SENSITIVITY_S), []);

  // Determine current true 6-DOF load vector [Fx, Fy, Fz, Mx, My, Mz]
  const activeState = useMemo(() => {
    if (autoDemo) {
      const safeTick = Number.isFinite(tick) && tick >= 0 ? tick : 0;
      const stepIdx = Math.floor(safeTick / 2.2) % AUTO_DEMO_STEPS.length;
      const step = AUTO_DEMO_STEPS[stepIdx] ?? AUTO_DEMO_STEPS[0];
      const pulse = 0.78 + 0.22 * Math.sin(safeTick * 2.8);
      const loads = step.loads.map((v) => v * pulse);
      return {
        loads,
        activeAxis: step.primaryAxis,
        demoStepIdx: stepIdx,
        caption: step.caption
      };
    }

    const meta = AXES.find((a) => a.id === selectedAxis) || AXES[0];
    const osc = playing && !isDragging ? 0.85 + 0.15 * Math.sin(tick * 2.4) : 1.0;
    const appliedVal = sliderFrac * meta.maxVal * osc;
    const loads = AXES.map((a) => (a.id === selectedAxis ? appliedVal : 0));

    return {
      loads,
      activeAxis: selectedAxis,
      demoStepIdx: -1,
      caption: `${meta.label}: ${appliedVal >= 0 ? '+' : ''}${appliedVal.toFixed(1)} ${meta.unit} — ${meta.caption}`
    };
  }, [autoDemo, tick, selectedAxis, sliderFrac, playing, isDragging]);

  // Compute coupled bridge voltages [V] = [S][F_true] and displayed bars
  const signals = useMemo(() => {
    const rawVoltages = matVec6(SENSITIVITY_S, activeState.loads); // mV
    const naiveForces = rawVoltages.map((v, i) => v / SENSITIVITY_S[i][i]);
    const decoupledForces = matVec6(decouplingC, rawVoltages);
    const displayedForces = crosstalkOn ? naiveForces : decoupledForces;

    return {
      rawVoltages,
      displayedForces
    };
  }, [activeState.loads, decouplingC, crosstalkOn]);

  const handleStep = () => {
    setPlaying(false);
    if (autoDemo) {
      setAutoDemo(false);
    }
    const curIdx = AXES.findIndex((a) => a.id === selectedAxis);
    const nextAxis = AXES[(curIdx + 1) % AXES.length];
    setSelectedAxis(nextAxis.id);
    if (Math.abs(sliderFrac) < 0.2) setSliderFrac(0.75);
  };

  const handleReset = () => {
    setSelectedAxis('Fx');
    setSliderFrac(0.75);
    setCrosstalkOn(true);
    setAutoDemo(false);
    setPlaying(true);
  };

  // Interactive draggable arrow handler on SVG
  const updateFromPointer = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const svgX = ((clientX - rect.left) / rect.width) * 680;
    const svgY = ((clientY - rect.top) / rect.height) * 410;

    // Anchor center around gripper/block at (235, 255)
    const dx = svgX - 235;
    const dy = svgY - 255;

    let frac = sliderFrac;
    if (selectedAxis === 'Fx' || selectedAxis === 'My') {
      frac = dx / 110;
    } else if (selectedAxis === 'Fz') {
      frac = -dy / 90;
    } else if (selectedAxis === 'Fy') {
      frac = (dx * 0.7 - dy * 0.7) / 95;
    } else {
      // Mx / Mz rotational drag via horizontal/vertical offset
      frac = dx / 100;
    }
    setSliderFrac(Math.max(-1, Math.min(1, Number(frac.toFixed(2)))));
  };

  // Visual animation offsets for robot hand & block
  const [fx, fy, fz, mx, my, mz] = activeState.loads;
  const shiftX = (fx / 50) * 26 + (fy / 50) * 12;
  const shiftY = -(fz / 50) * 24 - (fy / 50) * 10;
  const rotDeg = (mx / 10) * 14 + (my / 10) * 10 + (mz / 10) * 16;

  // Spoke flexure strain state (-1..+1) for Top(N), Bottom(S), Left(W), Right(E)
  const spokeStates = useMemo(() => {
    const nx = fx / 50;
    const ny = fy / 50;
    const nz = fz / 50;
    const rx = mx / 10;
    const ry = my / 10;
    const rz = mz / 10;

    return {
      left: nx + nz * 0.7 - ry * 0.85,
      right: -nx + nz * 0.7 + ry * 0.85,
      top: -ny + nz * 0.7 + rx * 0.85,
      bottom: ny + nz * 0.7 - rx * 0.85,
      shearYaw: rz
    };
  }, [fx, fy, fz, mx, my, mz]);

  const spokeColor = (val: number) => {
    if (val > 0.14) return '#ef4444'; // Tension (+ε)
    if (val < -0.14) return '#2563eb'; // Compression (-ε)
    return '#94a3b8'; // Neutral
  };

  const currentMeta = AXES.find((a) => a.id === activeState.activeAxis) || AXES[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch w-full">
      {/* LEFT PANEL: Robot Hand + 6-DOF Sensor Puck + Spoke Inset */}
      <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3">
        {/* Header Bar */}
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800 flex-wrap">
          <div className="flex items-center gap-2 text-[18px] font-bold text-slate-800 dark:text-slate-100">
            <Hand className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
            <span>6-DOF Robot Wrist Sensor &amp; Decoupling</span>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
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
              onClick={handleStep}
              className="px-2.5 py-1 rounded-md text-[18px] font-semibold bg-indigo-600 hover:bg-indigo-500 text-white flex items-center gap-1 cursor-pointer"
            >
              <StepForward className="w-4 h-4" />
              <span>Step</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setAutoDemo((d) => !d);
                setPlaying(true);
              }}
              className={`px-2.5 py-1 rounded-md text-[18px] font-semibold border flex items-center gap-1 cursor-pointer transition-colors ${
                autoDemo
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : 'bg-white dark:bg-slate-900 border-emerald-500 text-emerald-700 dark:text-emerald-300'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>{autoDemo ? 'Auto Demo: ON' : 'Auto Demo'}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-2.5 py-1 rounded-md text-[18px] font-semibold bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Interactive SVG Scene */}
        <svg
          ref={svgRef}
          viewBox="0 0 680 410"
          className="w-full h-auto max-h-[385px] my-1.5 select-none touch-none"
          onPointerMove={(e) => {
            if (isDragging) updateFromPointer(e.clientX, e.clientY);
          }}
          onPointerUp={() => setIsDragging(false)}
          onPointerLeave={() => setIsDragging(false)}
        >
          <defs>
            <marker id="maArrowRed" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M 0 1 L 7 4 L 0 7 Z" fill="#dc2626" />
            </marker>
            <marker id="maArrowGreen" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M 0 1 L 7 4 L 0 7 Z" fill="#16a34a" />
            </marker>
            <marker id="maArrowBlue" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
              <path d="M 0 1 L 7 4 L 0 7 Z" fill="#2563eb" />
            </marker>
            <marker id="maArrowForce" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
              <path d="M 0 1 L 9 5 L 0 9 Z" fill="#f59e0b" />
            </marker>
          </defs>

          <rect width="680" height="410" rx="10" fill="#ffffff" />

          {/* Main Left Stage Background */}
          <rect x="12" y="12" width="424" height="386" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="26" y="36" fontSize="16" fontWeight="800" fill="#0f172a">
            Robot Arm, 6-DOF Wrist Puck &amp; Gripped Block
          </text>
          <text x="26" y="54" fontSize="13" fontWeight="600" fill="#64748b">
            Drag the amber load arrow or pick an axis to test forces &amp; twists
          </text>

          {/* Workbench Surface */}
          <rect x="30" y="328" width="388" height="16" rx="4" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.5" />

          {/* Upper Robot Arm (Fixed Shoulder -> Elbow) */}
          <line x1="75" y1="78" x2="235" y2="122" stroke="#334155" strokeWidth="26" strokeLinecap="round" />
          <line x1="75" y1="78" x2="235" y2="122" stroke="#64748b" strokeWidth="16" strokeLinecap="round" />
          <circle cx="75" cy="78" r="16" fill="#1e293b" stroke="#94a3b8" strokeWidth="3" />
          <circle cx="235" cy="122" r="14" fill="#1e293b" stroke="#94a3b8" strokeWidth="2.5" />

          {/* Moving Wrist + 6-Axis Sensor Puck + Gripper + Block */}
          <g transform={`translate(${shiftX.toFixed(1)}, ${shiftY.toFixed(1)}) rotate(${rotDeg.toFixed(1)}, 235, 165)`}>
            {/* Forearm Stub */}
            <rect x="218" y="122" width="34" height="24" rx="4" fill="#475569" stroke="#1e293b" strokeWidth="2" />

            {/* 6-Axis Force/Torque Sensor Puck */}
            <rect x="197" y="146" width="76" height="34" rx="8" fill="#f59e0b" stroke="#92400e" strokeWidth="2.5" />
            <rect x="205" y="152" width="60" height="22" rx="4" fill="#fef3c7" stroke="#b45309" strokeWidth="1" />
            <text x="235" y="167" fontSize="12" fontWeight="800" fill="#78350f" textAnchor="middle">
              6-DOF PUCK
            </text>

            {/* Gripper Palm */}
            <rect x="180" y="182" width="110" height="18" rx="5" fill="#334155" stroke="#0f172a" strokeWidth="2" />

            {/* Left & Right Gripper Fingers */}
            <path d="M 186 200 L 186 286 L 204 286 L 204 200 Z" fill="#475569" stroke="#1e293b" strokeWidth="2" />
            <path d="M 266 200 L 266 286 L 284 286 L 284 200 Z" fill="#475569" stroke="#1e293b" strokeWidth="2" />

            {/* Gripped Workpiece Block */}
            <rect
              x="206"
              y="222"
              width="58"
              height="68"
              rx="6"
              fill="#38bdf8"
              stroke="#0369a1"
              strokeWidth="2.5"
            />
            <text x="235" y="253" fontSize="13" fontWeight="800" fill="#0f172a" textAnchor="middle">
              BLOCK
            </text>
            <text x="235" y="270" fontSize="12" fontWeight="700" fill="#0369a1" textAnchor="middle">
              {currentMeta.id}
            </text>
          </g>

          {/* Draggable / Live Load Vector Overlay */}
          {(() => {
            const bx = 235 + shiftX;
            const by = 256 + shiftY;
            const axisIdx = Math.max(0, AXES.findIndex((a) => a.id === activeState.activeAxis));
            const norm = Math.max(-1, Math.min(1, (activeState.loads[axisIdx] ?? 0) / currentMeta.maxVal));
            let ax = bx + norm * 90;
            let ay = by;
            if (activeState.activeAxis === 'Fz') {
              ax = bx;
              ay = by - norm * 75;
            } else if (activeState.activeAxis === 'Fy') {
              ax = bx + norm * 65;
              ay = by - norm * 52;
            }
            const isTwist = activeState.activeAxis.startsWith('M');
            return (
              <g
                onPointerDown={(e) => {
                  if (autoDemo) return;
                  setIsDragging(true);
                  (e.currentTarget as Element).setPointerCapture(e.pointerId);
                  updateFromPointer(e.clientX, e.clientY);
                }}
                className={autoDemo ? 'pointer-events-none' : 'cursor-grab active:cursor-grabbing'}
              >
                {isTwist ? (
                  <path
                    d={
                      norm >= 0
                        ? `M ${bx - 52} ${by - 15} A 56 32 0 0 1 ${bx + 52} ${by - 15}`
                        : `M ${bx + 52} ${by - 15} A 56 32 0 0 0 ${bx - 52} ${by - 15}`
                    }
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="5"
                    markerEnd="url(#maArrowForce)"
                  />
                ) : (
                  <line
                    x1={bx}
                    y1={by}
                    x2={ax}
                    y2={ay}
                    stroke="#f59e0b"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                    markerEnd="url(#maArrowForce)"
                  />
                )}
                <circle
                  cx={isTwist ? bx + norm * 52 : ax}
                  cy={isTwist ? by - 15 : ay}
                  r="11"
                  fill="#f59e0b"
                  fillOpacity="0.3"
                  stroke="#d97706"
                  strokeWidth="2"
                />
              </g>
            );
          })()}

          {/* Bottom-Left XYZ Coordinate Triad */}
          <g transform="translate(65, 305)">
            <circle cx="0" cy="0" r="4" fill="#0f172a" />
            <line x1="0" y1="0" x2="48" y2="0" stroke="#dc2626" strokeWidth="3" markerEnd="url(#maArrowRed)" />
            <text x="54" y="5" fontSize="14" fontWeight="800" fill="#dc2626">X</text>

            <line x1="0" y1="0" x2="32" y2="-28" stroke="#16a34a" strokeWidth="3" markerEnd="url(#maArrowGreen)" />
            <text x="36" y="-31" fontSize="14" fontWeight="800" fill="#16a34a">Y</text>

            <line x1="0" y1="0" x2="0" y2="-48" stroke="#2563eb" strokeWidth="3" markerEnd="url(#maArrowBlue)" />
            <text x="-5" y="-56" fontSize="14" fontWeight="800" fill="#2563eb">Z</text>
          </g>

          {/* Bottom-Left Status Banner inside Stage */}
          <rect x="24" y="352" width="400" height="36" rx="7" fill={crosstalkOn ? '#fef2f2' : '#ecfdf5'} stroke={crosstalkOn ? '#fca5a5' : '#6ee7b7'} strokeWidth="1.5" />
          <text x="224" y="375" fontSize="14" fontWeight="800" fill={crosstalkOn ? '#991b1b' : '#065f46'} textAnchor="middle">
            {crosstalkOn
              ? 'Crosstalk ON: Raw V₁–V₆ mix across axes!'
              : 'Decoupled [F] = [C][V]: Pure orthogonal axes!'}
          </text>

          {/* ================= TOP-RIGHT INSET: SPOKE FLEXURE WHEEL ================= */}
          <rect x="446" y="12" width="222" height="236" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="557" y="34" fontSize="15" fontWeight="800" fill="#0f172a" textAnchor="middle">
            Sensor Puck Spokes
          </text>
          <text x="557" y="51" fontSize="12" fontWeight="700" fill="#475569" textAnchor="middle">
            Maltese-Cross Strain Map
          </text>

          {/* Outer Housing Ring & Hub */}
          <circle cx="557" cy="134" r="68" fill="#e2e8f0" stroke="#475569" strokeWidth="3" />
          <circle cx="557" cy="134" r="52" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />

          {/* 4 Spokes (Top, Bottom, Left, Right) */}
          {/* Top Spoke */}
          <rect
            x="546"
            y="72"
            width="22"
            height="42"
            rx="3"
            fill={spokeColor(spokeStates.top)}
            stroke="#1e293b"
            strokeWidth="1.5"
          />
          {/* Bottom Spoke */}
          <rect
            x="546"
            y="154"
            width="22"
            height="42"
            rx="3"
            fill={spokeColor(spokeStates.bottom)}
            stroke="#1e293b"
            strokeWidth="1.5"
          />
          {/* Left Spoke */}
          <rect
            x="495"
            y="123"
            width="42"
            height="22"
            rx="3"
            fill={spokeColor(spokeStates.left)}
            stroke="#1e293b"
            strokeWidth="1.5"
          />
          {/* Right Spoke */}
          <rect
            x="577"
            y="123"
            width="42"
            height="22"
            rx="3"
            fill={spokeColor(spokeStates.right)}
            stroke="#1e293b"
            strokeWidth="1.5"
          />

          {/* Yaw Shear Side-Face Indicators when Mz is active */}
          {Math.abs(spokeStates.shearYaw) > 0.14 && (
            <g>
              <rect x="543" y="82" width="4" height="22" fill={spokeStates.shearYaw > 0 ? '#ef4444' : '#2563eb'} />
              <rect x="567" y="82" width="4" height="22" fill={spokeStates.shearYaw > 0 ? '#2563eb' : '#ef4444'} />
              <rect x="543" y="164" width="4" height="22" fill={spokeStates.shearYaw > 0 ? '#2563eb' : '#ef4444'} />
              <rect x="567" y="164" width="4" height="22" fill={spokeStates.shearYaw > 0 ? '#ef4444' : '#2563eb'} />
            </g>
          )}

          {/* Center Hub */}
          <circle cx="557" cy="134" r="22" fill="#f59e0b" stroke="#78350f" strokeWidth="2.5" />
          <text x="557" y="138" fontSize="11" fontWeight="800" fill="#ffffff" textAnchor="middle">
            HUB
          </text>

          {/* Legend */}
          <rect x="460" y="216" width="12" height="12" rx="2" fill="#ef4444" />
          <text x="476" y="227" fontSize="12" fontWeight="700" fill="#b91c1c">Stretch (+ε)</text>
          <rect x="558" y="216" width="12" height="12" rx="2" fill="#2563eb" />
          <text x="574" y="227" fontSize="12" fontWeight="700" fill="#1d4ed8">Comp. (−ε)</text>

          {/* ================= BOTTOM-RIGHT INSET: REAL-WORLD APPS ================= */}
          <rect x="446" y="258" width="222" height="140" rx="10" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
          <text x="458" y="280" fontSize="14" fontWeight="800" fill="#0f172a">
            Where 6-DOF Wrists Shine:
          </text>
          <text x="458" y="302" fontSize="13" fontWeight="700" fill="#0369a1">
            • Robot Assembly:
          </text>
          <text x="466" y="318" fontSize="12" fill="#334155">
            Peg-in-hole avoids jamming
          </text>
          <text x="458" y="340" fontSize="13" fontWeight="700" fill="#059669">
            • Robotic Surgery:
          </text>
          <text x="466" y="356" fontSize="12" fill="#334155">
            Gentle tissue force feedback
          </text>
          <text x="458" y="378" fontSize="13" fontWeight="700" fill="#b45309">
            • Force Grinding:
          </text>
          <text x="466" y="393" fontSize="12" fill="#334155">
            Holds steady normal Fz
          </text>
        </svg>

        {/* Active Caption Box */}
        <div className="mt-1 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-indigo-200 dark:border-indigo-800 text-[18px] text-slate-800 dark:text-slate-100 leading-snug">
          {activeState.caption}
        </div>
      </div>

      {/* RIGHT PANEL: Axis Controls, Crosstalk Toggle, 6 Output Bars & V1-V6 Raw Bridges */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3.5">
        <div className="space-y-2.5">
          {/* Axis Picker Buttons */}
          <div>
            <div className="flex items-center justify-between text-[18px] font-bold text-slate-700 dark:text-slate-200 mb-1.5">
              <span className="flex items-center gap-1.5">
                <Move className="w-4 h-4 text-indigo-500" />
                Pick Force / Moment Axis
              </span>
              <span className="font-mono text-indigo-600 dark:text-indigo-400">
                {activeState.activeAxis}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {AXES.map((ax) => (
                <button
                  key={ax.id}
                  type="button"
                  onClick={() => {
                    setAutoDemo(false);
                    setSelectedAxis(ax.id);
                  }}
                  className={`py-1.5 px-2 rounded-lg text-[18px] font-bold border transition-colors cursor-pointer ${
                    activeState.activeAxis === ax.id
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                      : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-400'
                  }`}
                >
                  {ax.id}
                </button>
              ))}
            </div>
          </div>

          {/* Load Magnitude Slider */}
          <div>
            <div className="flex justify-between items-center text-[18px] font-bold mb-1">
              <span className="text-slate-700 dark:text-slate-200">
                Applied {selectedAxis} Load
              </span>
              <span className="font-mono tabular-nums text-amber-600 dark:text-amber-400">
                {(sliderFrac * (AXES.find((a) => a.id === selectedAxis)?.maxVal || 50)).toFixed(1)}{' '}
                {AXES.find((a) => a.id === selectedAxis)?.unit}
              </span>
            </div>
            <input
              type="range"
              min={-1}
              max={1}
              step={0.05}
              value={sliderFrac}
              disabled={autoDemo}
              onChange={(e) => setSliderFrac(Number(e.target.value))}
              className="w-full accent-amber-600 cursor-pointer disabled:opacity-50"
            />
          </div>

          {/* Crosstalk ON/OFF Toggle */}
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-[18px] font-bold text-slate-800 dark:text-slate-100">
              <Layers className="w-5 h-5 text-rose-500 shrink-0" />
              <span>Mechanical Crosstalk</span>
            </div>
            <button
              type="button"
              onClick={() => setCrosstalkOn((c) => !c)}
              className={`px-3 py-1 rounded-lg text-[18px] font-extrabold cursor-pointer transition-colors ${
                crosstalkOn
                  ? 'bg-rose-600 text-white'
                  : 'bg-emerald-600 text-white'
              }`}
            >
              {crosstalkOn ? 'ON (Raw)' : 'OFF ([C][V])'}
            </button>
          </div>

          {/* 6 Live Output Bars + 6-Bridge Raw Voltages V1-V6 */}
          <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1.5">
            <div className="grid grid-cols-12 text-[18px] font-bold text-slate-600 dark:text-slate-300 border-b border-slate-200 dark:border-slate-800 pb-1">
              <span className="col-span-2">Axis</span>
              <span className="col-span-4 text-center">Channel Bar</span>
              <span className="col-span-3 text-right">Output</span>
              <span className="col-span-3 text-right">Raw Vᵢ</span>
            </div>

            {AXES.map((ax, idx) => {
              const val = signals.displayedForces[idx];
              const rawMv = signals.rawVoltages[idx];
              const pct = Math.min(100, (Math.abs(val) / ax.maxVal) * 100);
              const isPos = val >= 0;
              const isPrimary = activeState.activeAxis === ax.id;
              const hasCrossLeak = !isPrimary && Math.abs(val) > 0.2;

              return (
                <div
                  key={ax.id}
                  className={`grid grid-cols-12 items-center gap-1 py-0.5 rounded px-1 ${
                    isPrimary ? 'bg-indigo-50 dark:bg-indigo-950/50' : ''
                  }`}
                >
                  <span
                    className={`col-span-2 text-[18px] font-extrabold ${
                      isPrimary
                        ? 'text-indigo-700 dark:text-indigo-300'
                        : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {ax.id}
                  </span>

                  {/* Bipolar Bar (center = 0) */}
                  <div className="col-span-4 h-4 bg-slate-200 dark:bg-slate-800 rounded relative overflow-hidden">
                    <div className="absolute left-1/2 top-0 bottom-0 w-px bg-slate-400 dark:bg-slate-600 z-10" />
                    <div
                      className={`absolute top-0.5 bottom-0.5 rounded-sm transition-all ${
                        hasCrossLeak
                          ? 'bg-rose-500'
                          : isPos
                          ? 'bg-emerald-500'
                          : 'bg-amber-500'
                      }`}
                      style={{
                        left: isPos ? '50%' : `${50 - pct / 2}%`,
                        width: `${pct / 2}%`
                      }}
                    />
                  </div>

                  <span
                    className={`col-span-3 text-right font-mono tabular-nums text-[18px] font-bold ${
                      hasCrossLeak
                        ? 'text-rose-600 dark:text-rose-400'
                        : 'text-slate-800 dark:text-slate-100'
                    }`}
                  >
                    {val >= 0 ? '+' : ''}
                    {val.toFixed(1)}
                  </span>

                  <span className="col-span-3 text-right font-mono tabular-nums text-[18px] text-sky-700 dark:text-sky-400">
                    V{idx + 1}:{rawMv >= 0 ? '+' : ''}
                    {rawMv.toFixed(1)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Decoupling Equation Footer */}
        <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
          <div className="overflow-x-auto">
            <MathRenderer
              math={
                crosstalkOn
                  ? String.raw`[V] = [S][F]_{\text{true}} \;\;(\text{Uncalibrated raw bridges show crosstalk})`
                  : String.raw`[F] = [C][V] = [S]^{-1}[V] \;\;(\text{Pure decoupled axes!})`
              }
              display={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
