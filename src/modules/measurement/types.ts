export type ObjectiveId = 'O1' | 'O2' | 'O3' | 'O4' | 'O5';

export interface ObjectiveDefinition {
  id: ObjectiveId;
  shortLabel: string;
  description: string;
}

export interface ConstructionPart {
  n: number;
  name: string;
  role: string;
}

export interface SequenceStep {
  title: string;
  detail: string;
  signal?: string;
  highlightPart?: number;
}

export interface FormulaVariable {
  sym: string;
  meaning: string;
  unit: string;
}

export interface BackCalcExample {
  given: Record<string, string>;
  result: string;
  sanityCheck?: string;
}

export type Block =
  | { t: 'intuition'; summary: string; analogy: string; takeaway?: string }
  | { t: 'figure'; id: string; caption: string; labels?: string[] }
  | { t: 'construction'; parts: ConstructionPart[] }
  | { t: 'principle'; text: string; law?: string }
  | { t: 'sequence'; steps: SequenceStep[] }
  | { t: 'formula'; title: string; plainMeaning?: string; tex: string; vars: FormulaVariable[]; assumptions?: string }
  | {
      t: 'backcalc';
      title: string;
      plainStory?: string;
      chain: string[];
      tex: string[];
      example: BackCalcExample;
      widget?: string;
      mechanicalOnlyNote?: string;
    }
  | { t: 'compare'; caption?: string; plainMeaning?: string; cols: string[]; rows: string[][] }
  | { t: 'application'; title?: string; items: string[] }
  | { t: 'callout'; kind: 'tip' | 'warn' | 'exam'; text: string }
  | { t: 'widget'; id: string; title?: string }
  | { t: 'quizlink'; quizId: string; label?: string }
  | { t: 'matrix' };

export interface Slide {
  id: string;
  topic: string;
  title: string;
  subtitle?: string;
  objective: ObjectiveId[];
  blocks: Block[];
  notes?: string;
}

export interface TopicInfo {
  id: string;
  parentTopic: string;
  title: string;
  objectives: ObjectiveId[];
  quizId: string;
}

export type QuestionType = 'mcq' | 'num' | 'tf' | 'match' | 'order' | 'label';

export interface MatchPair {
  left: string;
  right: string;
}

export interface Q {
  id: string;
  topic: string;
  obj: ObjectiveId;
  type: QuestionType;
  prompt: string;
  options?: string[];
  pairs?: MatchPair[];
  figureId?: string;
  answer: string | number | boolean | string[] | Record<string, string>;
  tol?: number;
  unit?: string;
  explain: string;
  hint?: string;
  difficulty: 1 | 2 | 3;
}
