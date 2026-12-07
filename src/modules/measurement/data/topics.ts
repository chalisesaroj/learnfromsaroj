import { TopicInfo } from '../types';

export const MEASUREMENT_TOPICS: TopicInfo[] = [
  {
    id: '3.1',
    parentTopic: '3.1',
    title: 'Sensors and Transducers',
    objectives: ['O1'],
    quizId: 'quiz-3.1'
  },
  {
    id: '3.2.1',
    parentTopic: '3.2',
    title: 'Load Cells (Force Measurement)',
    objectives: ['O2'],
    quizId: 'quiz-3.2.1'
  },
  {
    id: '3.2.2',
    parentTopic: '3.2',
    title: 'Strain Gauge & Bridge Circuits',
    objectives: ['O2'],
    quizId: 'quiz-3.2.2'
  },
  {
    id: '3.2.3',
    parentTopic: '3.2',
    title: 'Multi-Axis Force & Moment (6-DOF)',
    objectives: ['O2'],
    quizId: 'quiz-3.2.3'
  },
  {
    id: '3.2.4',
    parentTopic: '3.2',
    title: 'Torque Measurement Systems',
    objectives: ['O2'],
    quizId: 'quiz-3.2.4'
  },
  {
    id: '3.3.2',
    parentTopic: '3.3',
    title: 'Pressure Measurement (Manometers, Bourdon & MEMS)',
    objectives: ['O3'],
    quizId: 'quiz-3.3.2'
  },
  {
    id: '3.3.1',
    parentTopic: '3.3',
    title: 'Flow Meters & Pitot Probes',
    objectives: ['O3'],
    quizId: 'quiz-3.3.1'
  },
  {
    id: '3.3.3',
    parentTopic: '3.3',
    title: 'Flow Visualization (PIV, Schlieren, BOS)',
    objectives: ['O4'],
    quizId: 'quiz-3.3.3'
  },
  {
    id: '3.3.4',
    parentTopic: '3.3',
    title: 'Hydraulic and Pneumatic Systems',
    objectives: ['O3'],
    quizId: 'quiz-3.3.4'
  },
  {
    id: '3.4',
    parentTopic: '3.4',
    title: 'Thermal Measurement (RTD, Thermistor, Thermocouple)',
    objectives: ['O5'],
    quizId: 'quiz-3.4'
  },
  {
    id: '3.5',
    parentTopic: '3.5',
    title: 'Pyrometry and Infrared Measurements',
    objectives: ['O5'],
    quizId: 'quiz-3.5'
  },
  {
    id: '3.6',
    parentTopic: '3.6',
    title: 'Distance and Speed Sensors',
    objectives: ['O1'],
    quizId: 'quiz-3.6'
  },
  {
    id: '3.7',
    parentTopic: '3.7',
    title: 'Vibration Measurement',
    objectives: ['O5'],
    quizId: 'quiz-3.7'
  },
  {
    id: 'matrix',
    parentTopic: 'matrix',
    title: 'Objective Coverage Matrix',
    objectives: ['O1', 'O2', 'O3', 'O4', 'O5'],
    quizId: 'quiz-unit4'
  }
];
