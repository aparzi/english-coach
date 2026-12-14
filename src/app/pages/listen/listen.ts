import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { StoreService } from '../../core/store.service';
import { Level } from '../../core/models';
import { LEVELS, WORDS } from '../../data/words';
import { Question, QuestionKind, makeQuestion, randomKind } from '../../core/questions';
import { sample } from '../../core/util';
import { QuestionView } from '../../shared/question-view';
import { SessionDone, SessionHeader } from '../../shared/session-header';

type Source = 'mine' | Level;

const MODES: { key: string; label: string; emoji: string; kinds: QuestionKind[] }[] = [
  { key: 'mix', label: 'Misto', emoji: '🎲', kinds: ['listen', 'dictation'] },
  { key: 'words', label: 'Parole', emoji: '🔤', kinds: ['listen'] },
  { key: 'sentences', label: 'Frasi', emoji: '📝', kinds: ['dictation'] },
];

@Component({
  selector: 'app-listen',
  imports: [QuestionView, SessionHeader, SessionDone],
  templateUrl: './listen.html',
  styleUrl: './listen.scss',
})
export class ListenPage implements OnInit {
  readonly store = inject(StoreService);
  private router = inject(Router);

  readonly play = input(false);
  readonly src = input<string | undefined>(undefined);
  readonly mode = input<string | undefined>(undefined);

  readonly modes = MODES;
  readonly levels = LEVELS;
  readonly pickedSource = signal<Source>(
    this.store.learnedWords().length >= 8 ? 'mine' : this.store.settings().level,
  );
  readonly pickedMode = signal('mix');

  readonly questions = signal<Question[]>([]);
  readonly index = signal(0);
  readonly right = signal(0);
  readonly mistakes = signal<Question[]>([]);
  readonly finished = signal(false);

  readonly canUseMine = computed(() => this.store.learnedWords().length >= 4);

  ngOnInit(): void {
    if (!this.play()) return;
    const source =
      (this.src() as Source | undefined) ??
      (this.canUseMine() ? 'mine' : this.store.settings().level);
    const kinds = MODES.find((m) => m.key === (this.mode() ?? 'mix'))!.kinds;
    const pool =
      source === 'mine' ? this.store.learnedWords() : WORDS.filter((w) => w.level === source);
    const words = sample(pool.length >= 4 ? pool : WORDS.filter((w) => w.level === 'A1'), 10);
    this.questions.set(words.map((w) => makeQuestion(w, randomKind(w, kinds))));
  }

  start(): void {
    this.router.navigate(['/listen/play'], {
      queryParams: { src: this.pickedSource(), mode: this.pickedMode() },
    });
  }

  onAnswer(correct: boolean): void {
    const q = this.questions()[this.index()];
    if (correct) {
      this.right.update((n) => n + 1);
      this.store.addXp(3);
    } else {
      this.mistakes.update((m) => [...m, q]);
    }
    if (this.store.progress(q.word.id)) this.store.answer(q.word, correct);

    if (this.index() < this.questions().length - 1) {
      this.index.update((i) => i + 1);
    } else {
      const bonus = this.right() === this.questions().length ? 10 : 0;
      if (bonus) this.store.addXp(bonus);
      this.finished.set(true);
    }
  }

  xp(): number {
    return this.right() * 3 + (this.right() === this.questions().length ? 10 : 0);
  }

  accuracy(): number {
    return Math.round((this.right() / Math.max(1, this.questions().length)) * 100);
  }

  /** Aggiunge al ripasso le parole sbagliate che non si stavano ancora studiando. */
  addMistakes(): void {
    this.store.learn(
      this.mistakes()
        .map((q) => q.word)
        .filter((w) => !this.store.progress(w.id)),
    );
    this.addedMistakes.set(true);
  }
  readonly addedMistakes = signal(false);
  readonly newMistakes = computed(
    () => this.mistakes().filter((q) => !this.store.progress(q.word.id)).length,
  );

  restart(): void {
    this.index.set(0);
    this.right.set(0);
    this.mistakes.set([]);
    this.finished.set(false);
    this.addedMistakes.set(false);
    this.ngOnInit();
  }
}
