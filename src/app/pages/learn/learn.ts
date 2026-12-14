import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StoreService, MASTERED_BOX } from '../../core/store.service';
import { SpeechService } from '../../core/speech.service';
import { Level, Word } from '../../core/models';
import { LEVELS, TOPICS, WORDS } from '../../data/words';
import { Question, makeQuestion } from '../../core/questions';
import { shuffle } from '../../core/util';
import { SpeakButton } from '../../shared/speak-button';
import { QuestionView } from '../../shared/question-view';
import { SessionDone, SessionHeader } from '../../shared/session-header';

const BATCH = 5;

@Component({
  selector: 'app-learn',
  imports: [RouterLink, SpeakButton, QuestionView, SessionHeader, SessionDone],
  templateUrl: './learn.html',
  styleUrl: './learn.scss',
})
export class LearnPage {
  private store = inject(StoreService);
  readonly speech = inject(SpeechService);

  readonly levels = LEVELS;
  readonly level = signal<Level>(this.store.settings().level);
  readonly topic = signal<string | null>(null);

  readonly phase = signal<'pick' | 'study' | 'check' | 'done'>('pick');
  readonly batch = signal<Word[]>([]);
  readonly index = signal(0);
  readonly questions = signal<Question[]>([]);
  readonly qIndex = signal(0);
  readonly correct = signal(0);
  readonly earned = signal(0);
  readonly skipped = signal<Word[]>([]);

  readonly topicsForLevel = computed(() => {
    const lvl = this.level();
    const ws = this.store.state().words;
    const counts = new Map<string, number>();
    for (const w of WORDS) {
      if (w.level === lvl && !ws[w.id]) counts.set(w.topic, (counts.get(w.topic) ?? 0) + 1);
    }
    return [...counts.entries()].map(([key, n]) => ({ key, n, ...TOPICS[key] }));
  });

  readonly available = computed(() => {
    const ws = this.store.state().words;
    return WORDS.filter(
      (w) => w.level === this.level() && !ws[w.id] && (!this.topic() || w.topic === this.topic()),
    );
  });

  readonly current = computed(() => this.batch()[this.index()]);
  readonly topicOf = (t: string) => TOPICS[t];

  setLevel(l: Level): void {
    this.level.set(l);
    this.topic.set(null);
    this.store.updateSettings({ level: l });
  }

  start(): void {
    const pool = this.available();
    // mantieni le parole dello stesso argomento vicine per un apprendimento più coerente
    const first = shuffle(pool).slice(0, BATCH);
    this.batch.set(first);
    this.index.set(0);
    this.skipped.set([]);
    this.phase.set('study');
    this.speakCurrent();
  }

  private speakCurrent(): void {
    const w = this.current();
    if (w && this.store.settings().autoSpeak) setTimeout(() => this.speech.speak(w.en), 200);
  }

  /** "La conosco già": la parola va subito tra quelle padroneggiate. */
  knowIt(): void {
    const w = this.current();
    this.store.learn([w]);
    for (let i = 1; i < MASTERED_BOX; i++) this.store.answer(w, true);
    this.skipped.update((s) => [...s, w]);
    this.advance();
  }

  advance(): void {
    if (this.index() < this.batch().length - 1) {
      this.index.update((i) => i + 1);
      this.speakCurrent();
      return;
    }
    const toCheck = this.batch().filter((w) => !this.skipped().includes(w));
    if (toCheck.length === 0) {
      this.questions.set([]);
      this.qIndex.set(0);
      this.correct.set(0);
      this.earned.set(5);
      this.store.addXp(5);
      this.phase.set('done');
      return;
    }
    const kinds = ['en-it', 'it-en', 'listen'] as const;
    this.questions.set(shuffle(toCheck).map((w, i) => makeQuestion(w, kinds[i % kinds.length])));
    this.qIndex.set(0);
    this.correct.set(0);
    this.phase.set('check');
  }

  onAnswer(correct: boolean): void {
    if (correct) this.correct.update((c) => c + 1);
    if (this.qIndex() < this.questions().length - 1) {
      this.qIndex.update((i) => i + 1);
      return;
    }
    const learned = this.batch().filter((w) => !this.skipped().includes(w));
    this.store.learn(learned);
    const xp = 10 + this.correct() * 2;
    this.earned.set(xp);
    this.store.addXp(xp);
    this.phase.set('done');
  }

  accuracy(): number {
    return Math.round((this.correct() / Math.max(1, this.questions().length)) * 100);
  }
}
