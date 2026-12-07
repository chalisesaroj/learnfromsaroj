import { SLIDES_3_1 } from './3.1';
import { SLIDES_3_2 } from './3.2';
import { SLIDES_3_3 } from './3.3';
import { SLIDES_3_4 } from './3.4';
import { SLIDES_3_5 } from './3.5';
import { SLIDES_3_6 } from './3.6';
import { SLIDES_3_7 } from './3.7';
import { Slide } from '../types';

export const MATRIX_SLIDE: Slide = {
  id: 'matrix-1',
  topic: 'matrix',
  title: 'Objective Coverage Matrix (O1–O5)',
  subtitle: 'Auto-generated traceability across Unit IV topics (3.1–3.7) and assessments',
  objective: ['O1', 'O2', 'O3', 'O4', 'O5'],
  blocks: [
    { t: 'matrix' },
    {
      t: 'quizlink',
      quizId: 'quiz-unit4',
      label: 'Launch End-of-Unit Mixed Quiz (20 Questions)'
    }
  ],
  notes: 'Generated directly from slide metadata and quiz question tags so syllabus coverage is provable.'
};

export const ALL_MEASUREMENT_SLIDES: Slide[] = [
  ...SLIDES_3_1,
  ...SLIDES_3_2,
  ...SLIDES_3_3,
  ...SLIDES_3_4,
  ...SLIDES_3_5,
  ...SLIDES_3_6,
  ...SLIDES_3_7,
  MATRIX_SLIDE
];
