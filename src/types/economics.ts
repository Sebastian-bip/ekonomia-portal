export type Track = 'micro' | 'macro';

export type CalloutVariant = 'definition' | 'law' | 'trap' | 'tip' | 'example';

export interface CalloutBlock {
  id?: string;
  variant: CalloutVariant;
  title: string;
  content: string;
  points?: string[];
}

export interface FormulaSymbol {
  symbol: string;
  meaning: string;
}

export interface FormulaBlock {
  id?: string;
  title?: string;
  latex: string;
  plainReading?: string;
  symbols?: FormulaSymbol[];
  note?: string;
}

export interface ComparisonTable {
  caption?: string;
  headers: string[];
  rows: string[][];
  highlightFirstColumn?: boolean;
}

export type GraphType =
  | 'supply-demand'
  | 'elasticity-compare'
  | 'monopoly'
  | 'consumer'
  | 'cost-curves'
  | 'gdp-chart'
  | 'ppf'
  | 'demand-special'
  | 'production'
  | 'market-structures-compare';

export interface GraphEmbed {
  type: GraphType;
  /**
   * Preset identifier understood by the target graph component:
   * - supply-demand: 'sandbox' | 'roz3a-q20' | 'cigars-q3' | 'oranges-q4' | 'football-q5' | 'chocolate-q6' | 'good-a-equilibrium' | 'price-controls'
   * - elasticity-compare: 'riviera-vs-cars' | 'tax-incidence' | 'demand-elasticity'
   * - monopoly: 'q180-dwl' | 'standard' | 'monopoly-vs-competition' | 'kd-vs-monopol-oe-ot'
   * - consumer: 'interactive' | 'income-shift' | 'price-rotation' | 'budget-drawing'
   * - cost-curves: 'interactive' | 'shutdown-point' | 'ot-vs-oe'
   * - gdp-chart: 'both' | 'nominal-vs-real' | 'gdp-components'
   * - ppf: 'bread-machines' | 'shifts' | 'linear-vs-concave'
   * - demand-special: 'atypical' | 'bandwagon-snob' | 'engel'
   * - production: 'short-run'
   * - market-structures-compare: 'kd-vs-monopol'
   */
  preset?: string;
  title?: string;
  caption?: string;
  interactive?: boolean;
}

export interface QuickCheckQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TopicSubsection {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  callouts?: CalloutBlock[];
  formulas?: FormulaBlock[];
  table?: ComparisonTable;
  graph?: GraphEmbed;
}

export interface TopicSection {
  id: string;
  title: string;
  summary?: string;
  paragraphs?: string[];
  bullets?: string[];
  callouts?: CalloutBlock[];
  formulas?: FormulaBlock[];
  table?: ComparisonTable;
  graph?: GraphEmbed;
  subsections?: TopicSubsection[];
  quickCheck?: QuickCheckQuestion;
}

export interface Topic {
  slug: string;
  track: Track;
  order: number;
  title: string;
  shortTitle: string;
  subtitle: string;
  sourceLecture: string;
  estimatedMinutes: number;
  examWeight: 'kluczowa' | 'wysoka' | 'średnia';
  learningObjectives: string[];
  keyTakeaways: string[];
  sections: TopicSection[];
}

export type ExerciseDifficulty = 'podstawowe' | 'średnie' | 'kolokwium';

export type ExerciseCategory =
  | 'popyt-i-podaz'
  | 'elastycznosc'
  | 'monopol-i-koszty'
  | 'konsument'
  | 'makro-pkb';

export interface ExerciseStep {
  stepNumber: number;
  title: string;
  explanation: string;
  latex?: string;
  result?: string;
}

export interface LectureExercise {
  id: string;
  numberLabel: string;
  title: string;
  sourceBadge: string;
  track: Track;
  category: ExerciseCategory;
  difficulty: ExerciseDifficulty;
  topicSlug: string;
  originalStatement: string;
  dataTable?: ComparisonTable;
  intuition: string;
  steps: ExerciseStep[];
  formulas?: FormulaBlock[];
  finalAnswer: string;
  graph?: GraphEmbed;
  examTraps?: string[];
}

export interface ExamFormatTip {
  title: string;
  badge?: string;
  description: string;
  points?: string[];
}

export type GuidelineNumber = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export interface ExamAbcdQuestion {
  id: string;
  track: Track;
  topicSlug?: string;
  sourceNote?: string;
  is1012Scope?: boolean;
  guidelineNumber?: GuidelineNumber;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  trapNote?: string;
}

export interface ExamSentenceCompletion {
  id: string;
  track: Track;
  topicSlug?: string;
  is1012Scope?: boolean;
  guidelineNumber?: GuidelineNumber;
  promptBefore: string;
  blankAnswer: string;
  promptAfter?: string;
  hint?: string;
  fullExplanation: string;
}

export interface ExamFlashcard {
  id: string;
  track: Track;
  topicSlug?: string;
  is1012Scope?: boolean;
  guidelineNumber?: GuidelineNumber;
  term: string;
  category: string;
  definition: string;
  example?: string;
  formulaLatex?: string;
}

export interface ExamCalculationProblem {
  id: string;
  track: Track;
  topicSlug?: string;
  is1012Scope?: boolean;
  guidelineNumber?: GuidelineNumber;
  title: string;
  difficulty: ExerciseDifficulty;
  statement: string;
  given?: string[];
  hint: string;
  steps: ExerciseStep[];
  finalAnswer: string;
}

export interface ExamOpenQuestion {
  id: string;
  guidelineNumber: GuidelineNumber;
  track: Track;
  topicSlug: string;
  question: string;
  hint?: string;
  checkpoints: string[];
  modelAnswer: string;
  formulaLatex?: string;
  examTrap?: string;
}

export interface BareFormulaTrainerItem {
  id: string;
  guidelineNumber: GuidelineNumber;
  category: string;
  bareLatex: string;
  alternativeBareLatex?: string;
  formulaName: string;
  promptQuestion: string;
  symbols: FormulaSymbol[];
  thresholdsOrInterpretation?: string[];
  examTrap?: string;
}

export interface ExamData {
  overview: {
    title: string;
    subtitle: string;
    seniorTipCallout: CalloutBlock;
    structureCards: ExamFormatTip[];
    studyStrategySteps: string[];
  };
  abcdQuestions: ExamAbcdQuestion[];
  sentenceCompletions: ExamSentenceCompletion[];
  flashcards: ExamFlashcard[];
  calculationProblems: ExamCalculationProblem[];
  openQuestions1012: ExamOpenQuestion[];
}

export interface GuidelineSubQuestion {
  id: string;
  question: string;
  answer: string;
  bullets?: string[];
}

export interface GuidelinePoint {
  id: string;
  number: GuidelineNumber;
  shortTitle: string;
  title: string;
  officialVerbatim: string;
  sourceSlides: string;
  estimatedMinutes: number;
  subQuestions: GuidelineSubQuestion[];
  openAnswerModel: {
    prompt: string;
    answer: string;
    keyCheckpoints: string[];
  };
  formulas?: FormulaBlock[];
  comparisonTable?: ComparisonTable;
  graphs?: GraphEmbed[];
  examTraps: string[];
  relatedTopicSlug: string;
  relatedSectionId?: string;
  relatedExerciseIds: string[];
}

export interface Exam1012BannerData {
  examDate: string;
  title: string;
  subtitle: string;
  officialIntro: string;
  rules: Array<{
    id: string;
    badge: string;
    title: string;
    description: string;
    emphasis: 'critical' | 'info';
  }>;
}

export interface GlossaryEntry {
  id: string;
  term: string;
  englishTerm?: string;
  track: Track;
  topicSlug: string;
  category: string;
  definition: string;
  example?: string;
  formulaLatex?: string;
  isExamKey?: boolean;
  is1012Scope?: boolean;
  guidelineNumber?: GuidelineNumber;
}

export interface FormulaReferenceEntry {
  id: string;
  name: string;
  track: Track;
  topicSlug: string;
  category: string;
  latex: string;
  plainReading: string;
  symbols: FormulaSymbol[];
  whenToUse: string;
  examTrap?: string;
  is1012Scope?: boolean;
  guidelineNumber?: GuidelineNumber;
}

export interface SearchResultItem {
  id: string;
  kind: 'guideline' | 'topic' | 'section' | 'glossary' | 'formula' | 'exercise';
  title: string;
  subtitle: string;
  track?: Track;
  to: string;
  keywords: string;
}
