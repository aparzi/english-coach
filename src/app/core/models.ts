export type Level = 'A1' | 'A2' | 'B1' | 'B2';

export interface Word {
  id: string;
  en: string;
  it: string;
  example: string;
  level: Level;
  topic: string;
}

/** Stato di memorizzazione di una parola (sistema Leitner). */
export interface WordProgress {
  box: number; // 0..6
  due: string; // YYYY-MM-DD
  seen: number;
  correct: number;
}

export interface DialogueOption {
  en: string;
  it: string;
  /** best = risposta ideale, ok = accettabile, wrong = sbagliata o fuori luogo */
  quality: 'best' | 'ok' | 'wrong';
  feedback?: string;
}

export interface DialogueStep {
  bot: string;
  botIt: string;
  options: DialogueOption[];
}

export interface Dialogue {
  id: string;
  title: string;
  emoji: string;
  level: Level;
  partner: string;
  setting: string;
  steps: DialogueStep[];
  closing: string;
  closingIt: string;
}

export interface Settings {
  level: Level;
  dailyGoal: number;
  voiceURI: string | null;
  rate: number;
  autoSpeak: boolean;
}

export interface AppState {
  xp: number;
  streak: number;
  lastActive: string | null;
  todayXp: number;
  todayDate: string | null;
  words: Record<string, WordProgress>;
  dialoguesDone: Record<string, number>; // id -> best score %
  quizzesDone: number;
  settings: Settings;
}
