import { Injectable, computed, effect, signal } from '@angular/core';
import { AppState, Settings, Word, WordProgress } from './models';
import { WORDS } from '../data/words';
import { addDays, today } from './util';

const KEY = 'english-coach-state-v1';
/** Intervalli di ripasso in giorni per ogni "scatola" Leitner. */
const INTERVALS = [0, 1, 2, 4, 7, 15, 30];
export const MASTERED_BOX = 4;

const DEFAULT_SETTINGS: Settings = {
  level: 'A1',
  dailyGoal: 30,
  voiceURI: null,
  rate: 0.95,
  autoSpeak: true,
};

function fresh(): AppState {
  return {
    xp: 0,
    streak: 0,
    lastActive: null,
    todayXp: 0,
    todayDate: null,
    words: {},
    dialoguesDone: {},
    quizzesDone: 0,
    settings: { ...DEFAULT_SETTINGS },
  };
}

function load(): AppState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return fresh();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return { ...fresh(), ...parsed, settings: { ...DEFAULT_SETTINGS, ...(parsed.settings ?? {}) } };
  } catch {
    return fresh();
  }
}

@Injectable({ providedIn: 'root' })
export class StoreService {
  readonly state = signal<AppState>(load());

  readonly settings = computed(() => this.state().settings);
  readonly xp = computed(() => this.state().xp);

  /** XP di oggi (si azzera automaticamente al cambio giorno). */
  readonly todayXp = computed(() => (this.state().todayDate === today() ? this.state().todayXp : 0));

  /** Streak valida solo se l'ultima attività è oggi o ieri. */
  readonly streak = computed(() => {
    const s = this.state();
    if (!s.lastActive) return 0;
    const t = today();
    return s.lastActive === t || s.lastActive === addDays(t, -1) ? s.streak : 0;
  });

  readonly goalProgress = computed(() => Math.min(1, this.todayXp() / this.settings().dailyGoal));

  readonly learnedWords = computed(() => WORDS.filter((w) => this.state().words[w.id]));
  readonly masteredCount = computed(
    () => Object.values(this.state().words).filter((p) => p.box >= MASTERED_BOX).length,
  );
  readonly dueWords = computed(() => {
    const t = today();
    const ws = this.state().words;
    return WORDS.filter((w) => ws[w.id] && ws[w.id].due <= t);
  });

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(KEY, JSON.stringify(this.state()));
      } catch {
        /* storage pieno o non disponibile */
      }
    });
  }

  addXp(amount: number): void {
    if (amount <= 0) return;
    const t = today();
    this.state.update((s) => {
      let streak = s.streak;
      if (s.lastActive !== t) {
        streak = s.lastActive === addDays(t, -1) ? s.streak + 1 : 1;
      }
      const todayXp = (s.todayDate === t ? s.todayXp : 0) + amount;
      return { ...s, xp: s.xp + amount, streak, lastActive: t, todayXp, todayDate: t };
    });
  }

  progress(id: string): WordProgress | undefined {
    return this.state().words[id];
  }

  /** Aggiunge parole appena studiate al ripasso (prima revisione domani). */
  learn(words: Word[]): void {
    const t = today();
    this.state.update((s) => {
      const next = { ...s.words };
      for (const w of words) {
        if (!next[w.id]) next[w.id] = { box: 1, due: addDays(t, INTERVALS[1]), seen: 1, correct: 1 };
      }
      return { ...s, words: next };
    });
  }

  /** Registra una risposta: corretta → scatola successiva, sbagliata → si torna a ripassarla subito. */
  answer(word: Word, correct: boolean): void {
    const t = today();
    this.state.update((s) => {
      const cur = s.words[word.id] ?? { box: 0, due: t, seen: 0, correct: 0 };
      const box = correct ? Math.min(cur.box + 1, INTERVALS.length - 1) : Math.max(0, cur.box - 2);
      const updated: WordProgress = {
        box,
        due: addDays(t, correct ? INTERVALS[box] : 0),
        seen: cur.seen + 1,
        correct: cur.correct + (correct ? 1 : 0),
      };
      return { ...s, words: { ...s.words, [word.id]: updated } };
    });
  }

  finishDialogue(id: string, scorePct: number): void {
    this.state.update((s) => ({
      ...s,
      dialoguesDone: { ...s.dialoguesDone, [id]: Math.max(scorePct, s.dialoguesDone[id] ?? 0) },
    }));
  }

  finishQuiz(): void {
    this.state.update((s) => ({ ...s, quizzesDone: s.quizzesDone + 1 }));
  }

  updateSettings(patch: Partial<Settings>): void {
    this.state.update((s) => ({ ...s, settings: { ...s.settings, ...patch } }));
  }

  exportJson(): string {
    return JSON.stringify(this.state(), null, 2);
  }

  importJson(json: string): boolean {
    try {
      const parsed = JSON.parse(json) as Partial<AppState>;
      if (typeof parsed !== 'object' || !parsed || typeof parsed.words !== 'object') return false;
      this.state.set({ ...fresh(), ...parsed, settings: { ...DEFAULT_SETTINGS, ...(parsed.settings ?? {}) } });
      return true;
    } catch {
      return false;
    }
  }

  reset(): void {
    this.state.set(fresh());
  }
}
