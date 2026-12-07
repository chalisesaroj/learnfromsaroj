import { describe, it, expect } from 'vitest';
import {
  voltageFromAdcCode,
  adcLsb,
  genericPhysicalFromVoltage,
  firstOrderStepResponse,
  loadCellForceFromVoltage,
  twoPointCalForce,
  strainFromBridge,
  stressFromStrain,
  axialForceFromStrain,
  cantileverForceFromStrain,
  solveMultiAxis2x2,
  torqueFromStrain,
  shaftPower,
  hydrostaticPressure,
  inclinedManometerHead,
  ratiometricPressure,
  currentLoopPressure,
  shuntCurrentMa,
  airDensityFromTP,
  pitotSpeed,
  pitotMach,
  venturiFlow,
  ultrasonicTransitVelocity,
  hotWireSpeed,
  pivVelocity,
  pivStokesNumber,
  hydraulicForce,
  hydraulicPower,
  rtdResistance,
  rtdTemp,
  rtdResistanceFromDivider,
  thermistorTempK,
  thermocoupleTempLinear,
  stefanBoltzmannFlux,
  wienPeakUm,
  pyrometerTempK,
  speedOfSoundAir,
  ultrasonicDistance,
  fmcwRadarRange,
  triangulationDistance,
  tachometerRpm,
  accelFromVoltage,
  vibrationKinematicsFromVoltage,
  seismicTransmissibility
} from './formulas';

describe('Unit IV measurement formulas library', () => {
  it('computes ADC code to voltage and LSB step', () => {
    expect(voltageFromAdcCode(8388608, 5, 24, 128)).toBeCloseTo(0.01953125, 6);
    expect(adcLsb(5, 12)).toBeCloseTo(5 / 4096, 8);
  });

  it('computes generic linear sensor and 1st-order response', () => {
    expect(genericPhysicalFromVoltage(2.5, 0.5, 0.02)).toBeCloseTo(100, 6);
    expect(firstOrderStepResponse(100, 1, 1)).toBeCloseTo(63.212, 2);
  });

  it('computes load cell force and two-point calibration', () => {
    expect(loadCellForceFromVoltage(0.005, 5, 2, 100, 1)).toBeCloseTo(50, 6);
    expect(twoPointCalForce(1500, 0, 500, 100, 2500)).toBeCloseTo(50, 6);
  });

  it('computes strain gauge bridge and geometry forces', () => {
    const eps = strainFromBridge(0.00105, 5, 2.1, 1, 'quarter');
    expect(eps).toBeCloseTo(400e-6, 9);
    expect(stressFromStrain(400e-6, 200e9)).toBeCloseTo(80e6, 2);
    expect(axialForceFromStrain(500e-6, 200e9, 1e-4)).toBeCloseTo(10000, 3);
    expect(cantileverForceFromStrain(500e-6, 200e9, 0.02, 0.005, 0.25)).toBeCloseTo(33.333, 2);
  });

  it('solves 2x2 multi-axis decoupling and torque shaft power', () => {
    expect(solveMultiAxis2x2([[100, -10], [2, 50]], [0.5, 0.2])).toEqual([48, 11]);
    const T = torqueFromStrain(400e-6, 200e9, 0.04, 0.3);
    expect(T).toBeCloseTo(773.315, 2);
    expect(shaftPower(T, 1500)).toBeCloseTo(121472.05, 1);
  });

  it('computes hydrostatic pressure, inclined manometer, ratiometric and 4-20mA loops', () => {
    expect(hydrostaticPressure(1000, 2)).toBeCloseTo(19620, 4);
    expect(inclinedManometerHead(0.1, 30)).toBeCloseTo(0.05, 6);
    expect(ratiometricPressure(2.5, 5.0, 100)).toBeCloseTo(50, 6);
    expect(shuntCurrentMa(3.0, 250)).toBeCloseTo(12, 6);
    expect(currentLoopPressure(12, 0, 10)).toBeCloseTo(5, 6);
  });

  it('computes Pitot, Mach, Venturi, ultrasonic transit, hot-wire, PIV and fluid power', () => {
    expect(airDensityFromTP(101325, 15)).toBeCloseTo(1.225, 3);
    expect(pitotSpeed(1450, 1.225, 0.99)).toBeCloseTo(48.17, 2);
    expect(pitotMach(152400, 100000, 1.4)).toBeCloseTo(0.8, 2);
    expect(venturiFlow(20000, 1000, 0.05, 0.1, 0.98)).toBeGreaterThan(0.012);
    expect(ultrasonicTransitVelocity(1.001e-3, 0.999e-3, 0.2, 45)).toBeCloseTo(0.2828, 3);
    expect(hotWireSpeed(3, 4, 2.5, 0.5)).toBeCloseTo(4, 6);
    expect(pivVelocity(0.0005, 0.5, 50e-6)).toBeCloseTo(20, 6);
    expect(pivStokesNumber(1000, 1e-6, 1.8e-5, 20, 0.05)).toBeLessThan(0.01);
    expect(hydraulicForce(100, 0.001, 0.01)).toBeCloseTo(1000, 6);
    expect(hydraulicPower(2e7, 0.001)).toBeCloseTo(20000, 4);
  });

  it('computes RTD, thermistor, thermocouple, and pyrometry inversions', () => {
    const r100 = rtdResistance(100);
    expect(r100).toBeCloseTo(138.51, 2);
    expect(rtdTemp(r100)).toBeCloseTo(100, 3);
    expect(rtdResistanceFromDivider(2.5, 5, 100)).toBeCloseTo(100, 6);
    expect(thermistorTempK(10000, 10000, 298.15, 3950)).toBeCloseTo(298.15, 4);
    expect(thermocoupleTempLinear(0.01648, 1, 41.2e-6, 24)).toBeCloseTo(424, 3);
    expect(stefanBoltzmannFlux(0.9, 1000)).toBeCloseTo(51033.37, 1);
    expect(wienPeakUm(1000)).toBeCloseTo(2.898, 4);
    expect(
      pyrometerTempK(
        stefanBoltzmannFlux(0.85, 1200) - stefanBoltzmannFlux(0.85, 300),
        5.670374419e-8,
        0.85,
        300
      )
    ).toBeCloseTo(1200, 2);
  });

  it('computes ultrasonic ranging, radar, triangulation, tachometer and vibration', () => {
    expect(speedOfSoundAir(20)).toBeCloseTo(343.21, 1);
    expect(ultrasonicDistance(0.01, 20)).toBeCloseTo(1.716, 2);
    expect(fmcwRadarRange(100e3, 1e-3, 150e6)).toBeCloseTo(99.93, 1);
    expect(triangulationDistance(0.05, 0.1, 0.005)).toBeCloseTo(1, 6);
    expect(tachometerRpm(600, 60)).toBeCloseTo(600, 6);
    expect(accelFromVoltage(500, 100)).toBeCloseTo(5, 6);
    const vib = vibrationKinematicsFromVoltage(100, 100, 50);
    expect(vib.a_ms2).toBeCloseTo(9.81, 4);
    expect(seismicTransmissibility(1, 0.5)).toBeCloseTo(1, 6);
  });
});
