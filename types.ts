export enum AppStage {
  NUMBER_SELECT = 'NUMBER_SELECT',
  MENU = 'MENU',
  PERCEPTION = 'PERCEPTION', // Stage 1: See It
  TRACING = 'TRACING', // Stage 2: Write It
  GAMES = 'GAMES', // Stage 3: Play It
}

export interface LearningItem {
  id: string;
  name: string;
  plural: string;
  emoji: string;
  color: string;
  textColor: string;
}

export interface NumberConfig {
  value: number;
  word: string;
  path: string; // SVG path for tracing
  color: string;
}

export interface GameState {
  score: number;
  completed: boolean;
}
