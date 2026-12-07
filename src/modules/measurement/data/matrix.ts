import { ObjectiveId, Q, Slide, TopicInfo } from '../types';

export interface MatrixRow {
  topicId: string;
  title: string;
  slideCount: number;
  quizCount: number;
  coverage: Record<ObjectiveId, number>;
}

const OBJECTIVES: ObjectiveId[] = ['O1', 'O2', 'O3', 'O4', 'O5'];

export function buildObjectiveCoverageMatrix(
  topics: TopicInfo[],
  slides: Slide[],
  questions: Q[]
): {
  rows: MatrixRow[];
  totalsByObjective: Record<ObjectiveId, { slides: number; questions: number }>;
} {
  const rows: MatrixRow[] = topics
    .filter((t) => t.id !== 'matrix')
    .map((tp) => {
      const topicSlides = slides.filter((s) => s.topic === tp.id);
      const topicQuestions = questions.filter((q) => q.topic === tp.id);
      const coverage: Record<ObjectiveId, number> = { O1: 0, O2: 0, O3: 0, O4: 0, O5: 0 };

      for (const s of topicSlides) {
        for (const obj of s.objective) {
          coverage[obj] += 1;
        }
      }

      return {
        topicId: tp.id,
        title: tp.title,
        slideCount: topicSlides.length,
        quizCount: topicQuestions.length,
        coverage
      };
    });

  const totalsByObjective: Record<ObjectiveId, { slides: number; questions: number }> = {
    O1: { slides: 0, questions: 0 },
    O2: { slides: 0, questions: 0 },
    O3: { slides: 0, questions: 0 },
    O4: { slides: 0, questions: 0 },
    O5: { slides: 0, questions: 0 }
  };

  for (const obj of OBJECTIVES) {
    totalsByObjective[obj] = {
      slides: slides.filter((s) => s.topic !== 'matrix' && s.objective.includes(obj)).length,
      questions: questions.filter((q) => q.obj === obj).length
    };
  }

  return { rows, totalsByObjective };
}
