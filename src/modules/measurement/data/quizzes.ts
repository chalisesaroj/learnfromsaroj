import { Q } from '../types';
import {
  genericPhysicalFromVoltage,
  adcLsb,
  voltageFromAdcCode,
  loadCellForceFromVoltage,
  strainFromBridge,
  cantileverForceFromStrain,
  solveMultiAxis2x2,
  torqueFromStrain,
  shaftPower,
  ratiometricPressure,
  currentLoopPressure,
  shuntCurrentMa,
  pitotSpeed,
  venturiFlow,
  pivVelocity,
  rtdTemp,
  rtdResistanceFromDivider,
  thermocoupleTempLinear,
  wienPeakUm,
  pyrometerTempK,
  stefanBoltzmannFlux,
  ultrasonicDistance,
  triangulationDistance,
  tachometerRpm,
  accelFromVoltage,
  vibrationKinematicsFromVoltage,
  SIGMA_SB
} from '../formulas';

const round2 = (n: number) => Math.round(n * 100) / 100;

export const QUIZ_BANK: Q[] = [
  // ==================== O1: 3.1 SENSORS & 3.6 DISTANCE/SPEED (10 QUESTIONS) ====================
  {
    id: 'q-3.1-1',
    topic: '3.1',
    obj: 'O1',
    type: 'mcq',
    prompt: 'Which device is an ACTIVE (self-generating) transducer requiring no external excitation power?',
    options: ['Strain gauge', 'Pt100 RTD', 'Thermocouple', 'LVDT'],
    answer: 'Thermocouple',
    explain: 'A thermocouple generates a Seebeck EMF directly from a temperature difference without external power.',
    hint: 'Check which device produces voltage without an excitation supply.',
    difficulty: 1
  },
  {
    id: 'q-3.1-2',
    topic: '3.1',
    obj: 'O1',
    type: 'num',
    prompt: 'A 12-bit ADC has Vref = 5.0 V. A linear sensor (V0 = 0.50 V, S = 0.020 V/°C) outputs ADC code 2457. Find temperature (°C).',
    answer: round2(genericPhysicalFromVoltage(voltageFromAdcCode(2457, 5.0, 12, 1), 0.5, 0.02)),
    tol: 1.0,
    unit: '°C',
    explain: 'V = 2457 × 5 / 4095 = 3.000 V. Then T = (3.000 − 0.50) / 0.020 = 125.0 °C.',
    hint: 'First compute V = code * Vref / (2^N - 1), then x = (V - V0) / S.',
    difficulty: 2
  },
  {
    id: 'q-3.1-3',
    topic: '3.1',
    obj: 'O1',
    type: 'num',
    prompt: 'Calculate the LSB resolution (in mV) of a 10-bit ADC with Vref = 5.12 V.',
    answer: round2(adcLsb(5.12, 10) * 1000),
    tol: 0.1,
    unit: 'mV',
    explain: 'LSB = Vref / 2^10 = 5.12 V / 1024 = 0.005 V = 5.0 mV.',
    hint: 'LSB = Vref / 2^N.',
    difficulty: 1
  },
  {
    id: 'q-3.1-4',
    topic: '3.1',
    obj: 'O1',
    type: 'order',
    prompt: 'Order the general measurement signal chain from measurand to digital display:',
    options: ['Physical Input', 'Primary Sensor', 'Transducer', 'Signal Conditioning', 'ADC & DAQ'],
    answer: ['Physical Input', 'Primary Sensor', 'Transducer', 'Signal Conditioning', 'ADC & DAQ'],
    explain: 'Physical input excites the primary sensor, which drives the transducer, conditioning stage, and ADC/DAQ.',
    difficulty: 1
  },
  {
    id: 'q-3.1-5',
    topic: '3.1',
    obj: 'O1',
    type: 'tf',
    prompt: 'True or False: High precision (tight repeatability) automatically guarantees high measurement accuracy.',
    answer: false,
    explain: 'False. A sensor can be very precise (repeatable) yet inaccurate if it has a systematic zero or calibration bias.',
    difficulty: 1
  },
  {
    id: 'q-3.6-1',
    topic: '3.6',
    obj: 'O1',
    type: 'num',
    prompt: 'An ultrasonic sensor measures an echo round-trip time of 12.0 ms at 20 °C air temperature. Find target distance (m).',
    answer: round2(ultrasonicDistance(0.012, 20)),
    tol: 0.03,
    unit: 'm',
    explain: 'c = 331.3·√(1 + 20/273.15) = 343.21 m/s. Distance d = c·t / 2 = 343.21 × 0.012 / 2 = 2.06 m.',
    hint: 'Remember the pulse travels round-trip (divide by 2).',
    difficulty: 2
  },
  {
    id: 'q-3.6-2',
    topic: '3.6',
    obj: 'O1',
    type: 'num',
    prompt: 'A laser triangulation sensor has focal length f = 50 mm, baseline b = 120 mm, and spot offset x = 4.0 mm. Find distance d (m).',
    answer: round2(triangulationDistance(0.05, 0.12, 0.004)),
    tol: 0.03,
    unit: 'm',
    explain: 'd = (f · b) / x = (0.050 × 0.120) / 0.004 = 1.50 m.',
    difficulty: 2
  },
  {
    id: 'q-3.6-3',
    topic: '3.6',
    obj: 'O1',
    type: 'num',
    prompt: 'An optical encoder rated at 60 PPR outputs a pulse frequency of 1800 Hz. Find shaft speed (RPM).',
    answer: round2(tachometerRpm(1800, 60)),
    tol: 1,
    unit: 'RPM',
    explain: 'N = 60 · f / PPR = 60 × 1800 / 60 = 1800 RPM.',
    difficulty: 1
  },
  {
    id: 'q-3.6-4',
    topic: '3.6',
    obj: 'O1',
    type: 'label',
    figureId: 'distance_speed',
    prompt: 'Click the numbered part in Figure 3.6 representing the CMOS linear array measuring laser spot offset x:',
    options: ['1', '2', '3', '4', '5'],
    answer: '5',
    explain: 'Part 5 is the CMOS linear array detector capturing reflected spot displacement x.',
    difficulty: 1
  },

  // ==================== O2: 3.2 FORCE, STRAIN GAUGE, MULTI-AXIS, TORQUE (11 QUESTIONS) ====================
  {
    id: 'q-3.2.2-1',
    topic: '3.2.2',
    obj: 'O2',
    type: 'num',
    prompt: 'Quarter bridge, GF = 2.1, Vex = 5.0 V, gain G = 1, measured Vo = 1.05 mV. Find strain (in με).',
    answer: round2(strainFromBridge(0.00105, 5.0, 2.1, 1, 'quarter') * 1e6),
    tol: 2,
    unit: 'με',
    explain: 'ε = 4·Vo / (GF·Vex·G) = 4 × 1.05e-3 / (2.1 × 5) = 400 × 10^-6 = 400 με.',
    hint: 'For a quarter bridge, multiplier factor k = 4.',
    difficulty: 2
  },
  {
    id: 'q-3.2.2-2',
    topic: '3.2.2',
    obj: 'O2',
    type: 'num',
    prompt: 'Half bridge (2 active gauges), GF = 2.0, Vex = 10 V, G = 100, amplified Vo = 0.50 V. Find strain (in με).',
    answer: round2(strainFromBridge(0.5, 10.0, 2.0, 100, 'half') * 1e6),
    tol: 2,
    unit: 'με',
    explain: 'Remove gain first: V_bridge = 0.50 / 100 = 5 mV. Half bridge: ε = 2·V_bridge/(GF·Vex) = 500 με.',
    difficulty: 2
  },
  {
    id: 'q-3.2.2-3',
    topic: '3.2.2',
    obj: 'O2',
    type: 'num',
    prompt: 'A steel cantilever (E = 200 GPa, b = 20 mm, h = 5 mm, L = 0.25 m) reads 500 με from a strain bridge. Find tip force F (N).',
    answer: round2(cantileverForceFromStrain(500e-6, 200e9, 0.02, 0.005, 0.25)),
    tol: 0.5,
    unit: 'N',
    explain: 'F = ε·E·b·h² / (6L) = (500e-6 × 200e9 × 0.02 × 0.005²) / (6 × 0.25) = 33.33 N.',
    difficulty: 3
  },
  {
    id: 'q-3.2.2-4',
    topic: '3.2.2',
    obj: 'O2',
    type: 'label',
    figureId: 'strain_gauge_foil',
    prompt: 'Click the numbered part on the Strain Gauge Construction SVG corresponding to the Sensing Foil Grid:',
    options: ['1', '2', '3', '4', '5'],
    answer: '2',
    explain: 'Part 2 is the Constantan/Karma metallic foil grid etched along the active gauge length Lg.',
    difficulty: 1
  },
  {
    id: 'q-3.2.2-5',
    topic: '3.2.2',
    obj: 'O2',
    type: 'mcq',
    prompt: 'How does an adjacent-arm dummy strain gauge cancel ambient temperature drift ΔR_T?',
    options: [
      'It is bonded in compression opposite to the active gauge',
      'It sits unstrained on identical material at the same temperature in the adjacent bridge leg',
      'It heats the bridge to constant 100 °C',
      'It doubles the excitation voltage Vex'
    ],
    answer: 'It sits unstrained on identical material at the same temperature in the adjacent bridge leg',
    explain: 'Adjacent bridge arms subtract resistances (R1/R2), so equal thermal shifts ΔR_T cancel completely.',
    difficulty: 1
  },
  {
    id: 'q-3.2.1-1',
    topic: '3.2.1',
    obj: 'O2',
    type: 'num',
    prompt: 'A 100 kg load cell rated at 2.0 mV/V with Vex = 5.0 V outputs 4.0 mV (before gain). Find applied mass (kg).',
    answer: round2(loadCellForceFromVoltage(0.004, 5.0, 2.0, 100, 1)),
    tol: 0.5,
    unit: 'kg',
    explain: 'Full scale output V_FS = 5 V × 2 mV/V = 10 mV. Load = (4.0 / 10.0) × 100 kg = 40.0 kg.',
    difficulty: 2
  },
  {
    id: 'q-3.2.1-2',
    topic: '3.2.1',
    obj: 'O2',
    type: 'mcq',
    prompt: 'Why are shear-beam load cells preferred over simple bending beams on platform scales?',
    options: [
      'They do not need a Wheatstone bridge',
      'Shear stress at the neutral axis is insensitive to shifting load placement',
      'They operate without adhesives',
      'They have higher thermal drift'
    ],
    answer: 'Shear stress at the neutral axis is insensitive to shifting load placement',
    explain: 'Measuring 45° principal shear makes output independent of exact point-of-load offset.',
    difficulty: 2
  },
  {
    id: 'q-3.2.3-1',
    topic: '3.2.3',
    obj: 'O2',
    type: 'num',
    prompt: 'Given 2×2 matrix row [200, -25] N/V and bridge voltages V1 = 0.50 V, V2 = 0.20 V, compute decoupled force Fx (N).',
    answer: round2(solveMultiAxis2x2([[200, -25], [-4, 15]], [0.5, 0.2])[0]),
    tol: 0.5,
    unit: 'N',
    explain: 'Fx = 200(0.50) − 25(0.20) = 100 − 5 = 95.0 N.',
    difficulty: 2
  },
  {
    id: 'q-3.2.3-2',
    topic: '3.2.3',
    obj: 'O2',
    type: 'tf',
    prompt: 'True or False: Off-diagonal terms C_ij in a 6×6 F/T calibration matrix exist to remove mechanical crosstalk between axes.',
    answer: true,
    explain: 'True. Off-diagonal terms mathematically subtract coupled strains induced by orthogonal loads.',
    difficulty: 1
  },
  {
    id: 'q-3.2.4-1',
    topic: '3.2.4',
    obj: 'O2',
    type: 'num',
    prompt: 'A 40 mm steel shaft (E=200 GPa, ν=0.3) with a 45° full bridge (GF=2.0, Vex=5 V) outputs Vo = 4.0 mV. Find torque T (N·m).',
    answer: round2(torqueFromStrain(strainFromBridge(0.004, 5.0, 2.0, 1, 'full'), 200e9, 0.04, 0.3)),
    tol: 5,
    unit: 'N·m',
    explain: 'ε45 = 4e-3 / (2×5) = 400 με. T = ε·E·π·d³ / (16(1+ν)) = 773.3 N·m.',
    difficulty: 3
  },
  {
    id: 'q-3.2.4-2',
    topic: '3.2.4',
    obj: 'O2',
    type: 'num',
    prompt: 'Using T = 500 N·m at 1500 RPM, calculate transmitted shaft power (in kW).',
    answer: round2(shaftPower(500, 1500) / 1000),
    tol: 0.5,
    unit: 'kW',
    explain: 'P = 2πNT / 60 = 2π(1500)(500)/60 = 78.54 kW.',
    difficulty: 2
  },

  // ==================== O3: 3.3.2 PRESSURE, 3.3.1 FLOW, 3.3.4 FLUID POWER (9 QUESTIONS) ====================
  {
    id: 'q-3.3.2-1',
    topic: '3.3.2',
    obj: 'O3',
    type: 'num',
    prompt: 'A 4–20 mA pressure transmitter (0–800 kPa) drops 2.50 V across a 250 Ω shunt resistor. Find pressure (kPa).',
    answer: round2(currentLoopPressure(shuntCurrentMa(2.5, 250), 0, 800)),
    tol: 2,
    unit: 'kPa',
    explain: 'I = 2.50 V / 250 Ω = 10.0 mA. P = ((10 − 4)/16) × 800 = 300.0 kPa.',
    difficulty: 2
  },
  {
    id: 'q-3.3.2-2',
    topic: '3.3.2',
    obj: 'O3',
    type: 'num',
    prompt: 'A ratiometric 10–90% sensor (Vs = 5.0 V, P_FS = 200 kPa) outputs Vout = 3.70 V. Find pressure (kPa).',
    answer: round2(ratiometricPressure(3.7, 5.0, 200)),
    tol: 1,
    unit: 'kPa',
    explain: 'P = ((3.7/5.0 − 0.1)/0.8) × 200 = ((0.74 − 0.1)/0.8) × 200 = 160.0 kPa.',
    difficulty: 2
  },
  {
    id: 'q-3.3.2-3',
    topic: '3.3.2',
    obj: 'O3',
    type: 'label',
    figureId: 'manometer_bourdon',
    prompt: 'Click the part number identifying the C-type Bourdon tube that uncurls elastically under pressure:',
    options: ['1', '2', '3', '4', '5'],
    answer: '2',
    explain: 'Part 2 is the elliptical C-shaped Bourdon tube.',
    difficulty: 1
  },
  {
    id: 'q-3.3.1-1',
    topic: '3.3.1',
    obj: 'O3',
    type: 'num',
    prompt: 'A Pitot-static probe measures ΔP = 1450 Pa in air of ρ = 1.225 kg/m³ (Cp = 1.0). Find airspeed (m/s).',
    answer: round2(pitotSpeed(1450, 1.225, 1.0)),
    tol: 0.4,
    unit: 'm/s',
    explain: 'v = √(2·ΔP / ρ) = √(2900 / 1.225) = 48.66 m/s.',
    difficulty: 2
  },
  {
    id: 'q-3.3.1-2',
    topic: '3.3.1',
    obj: 'O3',
    type: 'num',
    prompt: 'A Venturi meter (D1=100 mm, d2=50 mm, Cd=0.98) passes water (ρ=1000 kg/m³) at ΔP = 20,000 Pa. Find flow Q (L/s).',
    answer: round2(venturiFlow(20000, 1000, 0.05, 0.1, 0.98) * 1000),
    tol: 0.3,
    unit: 'L/s',
    explain: 'β = 0.5, A2 = 1.9635e-3 m², Q = 0.98·A2·√(40/(1 − 0.0625)) = 12.56 L/s.',
    difficulty: 3
  },
  {
    id: 'q-3.3.1-3',
    topic: '3.3.1',
    obj: 'O3',
    type: 'mcq',
    prompt: 'Why does a differential-pressure flow transmitter require a square-root extractor?',
    options: [
      'Flow rate Q is proportional to √ΔP, not linearly to ΔP',
      'Venturi tubes reverse flow polarity',
      '4–20 mA loops cannot transmit linear signals',
      'Density depends on square root of temperature'
    ],
    answer: 'Flow rate Q is proportional to √ΔP, not linearly to ΔP',
    explain: 'Bernoulli relates velocity squared to pressure drop, so Q ∝ √ΔP.',
    difficulty: 1
  },
  {
    id: 'q-3.3.1-4',
    topic: '3.3.1',
    obj: 'O3',
    type: 'match',
    prompt: 'Match each flow meter to its physical operating principle:',
    pairs: [
      { left: 'Electromagnetic', right: 'Faraday law V = B·D·v' },
      { left: 'Hot-wire', right: 'King’s law convective cooling' },
      { left: 'Turbine', right: 'Rotor pulse frequency Q = f/K' },
      { left: 'Pitot-static', right: 'Stagnation vs static ΔP' }
    ],
    answer: {
      Electromagnetic: 'Faraday law V = B·D·v',
      'Hot-wire': 'King’s law convective cooling',
      Turbine: 'Rotor pulse frequency Q = f/K',
      'Pitot-static': 'Stagnation vs static ΔP'
    },
    explain: 'Each flow meter exploits a distinct physical transduction mechanism.',
    difficulty: 2
  },
  {
    id: 'q-3.3.4-1',
    topic: '3.3.4',
    obj: 'O3',
    type: 'tf',
    prompt: 'True or False: Hydraulic systems achieve much higher force density and stiffness than pneumatic systems because hydraulic oil is nearly incompressible.',
    answer: true,
    explain: 'True. Hydraulics operate at 150–350+ bar with incompressible oil, whereas pneumatics use compressible air at ~6–10 bar.',
    difficulty: 1
  },
  {
    id: 'q-3.3.4-2',
    topic: '3.3.4',
    obj: 'O3',
    type: 'order',
    prompt: 'Order the hydraulic actuator working sequence from intake to cylinder thrust:',
    options: ['Tank & Suction Filter', 'Hydraulic Pump', 'Relief & Pressure Sensor', '4/3 DCV Valve', 'Cylinder Extension'],
    answer: ['Tank & Suction Filter', 'Hydraulic Pump', 'Relief & Pressure Sensor', '4/3 DCV Valve', 'Cylinder Extension'],
    explain: 'Oil flows from tank filter → pump → relief/pressure branch → DCV → actuator cylinder.',
    difficulty: 1
  },

  // ==================== O4: 3.3.3 FLOW VISUALIZATION (8 QUESTIONS) ====================
  {
    id: 'q-3.3.3-1',
    topic: '3.3.3',
    obj: 'O4',
    type: 'num',
    prompt: 'In a PIV experiment (M = 0.5, Δt = 50 μs), cross-correlation detects a peak shift Δx = 0.60 mm. Find flow velocity (m/s).',
    answer: round2(pivVelocity(0.0006, 0.5, 50e-6)),
    tol: 0.3,
    unit: 'm/s',
    explain: 'u = Δx / (M · Δt) = 0.0006 / (0.5 × 50e-6) = 24.0 m/s.',
    difficulty: 2
  },
  {
    id: 'q-3.3.3-2',
    topic: '3.3.3',
    obj: 'O4',
    type: 'order',
    prompt: 'Order the PIV measurement workflow from seeding to velocity vectors:',
    options: ['Seed Flow (St < 0.1)', 'Double-Pulse Laser Sheet', 'Capture Frame Pair', 'Cross-Correlate Windows', 'Velocity Vector Field'],
    answer: ['Seed Flow (St < 0.1)', 'Double-Pulse Laser Sheet', 'Capture Frame Pair', 'Cross-Correlate Windows', 'Velocity Vector Field'],
    explain: 'Seeded particles are double-illuminated, captured in two frames, cross-correlated, and scaled into vectors.',
    difficulty: 1
  },
  {
    id: 'q-3.3.3-3',
    topic: '3.3.3',
    obj: 'O4',
    type: 'mcq',
    prompt: 'For faithful flow tracing in PIV, the tracer particle Stokes number St should satisfy:',
    options: ['St > 10', 'St ≈ 1.0', 'St < 0.1', 'St has no effect'],
    answer: 'St < 0.1',
    explain: 'When St < 0.1, particle relaxation time is much shorter than flow time scale, minimizing slip lag.',
    difficulty: 1
  },
  {
    id: 'q-3.3.3-4',
    topic: '3.3.3',
    obj: 'O4',
    type: 'mcq',
    prompt: 'What physical quantity does Z-type Schlieren imaging directly visualize via knife-edge cutoff?',
    options: [
      'Direct velocity vector u(x,y)',
      'First spatial gradient of refractive index / density (∂ρ/∂y)',
      'Fluid viscosity μ',
      'Wall shear stress'
    ],
    answer: 'First spatial gradient of refractive index / density (∂ρ/∂y)',
    explain: 'By Gladstone–Dale (n − 1 = Kρ), ray deflection ε integrates ∂n/∂y across the test beam.',
    difficulty: 2
  },
  {
    id: 'q-3.3.3-5',
    topic: '3.3.3',
    obj: 'O4',
    type: 'label',
    figureId: 'schlieren_bos',
    prompt: 'Click the part number in the Schlieren figure indicating the Knife Edge placed at the focal point:',
    options: ['1', '2', '3', '4', '5'],
    answer: '4',
    explain: 'Part 4 is the knife edge blocking half the focused light spot to convert ray deflection into brightness contrast.',
    difficulty: 1
  },
  {
    id: 'q-3.3.3-6',
    topic: '3.3.3',
    obj: 'O4',
    type: 'tf',
    prompt: 'True or False: Background Oriented Schlieren (BOS) requires precision parabolic mirrors and a knife edge.',
    answer: false,
    explain: 'False. BOS uses only a camera, test volume, and random dot backdrop pattern—making it low-cost and scalable.',
    difficulty: 1
  },
  {
    id: 'q-3.3.3-7',
    topic: '3.3.3',
    obj: 'O4',
    type: 'mcq',
    prompt: 'What is the rule-of-thumb maximum particle displacement relative to interrogation window size in PIV?',
    options: ['100% of window', '1/2 of window', '1/4 of window', '4× window size'],
    answer: '1/4 of window',
    explain: 'Keeping displacement ≤ 1/4 of interrogation window size prevents in-plane loss of particle pairs.',
    difficulty: 2
  },
  {
    id: 'q-3.3.3-8',
    topic: '3.3.3',
    obj: 'O4',
    type: 'match',
    prompt: 'Match each optical technique to its hardware hallmark:',
    pairs: [
      { left: 'PIV', right: 'Double-pulsed Nd:YAG laser + seeding' },
      { left: 'Schlieren', right: 'Parabolic mirrors + focal knife edge' },
      { left: 'BOS', right: 'Camera + random dot backdrop' }
    ],
    answer: {
      PIV: 'Double-pulsed Nd:YAG laser + seeding',
      Schlieren: 'Parabolic mirrors + focal knife edge',
      BOS: 'Camera + random dot backdrop'
    },
    explain: 'Each flow visualization method uses distinct optical hardware.',
    difficulty: 1
  },

  // ==================== O5: 3.4 THERMAL, 3.5 PYROMETRY, 3.7 VIBRATION (10 QUESTIONS) ====================
  {
    id: 'q-3.4-1',
    topic: '3.4',
    obj: 'O5',
    type: 'num',
    prompt: 'A Pt100 RTD divider (Vs = 5.0 V, Rref = 100 Ω) outputs Vo = 2.90 V. Compute temperature (°C) using Callendar–Van Dusen.',
    answer: round2(rtdTemp(rtdResistanceFromDivider(2.9, 5.0, 100), 100)),
    tol: 1.0,
    unit: '°C',
    explain: 'R = 100×2.9/(5−2.9) = 138.10 Ω. Solving Callendar–Van Dusen gives T = 98.9 °C.',
    hint: 'First solve R = Rref * Vo / (Vs - Vo), then quadratic RTD equation.',
    difficulty: 3
  },
  {
    id: 'q-3.4-2',
    topic: '3.4',
    obj: 'O5',
    type: 'num',
    prompt: 'A Type K thermocouple (S = 41.2 μV/°C) measures 16.48 mV with cold-junction Tref = 24.0 °C (G = 1). Find hot junction temp (°C).',
    answer: round2(thermocoupleTempLinear(0.01648, 1, 41.2e-6, 24)),
    tol: 1.0,
    unit: '°C',
    explain: 'ΔT = 16.48 mV / 41.2 μV/°C = 400.0 °C. Add CJC: T_hot = 400 + 24 = 424.0 °C.',
    difficulty: 2
  },
  {
    id: 'q-3.4-3',
    topic: '3.4',
    obj: 'O5',
    type: 'mcq',
    prompt: 'Why is a 3-wire bridge preferred over a 2-wire connection for industrial Pt100 RTDs?',
    options: [
      'It boosts Seebeck EMF',
      'Matched lead resistances enter opposite bridge arms and cancel cable temperature drift',
      'It eliminates the need for ADC conversion',
      'It converts platinum to an NTC thermistor'
    ],
    answer: 'Matched lead resistances enter opposite bridge arms and cancel cable temperature drift',
    explain: 'Two matched lead wires in adjacent/opposite bridge arms balance out RL1 − RL2 = 0.',
    difficulty: 1
  },
  {
    id: 'q-3.5-1',
    topic: '3.5',
    obj: 'O5',
    type: 'num',
    prompt: 'Using Wien’s displacement law, compute peak emission wavelength λ_max (in μm) for a furnace at T = 1500 K.',
    answer: round2(wienPeakUm(1500)),
    tol: 0.05,
    unit: 'μm',
    explain: 'λ_max = 2898 / 1500 = 1.93 μm (near infrared).',
    difficulty: 1
  },
  {
    id: 'q-3.5-2',
    topic: '3.5',
    obj: 'O5',
    type: 'num',
    prompt: 'An IR detector (k = σ, Tamb = 300 K) calibrated at ε = 0.90 receives net flux from an 1100 K blackbody-corrected target (V = σ·0.90·(1100⁴ − 300⁴)). If dial ε = 0.90, recover T_obj (K).',
    answer: round2(pyrometerTempK(stefanBoltzmannFlux(0.9, 1100) - stefanBoltzmannFlux(0.9, 300), SIGMA_SB, 0.9, 300)),
    tol: 2,
    unit: 'K',
    explain: 'T_obj = (V/(k·ε) + Tamb⁴)^(1/4) = 1100.0 K.',
    difficulty: 2
  },
  {
    id: 'q-3.5-3',
    topic: '3.5',
    obj: 'O5',
    type: 'mcq',
    prompt: 'How does a two-color ratio pyrometer overcome unknown or drifting surface emissivity?',
    options: [
      'It physically polishes the metal',
      'It divides radiance signals at two wavelengths so emissivity ε cancels out',
      'It increases target temperature',
      'It switches to ultrasonic ToF'
    ],
    answer: 'It divides radiance signals at two wavelengths so emissivity ε cancels out',
    explain: 'For graybodies (ε1 ≈ ε2), the ratio V(λ1)/V(λ2) depends only on temperature.',
    difficulty: 2
  },
  {
    id: 'q-3.7-1',
    topic: '3.7',
    obj: 'O5',
    type: 'num',
    prompt: 'An IEPE accelerometer (S = 100 mV/g) outputs 250 mV peak at f = 50 Hz. Find vibration acceleration in g.',
    answer: round2(accelFromVoltage(250, 100)),
    tol: 0.05,
    unit: 'g',
    explain: 'a = V_out / S = 250 mV / (100 mV/g) = 2.50 g (24.53 m/s²).',
    difficulty: 1
  },
  {
    id: 'q-3.7-2',
    topic: '3.7',
    obj: 'O5',
    type: 'num',
    prompt: 'From the same signal (250 mV, 100 mV/g, 50 Hz), compute peak vibration velocity (in mm/s).',
    answer: round2(vibrationKinematicsFromVoltage(250, 100, 50).v_mms),
    tol: 1.0,
    unit: 'mm/s',
    explain: 'a = 2.5 × 9.81 = 24.525 m/s². ω = 2π(50) = 314.16 rad/s. v = a/ω = 0.07807 m/s = 78.07 mm/s.',
    difficulty: 3
  },
  {
    id: 'q-3.7-3',
    topic: '3.7',
    obj: 'O5',
    type: 'label',
    figureId: 'piezo_accelerometer',
    prompt: 'Click the part number representing the Seismic Mass m that applies inertial force to the crystal:',
    options: ['1', '2', '3', '4', '5'],
    answer: '4',
    explain: 'Part 4 is the seismic mass m; base acceleration causes F = m·a compression on crystal 3.',
    difficulty: 1
  },
  {
    id: 'q-3.7-4',
    topic: '3.7',
    obj: 'O5',
    type: 'tf',
    prompt: 'True or False: A piezoelectric accelerometer works reliably down to 0 Hz (steady static gravity tilt).',
    answer: false,
    explain: 'False. Piezoelectric charge leaks off through insulation/input resistance; MEMS capacitive accelerometers handle 0 Hz DC.',
    difficulty: 1
  }
];

export function getQuizQuestions(quizId: string): Q[] {
  if (quizId === 'quiz-unit4') {
    // Stratified 20 questions (4 per objective O1..O5)
    const objs = ['O1', 'O2', 'O3', 'O4', 'O5'] as const;
    const picked: Q[] = [];
    for (const o of objs) {
      picked.push(...QUIZ_BANK.filter((q) => q.obj === o).slice(0, 4));
    }
    return picked.slice(0, 20);
  }

  const topicKey = quizId.replace('quiz-', '');
  const exact = QUIZ_BANK.filter((q) => q.topic === topicKey);
  if (exact.length >= 5) return exact.slice(0, 5);

  // Pad to 5 questions using sibling questions from the same objective
  const targetObj = exact[0]?.obj || 'O1';
  const extras = QUIZ_BANK.filter((q) => q.topic !== topicKey && q.obj === targetObj);
  return [...exact, ...extras].slice(0, 5);
}
