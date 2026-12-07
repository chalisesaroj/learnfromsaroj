/**
 * Pure physics, signal conditioning, and voltage back-calculation library
 * for Unit IV: Measurement Systems (SI units unless stated otherwise).
 */

export const SIGMA_SB = 5.670374419e-8; // W/(m^2 * K^4)
export const SPEED_OF_LIGHT = 2.99792458e8; // m/s
export const GRAVITY = 9.81; // m/s^2
export const RTD_A = 3.9083e-3; // 1/degC (IEC 60751 Pt100)
export const RTD_B = -5.775e-7; // 1/degC^2 (IEC 60751 Pt100, T >= 0 C)

export type BridgeConfig = 'quarter' | 'half' | 'full';

// ==================== ADC & GENERIC CONVERSIONS ====================

/** ADC voltage from raw integer code: V = code * Vref / ((2^N - 1) * gain) */
export function voltageFromAdcCode(
  code: number,
  Vref: number,
  bits: number,
  gain = 1
): number {
  const maxCode = Math.pow(2, bits) - 1;
  if (maxCode <= 0 || gain === 0) return 0;
  return (code * Vref) / (maxCode * gain);
}

/** ADC quantization step size: LSB = Vref / 2^N */
export function adcLsb(Vref: number, bits: number): number {
  return Vref / Math.pow(2, bits);
}

/** Generic linear sensor back-calculation: x = (Vout - V0) / S */
export function genericPhysicalFromVoltage(
  Vout: number,
  V0: number,
  S: number
): number {
  if (S === 0) return 0;
  return (Vout - V0) / S;
}

/** First-order sensor step response: y(t) = y_inf * (1 - exp(-t/tau)) */
export function firstOrderStepResponse(
  yInf: number,
  t: number,
  tau: number
): number {
  if (tau <= 0) return yInf;
  return yInf * (1 - Math.exp(-t / tau));
}

// ==================== 3.2 FORCE, MOMENT & TORQUE ====================

/** Load cell force back-calculation from voltage (mV/V rated sensitivity) */
export function loadCellForceFromVoltage(
  Vout: number,
  Vex: number,
  sensitivityMvPerV: number,
  Fcapacity: number,
  gain = 1
): number {
  const S_VperV = sensitivityMvPerV * 1e-3;
  const denom = gain * Vex * S_VperV;
  if (denom === 0) return 0;
  return (Vout / denom) * Fcapacity;
}

/** Two-point linear calibration from ADC counts */
export function twoPointCalForce(
  code: number,
  F1: number,
  code1: number,
  F2: number,
  code2: number
): number {
  if (code2 === code1) return F1;
  const m = (F2 - F1) / (code2 - code1);
  return F1 + m * (code - code1);
}

/**
 * Mechanical strain (dimensionless) from Wheatstone bridge output voltage.
 * Quarter bridge (1 active): epsilon = 4 * Vo / (GF * Vex * gain)
 * Half bridge (2 active):    epsilon = 2 * Vo / (GF * Vex * gain)
 * Full bridge (4 active):    epsilon =     Vo / (GF * Vex * gain)
 */
export function strainFromBridge(
  Vo: number,
  Vex: number,
  GF: number,
  gain = 1,
  config: BridgeConfig = 'quarter'
): number {
  const factor = config === 'quarter' ? 4 : config === 'half' ? 2 : 1;
  const denom = GF * Vex * gain;
  if (denom === 0) return 0;
  return (factor * Vo) / denom;
}

/** Uniaxial Hooke's law: sigma = E * epsilon (Pa) */
export function stressFromStrain(epsilon: number, E: number): number {
  return E * epsilon;
}

/** Axial force from strain: F = epsilon * E * A (N) */
export function axialForceFromStrain(
  epsilon: number,
  E: number,
  area: number
): number {
  return epsilon * E * area;
}

/** Cantilever bending force at distance L from gauge: F = epsilon * E * b * h^2 / (6L) (N) */
export function cantileverForceFromStrain(
  epsilon: number,
  E: number,
  b: number,
  h: number,
  L: number
): number {
  if (L === 0) return 0;
  return (epsilon * E * b * h * h) / (6 * L);
}

/** 2x2 simplified multi-axis calibration matrix inversion: {F, M} = [C] * {V1, V2} */
export function solveMultiAxis2x2(
  C: [[number, number], [number, number]],
  V: [number, number]
): [number, number] {
  return [
    C[0][0] * V[0] + C[0][1] * V[1],
    C[1][0] * V[0] + C[1][1] * V[1]
  ];
}

/** Solid circular shaft torque from 45-degree principal strain: T = epsilon * E * pi * d^3 / (16 * (1 + nu)) (N*m) */
export function torqueFromStrain(
  epsilon45: number,
  E: number,
  d: number,
  nu: number
): number {
  return (epsilon45 * E * Math.PI * Math.pow(d, 3)) / (16 * (1 + nu));
}

/** Mechanical shaft power: P = T * omega = 2 * pi * N * T / 60 (W) */
export function shaftPower(T: number, rpm: number): number {
  return (2 * Math.PI * rpm * T) / 60;
}

// ==================== 3.3 PRESSURE & FLOW ====================

/** Hydrostatic pressure: P = rho * g * h (Pa) */
export function hydrostaticPressure(
  rho: number,
  h: number,
  g = GRAVITY
): number {
  return rho * g * h;
}

/** Vertical head from inclined manometer slant length L and angle theta (deg) */
export function inclinedManometerHead(L: number, thetaDeg: number): number {
  return L * Math.sin((thetaDeg * Math.PI) / 180);
}

/** Ratiometric pressure sensor (10%-90% span): P = ((Vout / Vs - 0.1) / 0.8) * P_FS */
export function ratiometricPressure(
  Vout: number,
  Vs: number,
  Pfs: number
): number {
  if (Vs === 0) return 0;
  return ((Vout / Vs - 0.1) / 0.8) * Pfs;
}

/** 4-20 mA industrial current loop pressure: P = Pmin + ((I - 4) / 16) * (Pmax - Pmin) */
export function currentLoopPressure(
  I_mA: number,
  Pmin: number,
  Pmax: number
): number {
  return Pmin + ((I_mA - 4) / 16) * (Pmax - Pmin);
}

/** Shunt resistor voltage to loop current in mA (default 250 Ohm) */
export function shuntCurrentMa(Vshunt: number, Rshunt = 250): number {
  if (Rshunt === 0) return 0;
  return (Vshunt / Rshunt) * 1000;
}

/** Ideal gas air density (kg/m^3) from pressure (Pa) and temperature (C) */
export function airDensityFromTP(P_Pa: number, T_C: number): number {
  return P_Pa / (287.058 * (T_C + 273.15));
}

/** Incompressible Pitot-static velocity: v = Cp * sqrt(2 * dP / rho) (m/s) */
export function pitotSpeed(dP: number, rho: number, Cp = 1.0): number {
  if (rho <= 0 || dP < 0) return 0;
  return Cp * Math.sqrt((2 * dP) / rho);
}

/** Compressible isentropic Mach number from total P0 and static Ps */
export function pitotMach(P0: number, Ps: number, gamma = 1.4): number {
  if (Ps <= 0 || P0 < Ps) return 0;
  return Math.sqrt((2 / (gamma - 1)) * (Math.pow(P0 / Ps, (gamma - 1) / gamma) - 1));
}

/** Venturi / Orifice volumetric flow rate Q (m^3/s) */
export function venturiFlow(
  dP: number,
  rho: number,
  d2: number,
  D1: number,
  Cd = 0.98
): number {
  if (rho <= 0 || dP < 0 || D1 <= 0 || d2 >= D1) return 0;
  const beta = d2 / D1;
  const A2 = (Math.PI * d2 * d2) / 4;
  return Cd * A2 * Math.sqrt((2 * dP) / (rho * (1 - Math.pow(beta, 4))));
}

/** Ultrasonic transit-time velocity: v = (L / (2*cos(theta))) * (t_up - t_down)/(t_up*t_down) */
export function ultrasonicTransitVelocity(
  tUp: number,
  tDown: number,
  L: number,
  thetaDeg: number
): number {
  const cosT = Math.cos((thetaDeg * Math.PI) / 180);
  if (tUp <= 0 || tDown <= 0 || cosT === 0) return 0;
  return (L / (2 * cosT)) * ((tUp - tDown) / (tUp * tDown));
}

/** Hot-wire anemometer inversion (King's law): U = ((E^2 - A)/B)^(1/n) */
export function hotWireSpeed(E: number, A: number, B: number, n: number): number {
  if (B <= 0 || n === 0 || E * E <= A) return 0;
  return Math.pow((E * E - A) / B, 1 / n);
}

/** PIV particle velocity: u = dx / (M * dt) */
export function pivVelocity(dx_m: number, M: number, dt_s: number): number {
  if (M === 0 || dt_s === 0) return 0;
  return dx_m / (M * dt_s);
}

/** PIV Stokes number St = tau_p * U / L, where tau_p = rho_p * d_p^2 / (18 * mu) */
export function pivStokesNumber(
  rho_p: number,
  d_p: number,
  mu: number,
  U: number,
  L: number
): number {
  if (mu <= 0 || L <= 0) return 0;
  const tau_p = (rho_p * d_p * d_p) / (18 * mu);
  return (tau_p * U) / L;
}

/** Hydraulic Pascal force multiplication: F2 = F1 * (A2 / A1) */
export function hydraulicForce(F1: number, A1: number, A2: number): number {
  if (A1 === 0) return 0;
  return F1 * (A2 / A1);
}

/** Hydraulic fluid power: P = p * Q (W) */
export function hydraulicPower(p_Pa: number, Q_m3s: number): number {
  return p_Pa * Q_m3s;
}

// ==================== 3.4 THERMAL MEASUREMENT ====================

/** Pt100 Callendar-Van Dusen forward resistance (T >= 0 C) */
export function rtdResistance(
  T_C: number,
  R0 = 100,
  A = RTD_A,
  B = RTD_B
): number {
  return R0 * (1 + A * T_C + B * T_C * T_C);
}

/** Pt100 Callendar-Van Dusen inverse temperature (deg C) from resistance R */
export function rtdTemp(
  R: number,
  R0 = 100,
  A = RTD_A,
  B = RTD_B
): number {
  const disc = A * A - 4 * B * (1 - R / R0);
  if (disc < 0 || B === 0) return 0;
  return (-A + Math.sqrt(disc)) / (2 * B);
}

/** RTD resistance from voltage divider output: R = Rref * Vo / (Vs - Vo) */
export function rtdResistanceFromDivider(
  Vo: number,
  Vs: number,
  Rref: number
): number {
  if (Vs <= Vo) return 0;
  return (Rref * Vo) / (Vs - Vo);
}

/** NTC Thermistor Beta equation inverse temperature (K) */
export function thermistorTempK(
  R: number,
  R0: number,
  T0_K: number,
  beta: number
): number {
  if (R <= 0 || R0 <= 0 || beta === 0) return T0_K;
  return 1 / (1 / T0_K + (1 / beta) * Math.log(R / R0));
}

/** Thermocouple temperature estimate (deg C) with CJC: T = (Vmeasured/G)/S + Tref */
export function thermocoupleTempLinear(
  Vmeasured_V: number,
  gain: number,
  S_VperC: number,
  Tref_C: number
): number {
  if (gain === 0 || S_VperC === 0) return Tref_C;
  return Vmeasured_V / gain / S_VperC + Tref_C;
}

// ==================== 3.5 PYROMETRY & INFRARED ====================

/** Stefan-Boltzmann radiative flux: q = eps * sigma * T^4 (W/m^2) */
export function stefanBoltzmannFlux(eps: number, T_K: number): number {
  return eps * SIGMA_SB * Math.pow(T_K, 4);
}

/** Wien displacement peak wavelength (micrometers): lambda_max = 2898 / T_K */
export function wienPeakUm(T_K: number): number {
  if (T_K <= 0) return 0;
  return 2898 / T_K;
}

/** Radiation pyrometer back-calculation: T_obj = (V/(k*eps) + T_amb^4)^(1/4) (K) */
export function pyrometerTempK(
  V: number,
  k: number,
  eps: number,
  Tamb_K: number
): number {
  if (k <= 0 || eps <= 0) return Tamb_K;
  const term = V / (k * eps) + Math.pow(Tamb_K, 4);
  return term > 0 ? Math.pow(term, 0.25) : Tamb_K;
}

// ==================== 3.6 DISTANCE & SPEED ====================

/** Speed of sound in dry air (m/s): c = 331.3 * sqrt(1 + T/273.15) */
export function speedOfSoundAir(T_C: number): number {
  return 331.3 * Math.sqrt(Math.max(0, 1 + T_C / 273.15));
}

/** Ultrasonic pulse-echo distance (m): d = c * t / 2 */
export function ultrasonicDistance(echoTime_s: number, T_C = 20): number {
  return (speedOfSoundAir(T_C) * echoTime_s) / 2;
}

/** FMCW Radar range (m): R = c * f_b * T_chirp / (2 * B) */
export function fmcwRadarRange(
  f_beat: number,
  T_chirp: number,
  B_hz: number
): number {
  if (B_hz <= 0) return 0;
  return (SPEED_OF_LIGHT * f_beat * T_chirp) / (2 * B_hz);
}

/** Laser triangulation distance (m): d = f * b / x */
export function triangulationDistance(f_m: number, b_m: number, x_m: number): number {
  if (x_m <= 0) return 0;
  return (f_m * b_m) / x_m;
}

/** Tachometer rotational speed (RPM): N = 60 * f / PPR */
export function tachometerRpm(freq_hz: number, ppr: number): number {
  if (ppr <= 0) return 0;
  return (60 * freq_hz) / ppr;
}

// ==================== 3.7 VIBRATION ====================

/** Acceleration in g from accelerometer output voltage (mV) and sensitivity (mV/g) */
export function accelFromVoltage(mV: number, sensMvPerG: number): number {
  if (sensMvPerG === 0) return 0;
  return mV / sensMvPerG;
}

/** Sinusoidal vibration kinematics from accelerometer mV, sensitivity (mV/g), and frequency (Hz) */
export function vibrationKinematicsFromVoltage(
  mV: number,
  sensMvPerG: number,
  freq_hz: number
): { g: number; a_ms2: number; v_mms: number; x_um: number } {
  const g = accelFromVoltage(mV, sensMvPerG);
  const a_ms2 = g * GRAVITY;
  const omega = 2 * Math.PI * freq_hz;
  if (omega <= 0) {
    return { g, a_ms2, v_mms: 0, x_um: 0 };
  }
  const v_ms = a_ms2 / omega;
  const x_m = a_ms2 / (omega * omega);
  return {
    g,
    a_ms2,
    v_mms: v_ms * 1000,
    x_um: x_m * 1e6
  };
}

/** Seismic transducer magnitude ratio Z/Y = r^2 / sqrt((1-r^2)^2 + (2*zeta*r)^2) */
export function seismicTransmissibility(r: number, zeta: number): number {
  const denom = Math.sqrt(Math.pow(1 - r * r, 2) + Math.pow(2 * zeta * r, 2));
  if (denom === 0) return 0;
  return (r * r) / denom;
}
