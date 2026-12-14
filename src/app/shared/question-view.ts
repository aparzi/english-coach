import {
  Component,
  ElementRef,
  effect,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Question, checkTyped } from '../core/questions';
import { SpeechService } from '../core/speech.service';
import { StoreService } from '../core/store.service';
import { SpeakButton } from './speak-button';

export interface AnswerResult {
  correct: boolean;
}

/** Mostra una singola domanda (scelta multipla, ascolto, scrittura, completamento, dettato) e gestisce il feedback. */
@Component({
  selector: 'app-question',
  imports: [FormsModule, SpeakButton],
  template: `
    @let q = question();
    <div class="q enter">
      <p class="eyebrow">{{ q.title }}</p>

      @if (q.kind === 'listen' || q.kind === 'dictation') {
        <div class="listen">
          <button class="big-speak" type="button" (click)="speech.speak(q.speak!)">🔊</button>
          <button class="slow" type="button" (click)="speech.speak(q.speak!, 0.6)">🐢 lento</button>
        </div>
      } @else if (q.kind === 'gap') {
        <h2 class="prompt gap">{{ q.prompt }}</h2>
        <p class="muted small">Suggerimento: {{ q.word.it }}</p>
      } @else {
        <div class="row">
          <h2 class="prompt spacer">{{ q.prompt }}</h2>
          @if (q.kind === 'en-it') {
            <app-speak [text]="q.prompt" size="lg" />
          }
        </div>
      }

      @if (q.kind === 'type' || q.kind === 'dictation') {
        <form class="stack" (ngSubmit)="submitTyped()">
          <input
            #typed
            class="text-input"
            [ngModel]="typedValue()"
            (ngModelChange)="typedValue.set($event)"
            name="typed"
            autocomplete="off"
            autocapitalize="off"
            spellcheck="false"
            [placeholder]="
              q.kind === 'dictation' ? 'Scrivi quello che senti…' : 'Scrivi la risposta…'
            "
            [disabled]="answered()"
          />
          @if (!answered()) {
            <button class="btn" type="submit" [disabled]="!typedValue().trim()">Controlla</button>
          }
        </form>
      } @else {
        <div class="stack">
          @for (o of q.options; track o) {
            <button
              type="button"
              class="option"
              [class.correct]="answered() && o === q.answer"
              [class.wrong]="answered() && o === picked() && o !== q.answer"
              [class.dim]="answered() && o !== q.answer && o !== picked()"
              [disabled]="answered()"
              (click)="pick(o)"
            >
              {{ o }}
            </button>
          }
        </div>
      }

      @if (answered()) {
        <div
          class="feedback"
          [class.good]="result() !== 'wrong'"
          [class.bad]="result() === 'wrong'"
        >
          @switch (result()) {
            @case ('exact') {
              Perfetto! 🎉
            }
            @case ('close') {
              Quasi perfetto! Occhio all'ortografia.
            }
            @default {
              Non proprio.
            }
          }
          <p>
            <b>{{ q.word.en }}</b> = {{ q.word.it }}
          </p>
          <div class="row ex">
            <p class="spacer">
              <i>“{{ q.word.example }}”</i>
            </p>
            <app-speak [text]="q.word.example" />
          </div>
        </div>
        <button
          class="btn"
          type="button"
          [class.good]="result() !== 'wrong'"
          (click)="next.emit({ correct: result() !== 'wrong' })"
        >
          Continua
        </button>
      }
    </div>
  `,
  styles: `
    .q {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .prompt {
      font-size: 1.7rem;
    }
    .prompt.gap {
      font-size: 1.35rem;
      line-height: 1.35;
    }
    .listen {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 10px 0;
    }
    .big-speak {
      width: 88px;
      height: 88px;
      border-radius: 28px;
      background: var(--blue);
      color: #fff;
      font-size: 2.2rem;
      box-shadow: 0 4px 0 color-mix(in srgb, var(--blue) 60%, #000);
    }
    .big-speak:active {
      transform: translateY(3px);
      box-shadow: none;
    }
    .slow {
      padding: 10px 14px;
      border-radius: 14px;
      background: var(--surface-2);
      font-weight: 700;
    }
    .ex {
      margin-top: 8px;
      font-size: 0.92rem;
    }
  `,
})
export class QuestionView {
  readonly speech = inject(SpeechService);
  private store = inject(StoreService);

  readonly question = input.required<Question>();
  readonly next = output<AnswerResult>();

  readonly answered = signal(false);
  readonly picked = signal<string | null>(null);
  readonly result = signal<'exact' | 'close' | 'wrong'>('wrong');
  readonly typedValue = signal('');

  private typedInput = viewChild<ElementRef<HTMLInputElement>>('typed');

  constructor() {
    effect(() => {
      const q = this.question();
      if (!q) return;
      this.answered.set(false);
      this.picked.set(null);
      this.typedValue.set('');
      const alwaysSpeak = q.kind === 'listen' || q.kind === 'dictation';
      if (q.speak && (alwaysSpeak || this.store.settings().autoSpeak) && q.kind !== 'it-en') {
        setTimeout(() => this.speech.speak(q.speak!), 250);
      }
      if (q.kind === 'type' || q.kind === 'dictation')
        setTimeout(() => this.typedInput()?.nativeElement.focus(), 50);
    });
  }

  pick(o: string): void {
    if (this.answered()) return;
    const q = this.question();
    this.picked.set(o);
    this.result.set(o === q.answer ? 'exact' : 'wrong');
    this.answered.set(true);
    this.afterAnswer();
  }

  submitTyped(): void {
    if (this.answered() || !this.typedValue().trim()) return;
    this.result.set(checkTyped(this.typedValue(), this.question().answer));
    this.answered.set(true);
    this.afterAnswer();
  }

  private afterAnswer(): void {
    if (navigator.vibrate) navigator.vibrate(this.result() === 'wrong' ? [40, 60, 40] : 25);
    if (this.result() !== 'wrong' && this.question().kind !== 'en-it')
      this.speech.speak(this.question().word.en);
  }
}
