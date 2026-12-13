export type Language = 'uz' | 'ru' | 'en';

export type ThemeMode = 'light' | 'dark' | 'workly';

export type GradeLevel = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export type GradeGroup = '0' | '1-4' | '5-9';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type SubjectId =
  | 'math'
  | 'ona-tili'
  | 'reading'
  | 'informatics'
  | 'russian'
  | 'english'
  | 'science'
  | 'chemistry'
  | 'physics'
  | 'astronomy';

export type GameType =
  | 'quiz-race'
  | 'match-pairs'
  | 'memory-cards'
  | 'drag-sort'
  | 'word-builder'
  | 'true-false'
  | 'balloon-pop'
  | 'put-in-order'
  | 'spin-wheel'
  | 'team-battle'
  | 'robot-maze'
  | 'fraction-pizza'
  | 'car-race'
  | 'tug-of-war'
  | 'snake-quiz'
  | 'build-house'
  | 'stroke-writing'
  | 'meteor-blast'
  | 'number-bingo'
  | 'scale-balance'
  | 'reaction-balance'
  | 'compare-ops'
  | 'planet-order';

export interface LocalizedText {
  uz: string;
  ru: string;
  en: string;
}

export type SlideKind =
  | 'title'
  | 'goal'
  | 'explanation'
  | 'example'
  | 'fact'
  | 'mini-question'
  | 'summary';

export type SlideVisualId =
  | 'numbers-dots'
  | 'addition-blocks'
  | 'vowels-consonants'
  | 'fairy-tale-book'
  | 'computer-setup'
  | 'russian-letters'
  | 'english-letters'
  | 'living-nature'
  | 'states-of-matter'
  | 'motion-track'
  | 'digit-strokes'
  | 'uzbek-alphabet-strokes'
  | 'fraction-pizza-visual'
  | 'algebra-balance'
  | 'russian-grammar'
  | 'english-grammar'
  | 'science-ecosystems'
  | 'informatics-binary'
  | 'chemistry-atoms'
  | 'physics-circuits'
  | 'russian-alphabet-strokes'
  | 'english-alphabet-strokes'
  | 'ru-school-world'
  | 'ru-health-routine'
  | 'ru-animals-holidays'
  | 'ru-uzbekistan-tales'
  | 'chem-reactions'
  | 'geometry-shapes-2d-3d'
  | 'geometry-perimeter-area'
  | 'astro-solar-system'
  | 'astro-galaxy'
  | 'astro-comet'
  | 'ona-tili-lexics'
  | 'ona-tili-syntax'
  | 'custom-sparkles';

export interface SlideItem {
  id: string;
  kind: SlideKind;
  title: LocalizedText;
  body: LocalizedText;
  highlight?: LocalizedText;
  visual?: SlideVisualId;
  miniQuestion?: {
    question: LocalizedText;
    answer: LocalizedText;
  };
}

export interface QuizQuestion {
  id: string;
  prompt: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
  hint?: LocalizedText;
  visualEmoji?: string;
  visualCount?: number;
  speakText?: string;
}

export interface PairItem {
  id: string;
  left: LocalizedText;
  right: LocalizedText;
  visualEmoji?: string;
}

export interface DragSortBasket {
  id: string;
  label: LocalizedText;
  color: string;
}

export interface DragSortCard {
  id: string;
  label: LocalizedText;
  basketId: string;
  explanation: LocalizedText;
  visualEmoji?: string;
}

export interface WordBuilderItem {
  id: string;
  clue: LocalizedText;
  word: string; // Kept in target language or localized via wordByLang
  wordByLang?: LocalizedText;
  hint: LocalizedText;
  explanation: LocalizedText;
  visualEmoji?: string;
}

export interface TrueFalseItem {
  id: string;
  statement: LocalizedText;
  isTrue: boolean;
  explanation: LocalizedText;
  hint?: LocalizedText;
}

export interface OrderItem {
  id: string;
  label: LocalizedText;
}

export interface OrderPuzzle {
  id: string;
  prompt: LocalizedText;
  items: OrderItem[]; // Correct order from index 0 to n-1
  explanation: LocalizedText;
  hint?: LocalizedText;
}

export interface MazePuzzle {
  id: string;
  title: LocalizedText;
  gridSize: number;
  start: { x: number; y: number; dir: 'N' | 'E' | 'S' | 'W' };
  goal: { x: number; y: number };
  walls: { x: number; y: number }[];
  stars?: { x: number; y: number }[];
  maxCommands: number;
  hint: LocalizedText;
}

export interface FractionPuzzle {
  id: string;
  prompt: LocalizedText;
  numerator: number;
  denominator: number;
  explanation: LocalizedText;
  hint?: LocalizedText;
}

export interface WritingStrokeElement {
  id: string;
  name: LocalizedText;
  previewPath: string; // SVG path in 40x40 viewBox
}

export interface WritingStrokePath {
  d: string; // SVG path in 200x200 viewBox
  start: [number, number];
  checkpoints: [number, number][]; // Points in 200x200 space for trace coverage validation
}

export interface WritingStrokeItem {
  id: string;
  symbol: string;
  label: LocalizedText;
  hint: LocalizedText;
  elements: WritingStrokeElement[];
  strokes: WritingStrokePath[];
  wrongElementNames: LocalizedText[];
}

export interface BalancePuzzle {
  id: string;
  leftExpr: string;
  leftTotal: number;
  rightTemplate: string; // Use {?} placeholder for the chosen number
  coeff: number;
  offset: number;
  correctValue: number;
  options: number[];
  explanation: LocalizedText;
  hint: LocalizedText;
}

export interface ReactionTerm {
  formula: string;
  atoms: Record<string, number>;
  coeff: number; // Correct balancing coefficient
}

export interface ReactionPuzzle {
  id: string;
  reactants: ReactionTerm[];
  products: ReactionTerm[];
  reactionType: LocalizedText;
  explanation: LocalizedText;
  hint: LocalizedText;
}

export interface CompareOpsItem {
  id: string;
  leftExpr: string;
  leftValue: number;
  rightExpr: string;
  rightValue: number;
  correctSign: '<' | '=' | '>';
  explanation: LocalizedText;
  hint: LocalizedText;
}

export interface PlanetOrderSlot {
  id: string;
  name: LocalizedText;
  subtitle: LocalizedText;
  diameterKm: string;
  distanceLabel: string;
  kind: 'rocky' | 'gas' | 'ice' | 'comet' | 'galaxy';
  visualId:
    | 'mercury'
    | 'venus'
    | 'earth'
    | 'mars'
    | 'jupiter'
    | 'saturn'
    | 'uranus'
    | 'neptune'
    | 'comet'
    | 'moon'
    | 'sun';
}

export interface PlanetOrderPuzzle {
  id: string;
  prompt: LocalizedText;
  items: PlanetOrderSlot[]; // Correct order index 0..n-1
  explanation: LocalizedText;
  hint: LocalizedText;
}

export interface GameConfig {
  id: string;
  type: GameType;
  title: LocalizedText;
  instruction: LocalizedText;
  quizQuestions?: QuizQuestion[];
  pairs?: PairItem[];
  baskets?: DragSortBasket[];
  sortCards?: DragSortCard[];
  wordItems?: WordBuilderItem[];
  trueFalseItems?: TrueFalseItem[];
  orderPuzzles?: OrderPuzzle[];
  mazePuzzles?: MazePuzzle[];
  fractionPuzzles?: FractionPuzzle[];
  writingItems?: WritingStrokeItem[];
  balancePuzzles?: BalancePuzzle[];
  reactionPuzzles?: ReactionPuzzle[];
  compareOpsItems?: CompareOpsItem[];
  planetOrderPuzzles?: PlanetOrderPuzzle[];
  /** When set, math problems are dynamically generated scaled to the exact selected grade (0-9) */
  dynamicMathMode?: 'add-sub' | 'mult-div' | 'fractions-pct' | 'algebra-upper' | 'grade-arcade';
  /** Enables dynamic 4-operation expression comparison scaled by grade */
  dynamicCompareOps?: boolean;
}

export interface TopicData {
  id: string;
  subjectId: SubjectId;
  grades: GradeLevel[];
  status: 'ready' | 'coming-soon';
  title: LocalizedText;
  subtitle: LocalizedText;
  keywords: {
    uz: string[];
    ru: string[];
    en: string[];
  };
  slides: SlideItem[];
  games: GameConfig[];
  isDiscovery?: boolean;
}

export interface SubjectMeta {
  id: SubjectId;
  availableGrades: GradeLevel[];
  title: LocalizedText;
  tagline: LocalizedText;
  coverColor: string;
  spineColor: string;
  accentColor: string;
  textOnCover: string;
}

export interface CustomQuestionInput {
  id: string;
  question: string;
  correctAnswer: string;
  wrongAnswers: string[];
  explanation?: string;
}

export interface CustomTopicData {
  id: string;
  title: string;
  subjectId: SubjectId;
  grade: GradeLevel;
  createdAt: number;
  questions: CustomQuestionInput[];
}

export interface ProgressState {
  starsByGame: Record<string, number>; // key: `${topicId}:${gameId}` -> 1..3
  completedTopics: string[];
  badges: string[];
  gamesPlayed: number;
  slidesCompleted: string[];
}
