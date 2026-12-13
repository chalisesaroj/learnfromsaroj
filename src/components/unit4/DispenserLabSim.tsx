import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  StepForward,
  AlertOctagon,
  Droplets,
  Code2,
  GitBranch,
  Scale,
  X,
  AlertTriangle
} from 'lucide-react';
import { useAnimationTick } from './useAnimationTick';

type DispenserState =
  | 'IDLE'
  | 'CALIBRATE'
  | 'TARE'
  | 'ARM'
  | 'DISPENSE'
  | 'MONITOR'
  | 'STOP'
  | 'DONE';

type LiquidKey = 'water' | 'milk' | 'oil';
type FaultKey = 'none' | 'valve_stuck' | 'empty_tank' | 'wrong_cal' | 'cell_drift';
type ComponentKey =
  | 'tank'
  | 'pump'
  | 'valve'
  | 'diodes'
  | 'loadcell'
  | 'arduino'
  | 'relay'
  | 'supply';

const LIQUIDS: Record<
  LiquidKey,
  { name: string; density: number; color: string; stroke: string }
> = {
  water: { name: 'Water', density: 1.0, color: '#38bdf8', stroke: '#0284c7' },
  milk: { name: 'Milk', density: 1.03, color: '#f1f5f9', stroke: '#94a3b8' },
  oil: { name: 'Oil', density: 0.92, color: '#facc15', stroke: '#ca8a04' }
};

const STATE_ORDER: DispenserState[] = [
  'IDLE',
  'CALIBRATE',
  'TARE',
  'ARM',
  'DISPENSE',
  'MONITOR',
  'STOP',
  'DONE'
];

const COMPONENT_INFO: Record<
  ComponentKey,
  { title: string; role: string; ifRemoved: string }
> = {
  tank: {
    title: 'Liquid Supply Tank',
    role: 'Stores bulk liquid at atmospheric head ahead of the pump inlet.',
    ifRemoved: 'Pump sucks air immediately; zero fluid enters the pipe or cup.'
  },
  pump: {
    title: '12 V DC Diaphragm / Centrifugal Pump',
    role: 'Pressurizes liquid from the tank and pushes steady flow toward the nozzle.',
    ifRemoved: 'No pressure head exists to move liquid (unless gravity-fed slowly).'
  },
  valve: {
    title: '12 V Solenoid Valve (Normally Closed)',
    role: 'Seals the pipe shut when unpowered and snaps open only when relay-energized.',
    ifRemoved: 'Liquid siphons or drips continuously after the pump stops, ruining accuracy.'
  },
  diodes: {
    title: 'Flyback Diodes (1N4007)',
    role: 'Safely circulates inductive kickback current when the pump or solenoid switches off.',
    ifRemoved: 'High-voltage inductive spikes arc across relay contacts and crash or fry the Arduino.'
  },
  loadcell: {
    title: 'Load Cell (5 kg) + HX711 24-bit Amp',
    role: 'Weighs the cup continuously in grams and sends 24-bit digital counts (DT/SCK) to Arduino.',
    ifRemoved: 'Closed-loop feedback vanishes—Arduino dispenses blind by guesswork timer only.'
  },
  arduino: {
    title: 'Arduino Uno Controller',
    role: 'Runs calibration, tare, target comparison, in-flight offset cutoff, and relay switching.',
    ifRemoved: 'No brain to read HX711 weights or decide when to stop the pump and valve.'
  },
  relay: {
    title: '2-Channel Opto-Isolated Relay Module',
    role: 'Lets 5 V Arduino logic pins (D7/D8) safely switch heavy 12 V pump and valve currents.',
    ifRemoved: 'Arduino I/O pins (max 40 mA) burn out instantly if wired directly to 12 V coils.'
  },
  supply: {
    title: '12 V DC Power Supply',
    role: 'Delivers high-current 12 V power for the pump motor and solenoid coil.',
    ifRemoved: 'Arduino USB 5 V cannot power 12 V actuators—pump and valve never turn on.'
  }
};

const FAULT_INFO: Record<
  FaultKey,
  { label: string; explanation: string }
> = {
  none: {
    label: 'Normal',
    explanation: ''
  },
  valve_stuck: {
    label: 'Valve Stuck Closed',
    explanation:
      'Fault Active — Valve Stuck Closed: Relay clicks and pump spins, but zero liquid exits the nozzle. HX711 counts stay flat at 0 g, so the feedback loop immediately flags a zero-flow blockage!'
  },
  empty_tank: {
    label: 'Empty Tank (Dry Run)',
    explanation:
      'Fault Active — Empty Tank: Pump runs dry and valve opens, yet cup weight never rises. Comparing live HX711 readings against expected flow reveals the empty tank before the pump burns out.'
  },
  wrong_cal: {
    label: 'Wrong Calibration (0.5×)',
    explanation:
      'Fault Active — Wrong Calibration Factor (half the true counts/g): Arduino thinks the cup already hit target weight when it is only ~50% full, stopping early with severe underfill!'
  },
  cell_drift: {
    label: 'Load Cell Drift (+18 g)',
    explanation:
      'Fault Active — Un-tared Load Cell Drift (+18 g offset): Arduino sees +18 g before pumping begins and stops 18 g early—proving why tare and full-bridge temperature cancellation matter.'
  }
};

interface CodeLine {
  line: number;
  text: string;
  states: DispenserState[];
}

const ARDUINO_CODE: CodeLine[] = [
  { line: 1, text: 'float calFactor = 420.0; // counts/g', states: ['IDLE'] },
  { line: 2, text: 'scale.set_scale(calFactor); // 100g cal', states: ['CALIBRATE'] },
  { line: 3, text: 'scale.tare();               // zero cup', states: ['TARE'] },
  { line: 4, text: 'float targetG = targetMl * density;', states: ['ARM'] },
  { line: 5, text: 'digitalWrite(RELAY_PUMP, LOW);  // ON', states: ['DISPENSE'] },
  { line: 6, text: 'digitalWrite(RELAY_VALVE, LOW); // OPEN', states: ['DISPENSE'] },
  { line: 7, text: 'float massG = scale.get_units(3);', states: ['MONITOR'] },
  { line: 8, text: 'if (massG >= targetG - inFlightOffset) {', states: ['MONITOR', 'STOP'] },
  { line: 9, text: '  digitalWrite(RELAY_PUMP, HIGH);  // OFF', states: ['STOP'] },
  { line: 10, text: '  digitalWrite(RELAY_VALVE, HIGH); // SHUT', states: ['STOP'] },
  { line: 11, text: '} // Wait in-flight drops -> DONE', states: ['DONE'] }
];

export const DispenserLabSim: React.FC = () => {
  const [targetMl, setTargetMl] = useState<number>(200);
  const [liquid, setLiquid] = useState<LiquidKey>('water');
  const [speedMult, setSpeedMult] = useState<number>(1.0);
  const [inFlightOffsetG, setInFlightOffsetG] = useState<number>(5.0);
  const [calFactor, setCalFactor] = useState<number>(420); // nominal counts/g
  const [state, setState] = useState<DispenserState>('IDLE');
  const [playing, setPlaying] = useState<boolean>(true);
  const [autoRun, setAutoRun] = useState<boolean>(false);

  // Physical tank & cup amounts (grams)
  const [cupActualG, setCupActualG] = useState<number>(0);
  const [inPipeFallingG, setInPipeFallingG] = useState<number>(0);
  const [tankLevelFrac, setTankLevelFrac] = useState<number>(0.88);
  const [calWeightOnPad, setCalWeightOnPad] = useState<boolean>(false);
  const [relayClickTimer, setRelayClickTimer] = useState<number>(0);
  const [stateElapsed, setStateElapsed] = useState<number>(0);

  const [fault, setFault] = useState<FaultKey>('none');
  const [showLoopView, setShowLoopView] = useState<boolean>(false);
  const [selectedComponent, setSelectedComponent] = useState<ComponentKey | null>(null);

  const tick = useAnimationTick(playing);

  const liq = LIQUIDS[liquid];
  const targetG = targetMl * liq.density;
  const physicalInFlightG = 5.5; // physical liquid suspended between solenoid & nozzle tip

  // Effective scale factor & drift under fault injection
  const effectiveCalFactor = fault === 'wrong_cal' ? calFactor * 0.5 : calFactor;
  const driftOffsetG = fault === 'cell_drift' ? 18.0 : 0.0;

  // Measured reading reported by Arduino (HX711)
  const rawHx711Counts = Math.round(
    (cupActualG + (calWeightOnPad ? 100 : 0) + driftOffsetG) * calFactor
  );
  const arduinoMeasuredG =
    rawHx711Counts / (effectiveCalFactor || 1) - (calWeightOnPad ? 100 : 0);
  const estimatedMl = Math.max(0, arduinoMeasuredG / liq.density);

  const relayEnergized = state === 'DISPENSE' || state === 'MONITOR';
  const pumpSpinning = relayEnergized;
  const valveOpen = relayEnergized && fault !== 'valve_stuck';
  const liquidFlowing = valveOpen && fault !== 'empty_tank';

  const simRef = useRef({
    autoRun,
    state,
    stateElapsed,
    liquidFlowing,
    speedMult,
    cupActualG,
    targetG,
    inFlightOffsetG,
    inPipeFallingG,
    calFactor,
    effectiveCalFactor,
    driftOffsetG
  });
  simRef.current = {
    autoRun,
    state,
    stateElapsed,
    liquidFlowing,
    speedMult,
    cupActualG,
    targetG,
    inFlightOffsetG,
    inPipeFallingG,
    calFactor,
    effectiveCalFactor,
    driftOffsetG
  };

  // Run physics & state-machine progression on animation tick
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      const s = simRef.current;
      const dt = 0.06;

      setRelayClickTimer((c) => Math.max(0, c - dt));
      setStateElapsed((t) => t + dt);

      if (!s.autoRun) return;

      if (s.state === 'CALIBRATE') {
        setCalWeightOnPad(true);
        if (s.stateElapsed + dt >= 1.3) {
          setCalWeightOnPad(false);
          setState('TARE');
          setStateElapsed(0);
        }
      } else if (s.state === 'TARE') {
        if (s.stateElapsed + dt >= 0.9) {
          setState('ARM');
          setStateElapsed(0);
        }
      } else if (s.state === 'ARM') {
        if (s.stateElapsed + dt >= 0.9) {
          setRelayClickTimer(0.6);
          setState('DISPENSE');
          setStateElapsed(0);
        }
      } else if (s.state === 'DISPENSE' || s.state === 'MONITOR') {
        if (s.state === 'DISPENSE' && s.stateElapsed > 0.7) {
          setState('MONITOR');
        }

        const flowRateGps = s.liquidFlowing ? 42 * s.speedMult : 0;
        const dG = flowRateGps * dt;
        const nextActual = s.cupActualG + dG;
        setCupActualG(nextActual);
        if (s.liquidFlowing) {
          setTankLevelFrac((lvl) => Math.max(0.12, lvl - dG / 1400));
        }

        const measuredWithNext =
          ((nextActual + s.driftOffsetG) * s.calFactor) / (s.effectiveCalFactor || 1);
        const cutoffThreshold = Math.max(5, s.targetG - s.inFlightOffsetG);

        if (measuredWithNext >= cutoffThreshold) {
          setRelayClickTimer(0.6);
          setInPipeFallingG(s.liquidFlowing ? physicalInFlightG : 0);
          setState('STOP');
          setStateElapsed(0);
        } else if (!s.liquidFlowing && s.stateElapsed > 3.2) {
          // Safety timeout when valve stuck or empty tank prevents weight gain
          setRelayClickTimer(0.6);
          setState('STOP');
          setStateElapsed(0);
        }
      } else if (s.state === 'STOP') {
        if (s.inPipeFallingG > 0.05) {
          const drop = Math.min(s.inPipeFallingG, 18 * dt);
          setInPipeFallingG((p) => Math.max(0, p - drop));
          setCupActualG((g) => g + drop);
        } else {
          setInPipeFallingG(0);
          if (s.stateElapsed >= 0.6) {
            setState('DONE');
            setAutoRun(false);
          }
        }
      }
    }, 60);

    return () => clearInterval(id);
  }, [playing]);

  const handleStart = () => {
    setCupActualG(0);
    setInPipeFallingG(0);
    setCalWeightOnPad(false);
    setStateElapsed(0);
    setPlaying(true);
    setAutoRun(true);
    setState('TARE');
  };

  const handleCalibrate = () => {
    setAutoRun(false);
    setPlaying(true);
    setCalWeightOnPad(true);
    setCalFactor(420);
    setState('CALIBRATE');
    setStateElapsed(0);
  };

  const handleEmergencyStop = () => {
    setAutoRun(false);
    setRelayClickTimer(0.5);
    setInPipeFallingG(0);
    setCalWeightOnPad(false);
    setState('IDLE');
  };

  const handleStep = () => {
    setAutoRun(false);
    setPlaying(false);
    const curIdx = STATE_ORDER.indexOf(state);
    const nextState = STATE_ORDER[(curIdx + 1) % STATE_ORDER.length];

    if (nextState === 'CALIBRATE') {
      setCalWeightOnPad(true);
    } else {
      setCalWeightOnPad(false);
    }
    if (nextState === 'TARE' || nextState === 'IDLE') {
      setCupActualG(0);
      setInPipeFallingG(0);
    }
    if (nextState === 'DISPENSE') {
      setRelayClickTimer(0.6);
      if (liquidFlowing) setCupActualG(Math.max(15, targetG * 0.35));
    }
    if (nextState === 'MONITOR') {
      if (liquidFlowing) setCupActualG(Math.max(25, targetG - inFlightOffsetG));
    }
    if (nextState === 'STOP') {
      setRelayClickTimer(0.6);
    }
    if (nextState === 'DONE') {
      if (liquidFlowing) {
        setCupActualG(Math.max(0, targetG - inFlightOffsetG + physicalInFlightG));
      }
    }
    setState(nextState);
  };

  const handleReset = () => {
    setAutoRun(false);
    setPlaying(true);
    setState('IDLE');
    setCupActualG(0);
    setInPipeFallingG(0);
    setTankLevelFrac(0.88);
    setCalWeightOnPad(false);
    setFault('none');
    setSelectedComponent(null);
    setStateElapsed(0);
  };

  const stateCaption = useMemo(() => {
    switch (state) {
      case 'IDLE':
        return 'IDLE: Ready. Choose target ml & liquid density, or run Calibrate (100 g), then press Start.';
      case 'CALIBRATE':
        return 'CALIBRATE: Known 100 g mass placed → HX711 reads 42,000 counts → scale_factor = 420.0 counts/g.';
      case 'TARE':
        return 'TARE: Arduino calls scale.tare() to zero out the empty cup weight (reads 0.0 g).';
      case 'ARM':
        return `ARM: Target ${targetMl} ml × ${liq.density.toFixed(2)} g/ml = ${targetG.toFixed(1)} g. Cutoff armed at ${(targetG - inFlightOffsetG).toFixed(1)} g.`;
      case 'DISPENSE':
        return 'DISPENSE: Relay clicks ON! 12 V pump spins and solenoid valve opens; liquid rushes through pipe.';
      case 'MONITOR':
        return `MONITOR: Reading HX711 live (${arduinoMeasuredG.toFixed(1)} g / ${targetG.toFixed(1)} g) at 10–80 Hz loop rate.`;
      case 'STOP':
        return 'STOP: Cutoff reached! Relay clicks OFF, pump stops, valve shuts—in-flight pipe droplets finish falling.';
      case 'DONE': {
        const errG = cupActualG - targetG;
        return `DONE: Actual ${cupActualG.toFixed(1)} g (${(cupActualG / liq.density).toFixed(1)} ml) vs target ${targetG.toFixed(1)} g → error ${errG >= 0 ? '+' : ''}${errG.toFixed(1)} g.`;
      }
    }
  }, [state, targetMl, liq.density, targetG, inFlightOffsetG, arduinoMeasuredG, cupActualG]);

  const fillFrac = Math.max(0, Math.min(1, cupActualG / Math.max(100, targetG * 1.15)));
  const progressPct = Math.max(0, Math.min(100, (arduinoMeasuredG / Math.max(1, targetG)) * 100));
  const finalErrorG = cupActualG - targetG;
  const wireDotPhase = (tick * 1.1) % 1;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-stretch w-full">
      {/* LEFT PANEL: Dispenser Rig SVG / Control Loop + State Machine */}
      <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-3">
        {/* Top Header Bar */}
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800 flex-wrap">
          <div className="flex items-center gap-2 text-[18px] font-bold text-slate-800 dark:text-slate-100">
            <Droplets className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0" />
            <span>Metered Dispenser Capstone Lab</span>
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
              className="px-2.5 py-1 rounded-md text-[18px] font-semibold bg-sky-600 hover:bg-sky-500 text-white flex items-center gap-1 cursor-pointer"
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
              onClick={() => setShowLoopView((v) => !v)}
              className={`px-2.5 py-1 rounded-md text-[18px] font-semibold border flex items-center gap-1 cursor-pointer transition-colors ${
                showLoopView
                  ? 'bg-indigo-600 border-indigo-600 text-white'
                  : 'bg-white dark:bg-slate-900 border-indigo-400 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300'
              }`}
            >
              <GitBranch className="w-4 h-4" />
              <span>{showLoopView ? 'Hardware View' : 'Control-Loop View'}</span>
            </button>
          </div>
        </div>

        {/* Visible State Machine Strip */}
        <div className="flex items-center gap-1 overflow-x-auto py-1.5">
          {STATE_ORDER.map((st, idx) => (
            <React.Fragment key={st}>
              <span
                className={`px-2 py-0.5 rounded text-[14px] font-extrabold tracking-tight shrink-0 transition-all ${
                  state === st
                    ? 'bg-amber-500 text-white shadow-sm ring-2 ring-amber-300'
                    : 'bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
                }`}
              >
                {st}
              </span>
              {idx < STATE_ORDER.length - 1 && (
                <span className="text-slate-400 font-bold text-xs shrink-0">→</span>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Main SVG: Either Physical Rig OR Closed-Loop Control View */}
        {!showLoopView ? (
          <svg viewBox="0 0 740 400" className="w-full h-auto max-h-[365px] my-1 select-none">
            <rect width="740" height="400" rx="10" fill="#ffffff" />
            <text x="16" y="26" fontSize="14" fontWeight="800" fill="#475569">
              Click any component to inspect its role · Red = 12 V Power · Blue = 5 V Signal
            </text>

            {/* ================= FLUID PATH: TANK -> PUMP -> VALVE -> PIPE -> NOZZLE ================= */}
            {/* Tank */}
            <g onClick={() => setSelectedComponent('tank')} className="cursor-pointer">
              <rect x="24" y="54" width="96" height="148" rx="8" fill="#f8fafc" stroke="#334155" strokeWidth="2.5" />
              <rect
                x="28"
                y={198 - tankLevelFrac * 130}
                width="88"
                height={tankLevelFrac * 130}
                rx="4"
                fill={fault === 'empty_tank' ? '#fee2e2' : liq.color}
                opacity="0.85"
              />
              <text x="72" y="46" fontSize="14" fontWeight="800" fill="#0f172a" textAnchor="middle">
                Tank
              </text>
              <text x="72" y="132" fontSize="13" fontWeight="800" fill="#0f172a" textAnchor="middle">
                {fault === 'empty_tank' ? 'EMPTY!' : liq.name}
              </text>
            </g>

            {/* Pipe Tank -> Pump -> Valve -> Nozzle */}
            <path
              d="M 120 170 L 200 170 M 258 170 L 352 170 M 404 170 L 538 170 L 538 206"
              fill="none"
              stroke="#64748b"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d="M 120 170 L 200 170 M 258 170 L 352 170 M 404 170 L 538 170 L 538 206"
              fill="none"
              stroke={liquidFlowing ? liq.color : '#e2e8f0'}
              strokeWidth="7"
              strokeLinecap="round"
            />

            {/* Animated Liquid Flow Beads in Pipe */}
            {liquidFlowing &&
              [0, 0.25, 0.5, 0.75].map((off) => {
                const p = (wireDotPhase + off) % 1;
                const x = 130 + p * 408;
                return <circle key={off} cx={x} cy="170" r="3.5" fill={liq.stroke} />;
              })}

            {/* 12 V DC Pump */}
            <g onClick={() => setSelectedComponent('pump')} className="cursor-pointer">
              <circle
                cx="228"
                cy="170"
                r="28"
                fill={pumpSpinning ? '#dcfce7' : '#f1f5f9'}
                stroke={pumpSpinning ? '#16a34a' : '#334155'}
                strokeWidth="2.5"
              />
              <g transform={`translate(228,170) rotate(${pumpSpinning ? (tick * 360) % 360 : 0})`}>
                <line x1="-16" y1="0" x2="16" y2="0" stroke="#0f172a" strokeWidth="3.5" />
                <line x1="0" y1="-16" x2="0" y2="16" stroke="#0f172a" strokeWidth="3.5" />
              </g>
              <text x="228" y="132" fontSize="14" fontWeight="800" fill="#0f172a" textAnchor="middle">
                12 V Pump
              </text>
              <text x="228" y="213" fontSize="12" fontWeight="800" fill={pumpSpinning ? '#15803d' : '#64748b'} textAnchor="middle">
                {pumpSpinning ? 'SPINNING' : 'OFF'}
              </text>
            </g>

            {/* 12 V Solenoid Valve (NC) */}
            <g onClick={() => setSelectedComponent('valve')} className="cursor-pointer">
              <rect
                x="352"
                y="146"
                width="52"
                height="48"
                rx="7"
                fill={valveOpen ? '#dbeafe' : '#fee2e2'}
                stroke={valveOpen ? '#2563eb' : '#dc2626'}
                strokeWidth="2.5"
              />
              {/* Valve Plunger Gate */}
              <rect
                x="371"
                y={valveOpen ? 150 : 162}
                width="14"
                height="20"
                rx="2"
                fill={valveOpen ? '#2563eb' : '#dc2626'}
              />
              <text x="378" y="132" fontSize="14" fontWeight="800" fill="#0f172a" textAnchor="middle">
                Solenoid (NC)
              </text>
              <text x="378" y="209" fontSize="12" fontWeight="800" fill={valveOpen ? '#1d4ed8' : '#b91c1c'} textAnchor="middle">
                {fault === 'valve_stuck' ? 'STUCK!' : valveOpen ? 'OPEN' : 'CLOSED'}
              </text>
            </g>

            {/* Flyback Diodes Badge near Pump & Valve */}
            <g onClick={() => setSelectedComponent('diodes')} className="cursor-pointer">
              <rect x="266" y="84" width="112" height="32" rx="6" fill="#fefce8" stroke="#ca8a04" strokeWidth="1.8" />
              <text x="322" y="104" fontSize="13" fontWeight="800" fill="#854d0e" textAnchor="middle">
                Flyback Diodes
              </text>
            </g>

            {/* Nozzle + Falling Stream / In-flight Droplets */}
            <polygon points="528,204 548,204 543,222 533,222" fill="#334155" />
            {(liquidFlowing || inPipeFallingG > 0.1) && (
              <>
                {liquidFlowing && (
                  <line
                    x1="538"
                    y1="222"
                    x2="538"
                    y2="305"
                    stroke={liq.stroke}
                    strokeWidth="5"
                    strokeDasharray="8,4"
                  />
                )}
                {[0, 0.33, 0.66].map((dOff) => {
                  const dy = 228 + ((wireDotPhase + dOff) % 1) * 76;
                  return <circle key={dOff} cx="538" cy={dy} r="4" fill={liq.stroke} />;
                })}
              </>
            )}

            {/* Cup Sitting on Load Cell */}
            <g>
              {/* Cup body */}
              <polygon
                points="496,262 580,262 572,334 504,334"
                fill="#ffffff"
                stroke="#334155"
                strokeWidth="2.5"
              />
              {/* Liquid inside cup */}
              {fillFrac > 0.01 && (
                <polygon
                  points={`${504 - fillFrac * 6},${332 - fillFrac * 62} ${572 + fillFrac * 6},${332 - fillFrac * 62} 570,332 506,332`}
                  fill={liq.color}
                  stroke={liq.stroke}
                  strokeWidth="1.5"
                />
              )}
              {/* Calibration 100g reference weight */}
              {calWeightOnPad && (
                <g>
                  <rect x="590" y="302" width="38" height="30" rx="4" fill="#f59e0b" stroke="#92400e" strokeWidth="2" />
                  <text x="609" y="321" fontSize="12" fontWeight="800" fill="#ffffff" textAnchor="middle">
                    100g
                  </text>
                </g>
              )}
              <text x="538" y="303" fontSize="14" fontWeight="800" fill="#0f172a" textAnchor="middle">
                {cupActualG.toFixed(0)} g
              </text>
            </g>

            {/* Load Cell + HX711 Platform */}
            <g onClick={() => setSelectedComponent('loadcell')} className="cursor-pointer">
              <rect x="466" y="336" width="166" height="20" rx="5" fill="#94a3b8" stroke="#1e293b" strokeWidth="2" />
              <rect x="466" y="358" width="166" height="30" rx="6" fill="#0f766e" stroke="#115e59" strokeWidth="2" />
              <text x="549" y="378" fontSize="13" fontWeight="800" fill="#ffffff" textAnchor="middle">
                Load Cell + HX711
              </text>
            </g>

            {/* ================= ELECTRONICS & WIRING ================= */}
            {/* 12 V Power Supply */}
            <g onClick={() => setSelectedComponent('supply')} className="cursor-pointer">
              <rect x="24" y="242" width="108" height="58" rx="8" fill="#fef2f2" stroke="#dc2626" strokeWidth="2.5" />
              <text x="78" y="267" fontSize="14" fontWeight="800" fill="#991b1b" textAnchor="middle">
                12 V Supply
              </text>
              <text x="78" y="286" fontSize="12" fontWeight="700" fill="#dc2626" textAnchor="middle">
                Power Rail
              </text>
            </g>

            {/* 2-Channel Relay Module */}
            <g onClick={() => setSelectedComponent('relay')} className="cursor-pointer">
              <rect
                x="176"
                y="246"
                width="136"
                height="58"
                rx="8"
                fill={relayEnergized ? '#ecfdf5' : '#f1f5f9'}
                stroke={relayEnergized ? '#059669' : '#334155'}
                strokeWidth="2.5"
              />
              <text x="244" y="270" fontSize="14" fontWeight="800" fill="#0f172a" textAnchor="middle">
                2-Ch Relay
              </text>
              <text x="244" y="290" fontSize="12" fontWeight="800" fill={relayEnergized ? '#059669' : '#64748b'} textAnchor="middle">
                {relayEnergized ? 'ENERGIZED' : 'OPEN'}
              </text>
              {relayClickTimer > 0 && (
                <g>
                  <rect x="200" y="220" width="88" height="22" rx="10" fill="#f59e0b" />
                  <text x="244" y="236" fontSize="12" fontWeight="800" fill="#ffffff" textAnchor="middle">
                    CLICK!
                  </text>
                </g>
              )}
            </g>

            {/* Arduino Uno */}
            <g onClick={() => setSelectedComponent('arduino')} className="cursor-pointer">
              <rect x="244" y="324" width="164" height="64" rx="8" fill="#0284c7" stroke="#075985" strokeWidth="2.5" />
              <text x="326" y="348" fontSize="15" fontWeight="800" fill="#ffffff" textAnchor="middle">
                Arduino Uno
              </text>
              <text x="326" y="370" fontSize="12" fontWeight="700" fill="#e0f2fe" textAnchor="middle">
                D7/D8 → Relay · DT/SCK ← HX711
              </text>
            </g>

            {/* POWER WIRES (Red, animated dots when relay energized) */}
            <path
              d="M 132 270 L 176 270 M 228 246 L 228 198 M 286 246 L 286 218 L 378 218 L 378 194"
              fill="none"
              stroke="#dc2626"
              strokeWidth="3"
            />
            {relayEnergized && (
              <>
                <circle cx={132 + wireDotPhase * 44} cy="270" r="4" fill="#ef4444" />
                <circle cx="228" cy={246 - wireDotPhase * 48} r="4" fill="#ef4444" />
                <circle cx="378" cy={218 - wireDotPhase * 24} r="4" fill="#ef4444" />
              </>
            )}

            {/* SIGNAL WIRES (Blue, animated dots: HX711 -> Arduino -> Relay) */}
            <path
              d="M 466 372 L 408 372 M 244 352 L 210 352 L 210 304"
              fill="none"
              stroke="#0284c7"
              strokeWidth="3"
              strokeDasharray="5,3"
            />
            {playing && (
              <>
                <circle cx={466 - wireDotPhase * 58} cy="372" r="4" fill="#38bdf8" />
                <circle cx="210" cy={352 - wireDotPhase * 48} r="4" fill="#38bdf8" />
              </>
            )}
          </svg>
        ) : (
          /* ================= CONTROL-LOOP BLOCK DIAGRAM VIEW ================= */
          <svg viewBox="0 0 740 400" className="w-full h-auto max-h-[365px] my-1 select-none">
            <defs>
              <marker id="dispLoopArrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
                <path d="M 0 1 L 7 4 L 0 7 Z" fill="#0284c7" />
              </marker>
            </defs>
            <rect width="740" height="400" rx="10" fill="#ffffff" />
            <text x="370" y="30" fontSize="17" fontWeight="800" fill="#0f172a" textAnchor="middle">
              Closed-Loop Control View (Sensor → Signal Conditioning → Controller → Actuator)
            </text>

            {/* Setpoint */}
            <rect x="20" y="90" width="118" height="74" rx="10" fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
            <text x="79" y="116" fontSize="14" fontWeight="800" fill="#92400e" textAnchor="middle">Setpoint</text>
            <text x="79" y="138" fontSize="13" fontWeight="700" fill="#0f172a" textAnchor="middle">{targetMl} ml</text>
            <text x="79" y="154" fontSize="12" fontWeight="700" fill="#b45309" textAnchor="middle">({targetG.toFixed(0)} g)</text>

            {/* Comparator / Arduino */}
            <rect x="172" y="90" width="146" height="74" rx="10" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
            <text x="245" y="114" fontSize="14" fontWeight="800" fill="#075985" textAnchor="middle">Comparator</text>
            <text x="245" y="134" fontSize="13" fontWeight="800" fill="#0f172a" textAnchor="middle">Arduino Uno</text>
            <text x="245" y="152" fontSize="12" fontWeight="700" fill="#0369a1" textAnchor="middle">
              Err: {(targetG - inFlightOffsetG - arduinoMeasuredG).toFixed(1)} g
            </text>

            {/* Relay */}
            <rect x="352" y="90" width="102" height="74" rx="10" fill={relayEnergized ? '#dcfce7' : '#f1f5f9'} stroke="#16a34a" strokeWidth="2.5" />
            <text x="403" y="118" fontSize="14" fontWeight="800" fill="#166534" textAnchor="middle">Relay</text>
            <text x="403" y="142" fontSize="13" fontWeight="800" fill="#0f172a" textAnchor="middle">
              {relayEnergized ? 'ON (12 V)' : 'OFF (0 V)'}
            </text>

            {/* Actuator: Pump + Valve */}
            <rect x="488" y="90" width="120" height="74" rx="10" fill="#fee2e2" stroke="#dc2626" strokeWidth="2.5" />
            <text x="548" y="114" fontSize="14" fontWeight="800" fill="#991b1b" textAnchor="middle">Actuator</text>
            <text x="548" y="135" fontSize="13" fontWeight="700" fill="#0f172a" textAnchor="middle">Pump + Valve</text>
            <text x="548" y="153" fontSize="12" fontWeight="700" fill="#b91c1c" textAnchor="middle">
              {liquidFlowing ? 'Flowing' : 'Stopped'}
            </text>

            {/* Process: Liquid in Cup */}
            <rect x="628" y="190" width="96" height="80" rx="10" fill="#eff6ff" stroke="#2563eb" strokeWidth="2.5" />
            <text x="676" y="216" fontSize="14" fontWeight="800" fill="#1e3a8a" textAnchor="middle">Process</text>
            <text x="676" y="236" fontSize="12" fontWeight="700" fill="#0f172a" textAnchor="middle">Cup Mass</text>
            <text x="676" y="256" fontSize="14" fontWeight="800" fill="#1d4ed8" textAnchor="middle">{cupActualG.toFixed(1)} g</text>

            {/* Feedback Sensor: Load Cell + HX711 */}
            <rect x="290" y="286" width="230" height="72" rx="10" fill="#ccfbf1" stroke="#0f766e" strokeWidth="2.5" />
            <text x="405" y="312" fontSize="15" fontWeight="800" fill="#115e59" textAnchor="middle">
              Feedback Sensor: Load Cell + HX711
            </text>
            <text x="405" y="338" fontSize="13" fontWeight="800" fill="#0f172a" textAnchor="middle">
              Measured: {arduinoMeasuredG.toFixed(1)} g ({rawHx711Counts.toLocaleString()} counts)
            </text>

            {/* Forward + Feedback Arrows */}
            <line x1="138" y1="127" x2="170" y2="127" stroke="#0284c7" strokeWidth="3" markerEnd="url(#dispLoopArrow)" />
            <line x1="318" y1="127" x2="350" y2="127" stroke="#0284c7" strokeWidth="3" markerEnd="url(#dispLoopArrow)" />
            <line x1="454" y1="127" x2="486" y2="127" stroke="#0284c7" strokeWidth="3" markerEnd="url(#dispLoopArrow)" />
            <path d="M 608 127 L 676 127 L 676 188" fill="none" stroke="#0284c7" strokeWidth="3" markerEnd="url(#dispLoopArrow)" />
            <path d="M 676 270 L 676 322 L 522 322" fill="none" stroke="#0f766e" strokeWidth="3" markerEnd="url(#dispLoopArrow)" />
            <path d="M 290 322 L 245 322 L 245 166" fill="none" stroke="#0f766e" strokeWidth="3" markerEnd="url(#dispLoopArrow)" />
          </svg>
        )}

        {/* Clickable Component Inspector Popup */}
        {selectedComponent && (
          <div className="mt-1 p-2.5 rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-sky-300 dark:border-sky-700 flex items-start justify-between gap-2 text-[18px]">
            <div className="space-y-0.5">
              <div className="font-extrabold text-sky-900 dark:text-sky-200">
                {COMPONENT_INFO[selectedComponent].title}
              </div>
              <div className="text-slate-800 dark:text-slate-200">
                <strong>Does:</strong> {COMPONENT_INFO[selectedComponent].role}
              </div>
              <div className="text-rose-700 dark:text-rose-300">
                <strong>If removed:</strong> {COMPONENT_INFO[selectedComponent].ifRemoved}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSelectedComponent(null)}
              className="p-1 rounded hover:bg-sky-200 dark:hover:bg-sky-800 text-slate-600 dark:text-slate-300 cursor-pointer shrink-0"
              aria-label="Close component popup"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Live Status Caption / Fault Alert */}
        <div
          className={`mt-1 p-2.5 rounded-xl border text-[18px] leading-snug ${
            fault !== 'none'
              ? 'bg-rose-50 dark:bg-rose-950/50 border-rose-300 dark:border-rose-700 text-rose-900 dark:text-rose-200'
              : 'bg-white dark:bg-slate-900 border-amber-300 dark:border-amber-700 text-slate-800 dark:text-slate-100'
          }`}
        >
          {fault !== 'none' ? FAULT_INFO[fault].explanation : stateCaption}
        </div>
      </div>

      {/* RIGHT PANEL: Controls, Telemetry, Fault Injection & Synced Arduino Code */}
      <div className="lg:col-span-5 flex flex-col justify-between gap-2 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3">
        {/* Target Volume & Liquid Density */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-[18px] font-bold text-slate-700 dark:text-slate-200 mb-0.5">
              Target (ml)
            </label>
            <input
              type="number"
              min={50}
              max={600}
              step={25}
              value={targetMl}
              onChange={(e) => setTargetMl(Math.max(50, Math.min(600, Number(e.target.value) || 50)))}
              className="w-full px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[18px] font-mono font-bold text-slate-900 dark:text-slate-100"
            />
          </div>
          <div>
            <label className="block text-[18px] font-bold text-slate-700 dark:text-slate-200 mb-0.5">
              Liquid (ρ)
            </label>
            <select
              value={liquid}
              onChange={(e) => setLiquid(e.target.value as LiquidKey)}
              className="w-full px-2 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[18px] font-semibold text-slate-900 dark:text-slate-100"
            >
              <option value="water">Water (1.00 g/ml)</option>
              <option value="milk">Milk (1.03 g/ml)</option>
              <option value="oil">Oil (0.92 g/ml)</option>
            </select>
          </div>
        </div>

        {/* Start / Emergency Stop / Calibrate */}
        <div className="grid grid-cols-3 gap-1.5">
          <button
            type="button"
            onClick={handleStart}
            className="py-1.5 px-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[18px] font-extrabold cursor-pointer"
          >
            Start
          </button>
          <button
            type="button"
            onClick={handleEmergencyStop}
            className="py-1.5 px-2 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-[18px] font-extrabold flex items-center justify-center gap-1 cursor-pointer"
          >
            <AlertOctagon className="w-4 h-4 shrink-0" />
            <span>E-Stop</span>
          </button>
          <button
            type="button"
            onClick={handleCalibrate}
            className="py-1.5 px-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-[18px] font-extrabold flex items-center justify-center gap-1 cursor-pointer"
          >
            <Scale className="w-4 h-4 shrink-0" />
            <span>Cal 100g</span>
          </button>
        </div>

        {/* Speed & In-Flight Offset Sliders */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <div className="flex justify-between text-[18px] font-bold text-slate-700 dark:text-slate-300">
              <span>Speed</span>
              <span className="font-mono">{speedMult.toFixed(1)}×</span>
            </div>
            <input
              type="range"
              min={0.5}
              max={2.5}
              step={0.25}
              value={speedMult}
              onChange={(e) => setSpeedMult(Number(e.target.value))}
              className="w-full accent-sky-600 cursor-pointer"
            />
          </div>
          <div>
            <div className="flex justify-between text-[18px] font-bold text-slate-700 dark:text-slate-300">
              <span>Offset</span>
              <span className="font-mono text-amber-600 dark:text-amber-400">
                {inFlightOffsetG.toFixed(1)} g
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={12}
              step={0.5}
              value={inFlightOffsetG}
              onChange={(e) => setInFlightOffsetG(Number(e.target.value))}
              className="w-full accent-amber-600 cursor-pointer"
            />
          </div>
        </div>

        {/* Live Telemetry & Progress Bar */}
        <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
          <div className="flex justify-between items-center text-[18px] font-bold">
            <span className="text-slate-700 dark:text-slate-200">
              {arduinoMeasuredG.toFixed(1)} / {targetG.toFixed(1)} g ({estimatedMl.toFixed(0)} ml)
            </span>
            <span className="font-mono text-teal-700 dark:text-teal-400">
              {rawHx711Counts.toLocaleString()}
            </span>
          </div>
          <div className="w-full h-3 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-sky-600 transition-all"
              style={{ width: `${progressPct}%` }}
            />
          </div>
          {state === 'DONE' && (
            <div
              className={`text-[18px] font-extrabold ${
                Math.abs(finalErrorG) <= 2
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              Dispensed: {cupActualG.toFixed(1)} g · Overshoot Error:{' '}
              {finalErrorG >= 0 ? '+' : ''}
              {finalErrorG.toFixed(1)} g
            </div>
          )}
        </div>

        {/* What If? Fault Injection Buttons */}
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 text-[18px] font-bold text-slate-700 dark:text-slate-300">
            <AlertTriangle className="w-4 h-4 text-rose-500" />
            <span>What if? Inject Fault:</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['none', 'Normal'],
                ['valve_stuck', 'Valve Stuck'],
                ['empty_tank', 'Empty Tank'],
                ['wrong_cal', 'Wrong Cal'],
                ['cell_drift', 'Cell Drift']
              ] as [FaultKey, string][]
            ).map(([fk, label]) => (
              <button
                key={fk}
                type="button"
                onClick={() => setFault(fk)}
                className={`px-2 py-0.5 rounded-md text-[18px] font-bold border cursor-pointer ${
                  fault === fk
                    ? fk === 'none'
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : 'bg-rose-600 border-rose-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Synced Arduino / HX711 Code Panel */}
        <div className="p-2 rounded-xl bg-slate-900 text-slate-200 border border-slate-700">
          <div className="flex items-center gap-1.5 text-[18px] font-bold text-sky-400 mb-1">
            <Code2 className="w-4 h-4" />
            <span>Arduino + HX711 Sketch (Live)</span>
          </div>
          <div className="max-h-[145px] overflow-y-auto overflow-x-auto font-mono text-[16px] leading-snug space-y-0.5">
            {ARDUINO_CODE.map((cl) => {
              const active = cl.states.includes(state);
              return (
                <div
                  key={cl.line}
                  className={`px-1.5 py-0.5 rounded ${
                    active ? 'bg-amber-500/30 text-amber-200 font-bold border-l-2 border-amber-400' : 'text-slate-400'
                  }`}
                >
                  <span className="opacity-50 mr-1.5">{cl.line}.</span>
                  {cl.text}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
