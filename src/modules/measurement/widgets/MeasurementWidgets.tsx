import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine
} from 'recharts';
import {
  BridgeConfig,
  voltageFromAdcCode,
  genericPhysicalFromVoltage,
  loadCellForceFromVoltage,
  strainFromBridge,
  stressFromStrain,
  axialForceFromStrain,
  cantileverForceFromStrain,
  solveMultiAxis2x2,
  torqueFromStrain,
  shaftPower,
  ratiometricPressure,
  currentLoopPressure,
  shuntCurrentMa,
  airDensityFromTP,
  pitotSpeed,
  venturiFlow,
  pivVelocity,
  hydraulicForce,
  hydraulicPower,
  rtdResistanceFromDivider,
  rtdTemp,
  thermistorTempK,
  thermocoupleTempLinear,
  pyrometerTempK,
  stefanBoltzmannFlux,
  ultrasonicDistance,
  triangulationDistance,
  tachometerRpm,
  vibrationKinematicsFromVoltage,
  seismicTransmissibility,
  SIGMA_SB
} from '../formulas';

const inputCls =
  'w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-sm font-mono tabular-nums text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-400';
const labelCls = 'block text-xs font-medium text-slate-600 dark:text-slate-300 mb-1';
const traceBoxCls =
  'rounded-lg border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-slate-950/70 p-3 text-xs font-mono tabular-nums space-y-1 text-slate-700 dark:text-slate-300';

export const MeasurementWidget: React.FC<{ id: string }> = ({ id }) => {
  switch (id) {
    case 'pick_sensor':
      return <PickSensorWidget />;
    case 'generic_backcalc':
      return <GenericBackCalcWidget />;
    case 'load_cell_backcalc':
      return <LoadCellBackCalcWidget />;
    case 'strain_bridge_sim':
      return <StrainBridgeSimulator />;
    case 'multi_axis_solver':
      return <MultiAxisWidget />;
    case 'torque_power_calc':
      return <TorquePowerWidget />;
    case 'pressure_loop_calc':
      return <PressureLoopWidget />;
    case 'pitot_venturi_calc':
      return <PitotVenturiWidget />;
    case 'piv_correlation_demo':
      return <PivCorrelationWidget />;
    case 'fluid_power_calc':
      return <FluidPowerWidget />;
    case 'thermal_backcalc':
      return <ThermalBackCalcWidget />;
    case 'pyrometer_emissivity':
      return <PyrometerEmissivityWidget />;
    case 'distance_speed_calc':
      return <DistanceSpeedWidget />;
    case 'vibration_analyzer':
      return <VibrationAnalyzerWidget />;
    default:
      return null;
  }
};

// 1. Pick the Sensor (3.1)
const SENSOR_DB: Record<string, { low: string; mid: string; high: string }> = {
  Force: {
    low: 'Piezo film / cantilever strain gauge (0.01–50 N)',
    mid: 'S-Beam / Shear Beam strain-gauge load cell (50 N–200 kN)',
    high: 'Column / canister load cell or hydraulic cell (>200 kN)'
  },
  Pressure: {
    low: 'Inclined manometer / MEMS capacitive sensor (0.01–5 kPa)',
    mid: 'MEMS piezoresistive bridge / 4–20 mA transmitter (5 kPa–5 MPa)',
    high: 'C-Type or Helical Bourdon tube / heavy diaphragm (>5 MPa)'
  },
  Flow: {
    low: 'Hot-wire anemometer / thermal mass flow (0.05–5 m/s)',
    mid: 'Pitot-static probe / Venturi / Electromagnetic meter (1–50 m/s)',
    high: 'Compressible Pitot Mach probe / Coriolis / Ultrasonic (>50 m/s)'
  },
  Temperature: {
    low: 'NTC Thermistor / Type T Thermocouple (-200 to +150 °C)',
    mid: 'Pt100 RTD (3-wire / 4-wire) (-200 to +600 °C)',
    high: 'Type K/S Thermocouple or Infrared Pyrometer (600–2500 °C)'
  },
  Vibration: {
    low: 'MEMS capacitive accelerometer (DC to 500 Hz, low g)',
    mid: 'IEPE piezoelectric seismic accelerometer (1 Hz–15 kHz)',
    high: 'Laser Doppler Vibrometer (non-contact, high temp / MHz)'
  }
};

const PickSensorWidget: React.FC = () => {
  const [qty, setQty] = useState<string>('Force');
  const [range, setRange] = useState<'low' | 'mid' | 'high'>('mid');
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className={labelCls}>Physical Quantity</label>
          <select value={qty} onChange={(e) => setQty(e.target.value)} className={inputCls}>
            {Object.keys(SENSOR_DB).map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>Operating Magnitude</label>
          <div className="flex gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            {(['low', 'mid', 'high'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRange(r)}
                className={`flex-1 py-1 rounded text-xs font-semibold capitalize whitespace-nowrap ${
                  range === r
                    ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className={traceBoxCls}>
        <div className="text-teal-600 dark:text-teal-400 font-semibold">Recommended Sensor Architecture:</div>
        <div className="text-sm text-slate-900 dark:text-slate-100 font-sans font-semibold">
          {SENSOR_DB[qty][range]}
        </div>
      </div>
    </div>
  );
};

// 2. Generic Linear Sensor + ADC Back-Calc (3.1)
const GenericBackCalcWidget: React.FC = () => {
  const [code, setCode] = useState(2048);
  const [bits, setBits] = useState(12);
  const [vref, setVref] = useState(5.0);
  const [v0, setV0] = useState(0.5);
  const [sens, setSens] = useState(0.02); // V per unit

  const maxCode = Math.pow(2, bits) - 1;
  const vOut = voltageFromAdcCode(code, vref, bits, 1);
  const xVal = genericPhysicalFromVoltage(vOut, v0, sens);
  const saturated = code >= maxCode || code <= 0;

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div>
          <label className={labelCls}>ADC Code (0–{maxCode})</label>
          <input type="number" value={code} onChange={(e) => setCode(Number(e.target.value))} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Bits N</label>
          <input type="number" min={8} max={24} value={bits} onChange={(e) => setBits(Number(e.target.value))} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>V0 Offset (V)</label>
          <input type="number" step="0.1" value={v0} onChange={(e) => setV0(Number(e.target.value))} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Sensitivity S (V/unit)</label>
          <input type="number" step="0.005" value={sens} onChange={(e) => setSens(Number(e.target.value))} className={inputCls} />
        </div>
      </div>
      <div className={traceBoxCls}>
        <div>1. ADC → Vout = {code} × {vref} / {maxCode} = <span className="text-teal-600 dark:text-teal-300 font-bold">{vOut.toFixed(4)} V</span></div>
        <div>2. Sensor Inv → x = ({vOut.toFixed(4)} − {v0}) / {sens} = <span className="text-amber-600 dark:text-amber-300 font-bold">{xVal.toFixed(2)} units</span></div>
        <div className={saturated ? 'text-rose-500' : 'text-emerald-600 dark:text-emerald-400'}>
          Sanity check: {saturated ? 'WARNING: ADC rail saturation!' : 'Within linear ADC span (0 < Vout < Vref).'}
        </div>
      </div>
    </div>
  );
};

// 3. Load Cell Back-Calc (3.2.1)
const LoadCellBackCalcWidget: React.FC = () => {
  const [vOutMv, setVOutMv] = useState(3.2); // bridge voltage in mV
  const [vex, setVex] = useState(5.0);
  const [rating, setRating] = useState(2.0); // mV/V
  const [fCap, setFCap] = useState(100); // kg
  const [gain, setGain] = useState(128);

  const vAmp = (vOutMv * 1e-3) * gain;
  const forceKg = loadCellForceFromVoltage(vOutMv * 1e-3, vex, rating, fCap, 1);
  const fullScaleMv = vex * rating;
  const sat = vAmp > 5.0 || forceKg > fCap;

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div>
          <label className={labelCls}>Bridge Vout (mV)</label>
          <input type="number" step="0.1" value={vOutMv} onChange={(e) => setVOutMv(Number(e.target.value))} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Vex (V)</label>
          <input type="number" step="0.5" value={vex} onChange={(e) => setVex(Number(e.target.value))} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Rated S (mV/V)</label>
          <input type="number" step="0.1" value={rating} onChange={(e) => setRating(Number(e.target.value))} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Capacity (kg)</label>
          <input type="number" step="10" value={fCap} onChange={(e) => setFCap(Number(e.target.value))} className={inputCls} />
        </div>
      </div>
      <div className={traceBoxCls}>
        <div>1. Amplified voltage (G={gain}): V_amp = {(vOutMv * 1e-3 * gain).toFixed(3)} V</div>
        <div>2. Full-scale bridge output: V_FS = {vex} × {rating} = {fullScaleMv.toFixed(2)} mV</div>
        <div>3. Load F = ({vOutMv.toFixed(2)} / {fullScaleMv.toFixed(2)}) × {fCap} = <span className="text-teal-600 dark:text-teal-300 font-bold">{forceKg.toFixed(2)} kg ({(forceKg * 9.81).toFixed(1)} N)</span></div>
        <div className={sat ? 'text-rose-500' : 'text-emerald-600 dark:text-emerald-400'}>
          Sanity check: {sat ? 'Overload or amplifier saturation (>5 V)!' : 'Load within rated capacity and 5 V ADC range.'}
        </div>
      </div>
    </div>
  );
};

// 4. Signature 3.2.2 Strain Bridge Simulator
const StrainBridgeSimulator: React.FC = () => {
  const [config, setConfig] = useState<BridgeConfig>('quarter');
  const [voMv, setVoMv] = useState(1.05); // measured amp output or bridge mV
  const [vex, setVex] = useState(5.0);
  const [gf, setGf] = useState(2.1);
  const [gain, setGain] = useState(1);
  const [geom, setGeom] = useState<'axial' | 'cantilever'>('axial');

  const eps = strainFromBridge(voMv * 1e-3, vex, gf, gain, config);
  const microstrain = eps * 1e6;
  const E_steel = 200e9; // Pa
  const sigmaMPa = stressFromStrain(eps, E_steel) / 1e6;
  const forceN =
    geom === 'axial'
      ? axialForceFromStrain(eps, E_steel, 1e-4) // 100 mm^2 bar
      : cantileverForceFromStrain(eps, E_steel, 0.02, 0.005, 0.25); // 20x5 mm, L=250 mm

  const k = config === 'quarter' ? 4 : config === 'half' ? 2 : 1;
  const warnYield = Math.abs(microstrain) > 1500;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2 justify-between">
        <div className="flex gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          {(['quarter', 'half', 'full'] as const).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setConfig(c)}
              className={`px-3 py-1 rounded text-xs font-semibold capitalize whitespace-nowrap ${
                config === c
                  ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {c} Bridge
            </button>
          ))}
        </div>
        <div className="flex gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          {(['axial', 'cantilever'] as const).map((g) => (
            <button
              key={g}
              type="button"
              onClick={() => setGeom(g)}
              className={`px-2.5 py-1 rounded text-xs font-semibold capitalize whitespace-nowrap ${
                geom === g
                  ? 'bg-white dark:bg-slate-900 text-amber-600 dark:text-amber-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              {g === 'axial' ? 'Axial Bar (100 mm²)' : 'Cantilever (20×5 mm)'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div>
          <label className={labelCls}>Measured Vo (mV)</label>
          <input type="number" step="0.05" value={voMv} onChange={(e) => setVoMv(Number(e.target.value))} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Vex (V)</label>
          <input type="number" step="0.5" value={vex} onChange={(e) => setVex(Number(e.target.value))} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Gauge Factor (GF)</label>
          <input type="number" step="0.05" value={gf} onChange={(e) => setGf(Number(e.target.value))} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Amp Gain (G)</label>
          <input type="number" min={1} step={1} value={gain} onChange={(e) => setGain(Number(e.target.value))} className={inputCls} />
        </div>
      </div>

      <div className={traceBoxCls}>
        <div>1. Bridge Voltage Remove Gain: V_bridge = {voMv.toFixed(3)} mV / {gain} = {(voMv / gain).toFixed(4)} mV</div>
        <div>
          2. Strain Equation ({config}, k={k}): ε = {k}·V_bridge / (GF·Vex) ={' '}
          <span className="text-teal-600 dark:text-teal-300 font-bold">{microstrain.toFixed(1)} με</span>
        </div>
        <div>
          3. Steel (E=200 GPa): σ = {sigmaMPa.toFixed(2)} MPa → Force F ={' '}
          <span className="text-amber-600 dark:text-amber-300 font-bold">{forceN.toFixed(1)} N</span>
        </div>
        <div className={warnYield ? 'text-rose-500' : 'text-emerald-600 dark:text-emerald-400'}>
          Sanity check: {warnYield ? 'Exceeds typical 1500 με foil elastic fatigue range!' : 'Within elastic foil strain range (< 1500 με).'}
        </div>
      </div>
    </div>
  );
};

// 5. Multi-Axis 2x2 Decoupling Widget (3.2.3)
const MultiAxisWidget: React.FC = () => {
  const [v1, setV1] = useState(0.45);
  const [v2, setV2] = useState(0.20);
  const C: [[number, number], [number, number]] = [
    [200, -25], // N/V
    [-4, 15] // N·m/V
  ];
  const [Fx, My] = solveMultiAxis2x2(C, [v1, v2]);
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelCls}>Bridge V1 (V)</label>
          <input type="number" step="0.05" value={v1} onChange={(e) => setV1(Number(e.target.value))} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Bridge V2 (V)</label>
          <input type="number" step="0.05" value={v2} onChange={(e) => setV2(Number(e.target.value))} className={inputCls} />
        </div>
      </div>
      <div className={traceBoxCls}>
        <div>[C] = [[200, −25], [−4, 15]] · Off-diagonal terms cancel mechanical crosstalk</div>
        <div>Fx = 200({v1}) − 25({v2}) = <span className="text-teal-600 dark:text-teal-300 font-bold">{Fx.toFixed(2)} N</span></div>
        <div>My = −4({v1}) + 15({v2}) = <span className="text-amber-600 dark:text-amber-300 font-bold">{My.toFixed(2)} N·m</span></div>
      </div>
    </div>
  );
};

// 6. Torque & Power Widget (3.2.4)
const TorquePowerWidget: React.FC = () => {
  const [voMv, setVoMv] = useState(4.0);
  const [dMm, setDMm] = useState(40);
  const [rpm, setRpm] = useState(1500);
  const [vex, setVex] = useState(5.0);
  const E = 200e9;
  const nu = 0.3;
  const gf = 2.0;

  const eps45 = strainFromBridge(voMv * 1e-3, vex, gf, 1, 'full');
  const T = torqueFromStrain(eps45, E, dMm / 1000, nu);
  const P_kW = shaftPower(T, rpm) / 1000;

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div>
          <label className={labelCls}>Bridge Vo (mV)</label>
          <input type="number" step="0.2" value={voMv} onChange={(e) => setVoMv(Number(e.target.value))} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Shaft d (mm)</label>
          <input type="number" step="2" value={dMm} onChange={(e) => setDMm(Number(e.target.value))} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Speed (RPM)</label>
          <input type="number" step="100" value={rpm} onChange={(e) => setRpm(Number(e.target.value))} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Vex (V, GF=2)</label>
          <input type="number" step="0.5" value={vex} onChange={(e) => setVex(Number(e.target.value))} className={inputCls} />
        </div>
      </div>
      <div className={traceBoxCls}>
        <div>1. 45° Strain (4-active full bridge): ε45 = {(eps45 * 1e6).toFixed(1)} με</div>
        <div>2. Shaft Torque (Steel E=200 GPa, ν=0.3): T = <span className="text-teal-600 dark:text-teal-300 font-bold">{T.toFixed(1)} N·m</span></div>
        <div>3. Transmitted Power: P = 2πNT/60 = <span className="text-amber-600 dark:text-amber-300 font-bold">{P_kW.toFixed(2)} kW</span></div>
      </div>
    </div>
  );
};

// 7. Pressure Transmitter Back-Calc (3.3.2)
const PressureLoopWidget: React.FC = () => {
  const [mode, setMode] = useState<'loop' | 'ratio'>('loop');
  const [vShunt, setVShunt] = useState(3.0); // V across 250 Ohm or ratiometric Vout
  const [pMax, setPMax] = useState(1000); // kPa

  const iMa = shuntCurrentMa(vShunt, 250);
  const pLoop = currentLoopPressure(iMa, 0, pMax);
  const pRatio = ratiometricPressure(vShunt, 5.0, pMax);
  const fault = mode === 'loop' ? iMa < 3.8 || iMa > 20.2 : vShunt < 0.4 || vShunt > 4.6;

  return (
    <div className="space-y-3">
      <div className="flex gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 w-fit">
        <button
          type="button"
          onClick={() => setMode('loop')}
          className={`px-3 py-1 rounded text-xs font-semibold whitespace-nowrap ${
            mode === 'loop' ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400' : 'text-slate-500'
          }`}
        >
          4–20 mA (250 Ω Shunt)
        </button>
        <button
          type="button"
          onClick={() => setMode('ratio')}
          className={`px-3 py-1 rounded text-xs font-semibold whitespace-nowrap ${
            mode === 'ratio' ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400' : 'text-slate-500'
          }`}
        >
          Ratiometric (10–90% of 5V)
        </button>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className={labelCls}>Measured V (V)</label>
          <input type="number" step="0.1" value={vShunt} onChange={(e) => setVShunt(Number(e.target.value))} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Full-Scale P_max (kPa)</label>
          <input type="number" step="50" value={pMax} onChange={(e) => setPMax(Number(e.target.value))} className={inputCls} />
        </div>
      </div>
      <div className={traceBoxCls}>
        {mode === 'loop' ? (
          <>
            <div>1. Shunt current: I = {vShunt} / 250 = {iMa.toFixed(2)} mA</div>
            <div>2. Pressure: P = ((I − 4)/16)·{pMax} = <span className="text-teal-600 dark:text-teal-300 font-bold">{pLoop.toFixed(1)} kPa</span></div>
          </>
        ) : (
          <div>Ratiometric P = ((V/5 − 0.1)/0.8)·{pMax} = <span className="text-teal-600 dark:text-teal-300 font-bold">{pRatio.toFixed(1)} kPa</span></div>
        )}
        <div className={fault ? 'text-rose-500' : 'text-emerald-600 dark:text-emerald-400'}>
          Sanity check: {fault ? 'Out of live-zero span (broken wire or over-pressure)!' : 'Valid live-zero signal.'}
        </div>
      </div>
    </div>
  );
};

// 8. Pitot & Venturi Calculator (3.3.1)
const PitotVenturiWidget: React.FC = () => {
  const [mode, setMode] = useState<'pitot' | 'venturi'>('pitot');
  const [dp, setDp] = useState(1450);
  const [tempC, setTempC] = useState(15);
  const [patm, setPatm] = useState(101.325);
  const [d2Mm, setD2Mm] = useState(50);

  const rhoAir = airDensityFromTP(patm * 1000, tempC);
  const vPitot = pitotSpeed(dp, rhoAir, 1.0);
  const qVenturiLs = venturiFlow(dp, 1000, d2Mm / 1000, 0.1, 0.98) * 1000;

  return (
    <div className="space-y-3">
      <div className="flex gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 w-fit">
        <button
          type="button"
          onClick={() => setMode('pitot')}
          className={`px-3 py-1 rounded text-xs font-semibold whitespace-nowrap ${
            mode === 'pitot' ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400' : 'text-slate-500'
          }`}
        >
          Pitot Airspeed
        </button>
        <button
          type="button"
          onClick={() => setMode('venturi')}
          className={`px-3 py-1 rounded text-xs font-semibold whitespace-nowrap ${
            mode === 'venturi' ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400' : 'text-slate-500'
          }`}
        >
          Venturi Water Flow (D1=100 mm)
        </button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        <div>
          <label className={labelCls}>ΔP (Pa)</label>
          <input type="number" step="50" value={dp} onChange={(e) => setDp(Number(e.target.value))} className={inputCls} />
        </div>
        {mode === 'pitot' ? (
          <>
            <div>
              <label className={labelCls}>Air Temp (°C)</label>
              <input type="number" value={tempC} onChange={(e) => setTempC(Number(e.target.value))} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Baro P (kPa)</label>
              <input type="number" step="0.5" value={patm} onChange={(e) => setPatm(Number(e.target.value))} className={inputCls} />
            </div>
          </>
        ) : (
          <div>
            <label className={labelCls}>Throat d2 (mm)</label>
            <input type="number" min={10} max={90} value={d2Mm} onChange={(e) => setD2Mm(Number(e.target.value))} className={inputCls} />
          </div>
        )}
      </div>
      <div className={traceBoxCls}>
        {mode === 'pitot' ? (
          <>
            <div>1. Air density ρ = P/(R·T) = {rhoAir.toFixed(3)} kg/m³</div>
            <div>2. Airspeed v = √(2·{dp}/{rhoAir.toFixed(3)}) = <span className="text-teal-600 dark:text-teal-300 font-bold">{vPitot.toFixed(2)} m/s ({(vPitot * 3.6).toFixed(1)} km/h)</span></div>
          </>
        ) : (
          <div>Water (ρ=1000 kg/m³, Cd=0.98): Q = <span className="text-teal-600 dark:text-teal-300 font-bold">{qVenturiLs.toFixed(2)} L/s</span></div>
        )}
      </div>
    </div>
  );
};

// 9. PIV Correlation Demo (3.3.3)
const PivCorrelationWidget: React.FC = () => {
  const [shiftMm, setShiftMm] = useState(0.5);
  const [dtUs, setDtUs] = useState(50);
  const [mag, setMag] = useState(0.5);

  const u = pivVelocity(shiftMm * 1e-3, mag, dtUs * 1e-6);
  const corrData = useMemo(() => {
    const pts = [];
    for (let x = -1.0; x <= 2.0; x += 0.1) {
      const peak = Math.exp(-Math.pow((x - shiftMm) / 0.22, 2));
      pts.push({ dx: Number(x.toFixed(1)), R: Number(peak.toFixed(3)) });
    }
    return pts;
  }, [shiftMm]);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div>
          <label className={labelCls}>Image Shift Δx: {shiftMm.toFixed(2)} mm</label>
          <input type="range" min={0.1} max={1.5} step={0.05} value={shiftMm} onChange={(e) => setShiftMm(Number(e.target.value))} className="w-full accent-teal-400" />
        </div>
        <div>
          <label className={labelCls}>Pulse Δt: {dtUs} μs</label>
          <input type="range" min={10} max={200} step={5} value={dtUs} onChange={(e) => setDtUs(Number(e.target.value))} className="w-full accent-teal-400" />
        </div>
        <div>
          <label className={labelCls}>Magnification M</label>
          <input type="number" step="0.1" value={mag} onChange={(e) => setMag(Number(e.target.value))} className={inputCls} />
        </div>
      </div>
      <div className="h-36 w-full bg-slate-950/70 rounded-lg p-2 border border-slate-800">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <AreaChart data={corrData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
            <XAxis dataKey="dx" stroke="#94A3B8" fontSize={11} />
            <YAxis stroke="#94A3B8" fontSize={11} domain={[0, 1]} />
            <Tooltip />
            <Area type="monotone" dataKey="R" stroke="#2DD4BF" fill="#2DD4BF" fillOpacity={0.25} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className={traceBoxCls}>
        Correlation Peak at Δx = {shiftMm.toFixed(2)} mm → Velocity u = Δx / (M·Δt) ={' '}
        <span className="text-teal-600 dark:text-teal-300 font-bold">{u.toFixed(2)} m/s</span>
      </div>
    </div>
  );
};

// 10. Fluid Power Calculator (3.3.4)
const FluidPowerWidget: React.FC = () => {
  const [pBar, setPBar] = useState(150);
  const [d1Mm, setD1Mm] = useState(20);
  const [d2Mm, setD2Mm] = useState(80);
  const [qLpm, setQLpm] = useState(30);

  const f1 = 1000;
  const f2 = hydraulicForce(f1, d1Mm * d1Mm, d2Mm * d2Mm);
  const pW = hydraulicPower(pBar * 1e5, qLpm / 60000);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div>
          <label className={labelCls}>Pressure (bar)</label>
          <input type="number" value={pBar} onChange={(e) => setPBar(Number(e.target.value))} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Flow (L/min)</label>
          <input type="number" value={qLpm} onChange={(e) => setQLpm(Number(e.target.value))} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>d1 (mm)</label>
          <input type="number" value={d1Mm} onChange={(e) => setD1Mm(Number(e.target.value))} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>d2 (mm)</label>
          <input type="number" value={d2Mm} onChange={(e) => setD2Mm(Number(e.target.value))} className={inputCls} />
        </div>
      </div>
      <div className={traceBoxCls}>
        <div>Pascal Ratio (F1=1000 N): F2 = <span className="text-teal-600 dark:text-teal-300 font-bold">{f2.toFixed(0)} N</span></div>
        <div>Fluid Power: P = p·Q = <span className="text-amber-600 dark:text-amber-300 font-bold">{(pW / 1000).toFixed(2)} kW</span></div>
      </div>
    </div>
  );
};

// 11. Thermal Back-Calc (3.4)
const ThermalBackCalcWidget: React.FC = () => {
  const [sensor, setSensor] = useState<'rtd' | 'ntc' | 'tc'>('rtd');
  const [voV, setVoV] = useState(2.9);
  const [tcMv, setTcMv] = useState(16.48);
  const [tRef, setTRef] = useState(24);
  const [ntcR, setNtcR] = useState(4200);

  const rRtd = rtdResistanceFromDivider(voV, 5.0, 100);
  const tRtd = rtdTemp(rRtd, 100);
  const tNtcC = thermistorTempK(ntcR, 10000, 298.15, 3950) - 273.15;
  const tTc = thermocoupleTempLinear(tcMv * 1e-3, 1, 41.2e-6, tRef);

  return (
    <div className="space-y-3">
      <div className="flex gap-1 p-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 w-fit">
        {[
          { id: 'rtd', label: 'Pt100 RTD' },
          { id: 'ntc', label: 'NTC Thermistor' },
          { id: 'tc', label: 'Type K + CJC' }
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setSensor(t.id as 'rtd' | 'ntc' | 'tc')}
            className={`px-3 py-1 rounded text-xs font-semibold whitespace-nowrap ${
              sensor === t.id ? 'bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400' : 'text-slate-500'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {sensor === 'rtd' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className={labelCls}>Divider Vo (Vs=5V, Rref=100 Ω)</label>
            <input type="number" step="0.05" value={voV} onChange={(e) => setVoV(Number(e.target.value))} className={inputCls} />
          </div>
          <div className={traceBoxCls}>
            <div>1. R_t = 100·Vo/(5−Vo) = {rRtd.toFixed(2)} Ω</div>
            <div>2. Callendar–Van Dusen → <span className="text-teal-600 dark:text-teal-300 font-bold">{tRtd.toFixed(2)} °C</span></div>
          </div>
        </div>
      )}

      {sensor === 'ntc' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className={labelCls}>Measured R (Ω, β=3950, R25=10kΩ)</label>
            <input type="number" step="100" value={ntcR} onChange={(e) => setNtcR(Number(e.target.value))} className={inputCls} />
          </div>
          <div className={traceBoxCls}>
            <div>1/T = 1/298.15 + (1/3950)·ln({ntcR}/10000)</div>
            <div>Temperature → <span className="text-teal-600 dark:text-teal-300 font-bold">{tNtcC.toFixed(2)} °C</span></div>
          </div>
        </div>
      )}

      {sensor === 'tc' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <div>
            <label className={labelCls}>Measured EMF (mV)</label>
            <input type="number" step="0.2" value={tcMv} onChange={(e) => setTcMv(Number(e.target.value))} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>CJC T_ref (°C)</label>
            <input type="number" step="1" value={tRef} onChange={(e) => setTRef(Number(e.target.value))} className={inputCls} />
          </div>
          <div className={traceBoxCls}>
            <div>ΔT = {tcMv} mV / 41.2 μV/°C</div>
            <div>T_hot = <span className="text-teal-600 dark:text-teal-300 font-bold">{tTc.toFixed(1)} °C</span></div>
          </div>
        </div>
      )}
    </div>
  );
};

// 12. Pyrometer Emissivity Slider (3.5)
const PyrometerEmissivityWidget: React.FC = () => {
  const [trueTempC, setTrueTempC] = useState(800);
  const [trueEps, setTrueEps] = useState(0.85);
  const [dialEps, setDialEps] = useState(0.95);

  const trueK = trueTempC + 273.15;
  const tambK = 300;
  const sigV = stefanBoltzmannFlux(trueEps, trueK) - stefanBoltzmannFlux(trueEps, tambK);
  const apparentK = pyrometerTempK(sigV, SIGMA_SB, dialEps, tambK);
  const apparentC = apparentK - 273.15;
  const errC = apparentC - trueTempC;

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className={labelCls}>True Temp: {trueTempC} °C</label>
          <input type="range" min={200} max={1500} step={25} value={trueTempC} onChange={(e) => setTrueTempC(Number(e.target.value))} className="w-full accent-teal-400" />
        </div>
        <div>
          <label className={labelCls}>Actual Surface ε: {trueEps.toFixed(2)}</label>
          <input type="range" min={0.15} max={1.0} step={0.05} value={trueEps} onChange={(e) => setTrueEps(Number(e.target.value))} className="w-full accent-teal-400" />
        </div>
        <div>
          <label className={labelCls}>Pyrometer Dial ε: {dialEps.toFixed(2)}</label>
          <input type="range" min={0.15} max={1.0} step={0.05} value={dialEps} onChange={(e) => setDialEps(Number(e.target.value))} className="w-full accent-amber-400" />
        </div>
      </div>
      <div className={traceBoxCls}>
        <div>Apparent Reading (with dial ε={dialEps.toFixed(2)}): <span className="text-teal-600 dark:text-teal-300 font-bold">{apparentC.toFixed(1)} °C</span></div>
        <div className={Math.abs(errC) > 20 ? 'text-rose-500 font-bold' : 'text-emerald-600 dark:text-emerald-400'}>
          Emissivity Error: {errC >= 0 ? `+${errC.toFixed(1)}` : errC.toFixed(1)} °C ({Math.abs(errC) > 20 ? 'Match dial ε to target surface!' : 'Accurate calibration'})
        </div>
      </div>
    </div>
  );
};

// 13. Distance & Speed Widget (3.6)
const DistanceSpeedWidget: React.FC = () => {
  const [echoMs, setEchoMs] = useState(10.0);
  const [airT, setAirT] = useState(20);
  const [spotMm, setSpotMm] = useState(5.0);
  const [freqHz, setFreqHz] = useState(600);

  const dUltra = ultrasonicDistance(echoMs * 1e-3, airT);
  const dLaser = triangulationDistance(0.05, 0.1, spotMm * 1e-3);
  const rpm = tachometerRpm(freqHz, 60);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div>
          <label className={labelCls}>Ultrasonic Echo (ms)</label>
          <input type="number" step="0.5" value={echoMs} onChange={(e) => setEchoMs(Number(e.target.value))} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Air Temp (°C)</label>
          <input type="number" step="5" value={airT} onChange={(e) => setAirT(Number(e.target.value))} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Laser Spot x (mm)</label>
          <input type="number" step="0.5" value={spotMm} onChange={(e) => setSpotMm(Number(e.target.value))} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Encoder f (Hz, 60 PPR)</label>
          <input type="number" step="50" value={freqHz} onChange={(e) => setFreqHz(Number(e.target.value))} className={inputCls} />
        </div>
      </div>
      <div className={traceBoxCls}>
        <div>Ultrasonic d = c(T)·t/2 = <span className="text-teal-600 dark:text-teal-300 font-bold">{dUltra.toFixed(3)} m</span></div>
        <div>Laser Triangulation (f=50 mm, b=100 mm): d = f·b/x = <span className="text-amber-600 dark:text-amber-300 font-bold">{dLaser.toFixed(3)} m</span></div>
        <div>Tachometer Speed: N = 60·f/PPR = <span className="text-sky-600 dark:text-sky-300 font-bold">{rpm.toFixed(0)} RPM</span></div>
      </div>
    </div>
  );
};

// 14. Vibration Analyzer + Transmissibility Plot (3.7)
const VibrationAnalyzerWidget: React.FC = () => {
  const [mV, setMV] = useState(250);
  const [sens, setSens] = useState(100); // mV/g
  const [freq, setFreq] = useState(50); // Hz
  const [zeta, setZeta] = useState(0.25);

  const kin = vibrationKinematicsFromVoltage(mV, sens, freq);
  const curveData = useMemo(() => {
    const pts = [];
    for (let r = 0.05; r <= 3.0; r += 0.1) {
      pts.push({
        r: Number(r.toFixed(2)),
        ratio: Number(seismicTransmissibility(r, zeta).toFixed(3))
      });
    }
    return pts;
  }, [zeta]);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div>
          <label className={labelCls}>Output (mV)</label>
          <input type="number" step="10" value={mV} onChange={(e) => setMV(Number(e.target.value))} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Sens (mV/g)</label>
          <input type="number" step="10" value={sens} onChange={(e) => setSens(Number(e.target.value))} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Freq (Hz)</label>
          <input type="number" step="5" value={freq} onChange={(e) => setFreq(Number(e.target.value))} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Damping ζ: {zeta.toFixed(2)}</label>
          <input type="range" min={0.05} max={1.0} step={0.05} value={zeta} onChange={(e) => setZeta(Number(e.target.value))} className="w-full accent-teal-400" />
        </div>
      </div>

      <div className="h-36 w-full bg-slate-950/70 rounded-lg p-2 border border-slate-800">
        <ResponsiveContainer width="100%" height="100%" minWidth={0}>
          <LineChart data={curveData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
            <XAxis dataKey="r" stroke="#94A3B8" fontSize={11} />
            <YAxis stroke="#94A3B8" fontSize={11} domain={[0, 'auto']} />
            <Tooltip />
            <ReferenceLine x={1} stroke="#F59E0B" strokeDasharray="3 3" />
            <Line type="monotone" dataKey="ratio" stroke="#2DD4BF" strokeWidth={2.5} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className={traceBoxCls}>
        <div>Accel: <span className="text-teal-600 dark:text-teal-300 font-bold">{kin.g.toFixed(2)} g</span> ({kin.a_ms2.toFixed(2)} m/s²)</div>
        <div>Velocity v = a/ω = <span className="text-amber-600 dark:text-amber-300 font-bold">{kin.v_mms.toFixed(2)} mm/s</span> · Disp x = a/ω² = <span className="text-sky-600 dark:text-sky-300 font-bold">{kin.x_um.toFixed(1)} μm</span></div>
      </div>
    </div>
  );
};
