import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StoreService, MASTERED_BOX } from '../../core/store.service';
import { SpeechService } from '../../core/speech.service';
import { Word } from '../../core/models';
import { sample, shuffle } from '../../core/util';
import { SpeakButton } from '../../shared/speak-button';
import { SessionDone, SessionHeader } from '../../shared/session-header';

interface Card {
  word: Word;
  reverse: boolean; // true = mostra l'italiano, indovina l'inglese
  retry: boolean;
  attempts: number;
}

const MAX_CARDS = 20;
const MAX_RETRIES = 3; // oltre questi tentativi, la carta passa oltre invece di restare in coda all'infinito

@Component({
  selector: 'app-review',
  imports: [RouterLink, SpeakButton, SessionHeader, SessionDone],
  templateUrl: './review.html',
  styleUrl: './review.scss',
})
export class ReviewPage implements OnInit {
  readonly store = inject(StoreService);
  private speech = inject(SpeechService);

  readonly play = input(false);
  readonly free = input<string | undefined>(undefined);

  readonly queue = signal<Card[]>([]);
  readonly pos = signal(0);
  readonly flipped = signal(false);
  readonly total = signal(0);
  readonly right = signal(0);
  readonly answered = signal(0);
  readonly finished = signal(false);

  readonly card = computed(() => this.queue()[this.pos()]);
  readonly learning = computed(() => this.store.learnedWords().length - this.store.masteredCount());

  readonly boxes = computed(() => {
    const ws = this.store.state().words;
    const counts = [0, 0, 0, 0, 0, 0, 0];
    for (const p of Object.values(ws)) counts[p.box]++;
    const max = Math.max(1, ...counts);
    return counts.map((n, i) => ({ n, h: (n / max) * 100, i }));
  });

  ngOnInit(): void {
    if (!this.play()) return;
    const words = this.free()
      ? sample(this.store.learnedWords(), 10)
      : shuffle(this.store.dueWords()).slice(0, MAX_CARDS);
    const cards = words.map((word) => ({ word, reverse: Math.random() < 0.5, retry: false, attempts: 0 }));
    this.queue.set(cards);
    this.total.set(cards.length);
    if (cards.length === 0) this.finished.set(true);
    else this.maybeSpeak();
  }

  private maybeSpeak(): void {
    const c = this.card();
    if (c && !c.reverse && this.store.settings().autoSpeak) setTimeout(() => this.speech.speak(c.word.en), 200);
  }

  flip(): void {
    if (this.flipped()) return;
    this.flipped.set(true);
    const c = this.card();
    if (c.reverse) this.speech.speak(c.word.en);
  }

  grade(knew: boolean): void {
    const c = this.card();
    if (!c.retry) {
      this.store.answer(c.word, knew);
      this.answered.update((n) => n + 1);
      if (knew) {
        this.right.update((n) => n + 1);
        this.store.addXp(2);
      }
    }
    if (!knew && c.attempts + 1 < MAX_RETRIES) {
      // la ripropongo alla fine della sessione, fino a un numero massimo di tentativi
      this.queue.update((q) => [...q, { ...c, retry: true, attempts: c.attempts + 1 }]);
    }
    if (navigator.vibrate) navigator.vibrate(knew ? 20 : [30, 40, 30]);
    this.flipped.set(false);
    if (this.pos() < this.queue().length - 1) {
      this.pos.update((p) => p + 1);
      this.maybeSpeak();
    } else {
      this.finished.set(true);
    }
  }

  boxLabel(i: number): string {
    return i >= MASTERED_BOX ? 'padroneggiate' : 'in studio';
  }

  readonly masteredBox = MASTERED_BOX;
  protected readonly Math = Math;

  accuracy(): number {
    return Math.round((this.right() / Math.max(1, this.answered())) * 100);
  }
}
