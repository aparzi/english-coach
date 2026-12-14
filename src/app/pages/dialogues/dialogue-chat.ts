import { Component, ElementRef, OnInit, computed, inject, input, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { DIALOGUES } from '../../data/dialogues';
import { Dialogue, DialogueOption } from '../../core/models';
import { StoreService } from '../../core/store.service';
import { SpeechService } from '../../core/speech.service';
import { shuffle, similarity } from '../../core/util';
import { SpeakButton } from '../../shared/speak-button';

interface Msg {
  from: 'bot' | 'me' | 'coach';
  en: string;
  it?: string;
  tone?: 'good' | 'warn' | 'bad';
}

type InputMode = 'choose' | 'type' | 'speak';

const STEP_SCORE = { best: 100, ok: 70 } as const;

@Component({
  selector: 'app-dialogue-chat',
  imports: [RouterLink, FormsModule, SpeakButton],
  templateUrl: './dialogue-chat.html',
  styleUrl: './dialogue-chat.scss',
})
export class DialogueChatPage implements OnInit {
  private store = inject(StoreService);
  readonly speech = inject(SpeechService);
  private router = inject(Router);

  readonly id = input.required<string>();

  readonly dialogue = signal<Dialogue | null>(null);
  readonly step = signal(0);
  readonly messages = signal<Msg[]>([]);
  readonly options = signal<DialogueOption[]>([]);
  readonly showIt = signal(false);
  readonly revealed = signal<Set<number>>(new Set());
  readonly mode = signal<InputMode>('choose');
  readonly typing = signal(false);
  readonly finished = signal(false);
  readonly busy = signal(false);
  readonly heard = signal<string | null>(null);
  readonly scores = signal<number[]>([]);
  readonly attempt = signal(0);
  readonly draft = signal('');

  private scroller = viewChild<ElementRef<HTMLElement>>('scroller');
  protected readonly Math = Math;

  readonly finalScore = computed(() => {
    const s = this.scores();
    return s.length ? Math.round(s.reduce((a, b) => a + b, 0) / s.length) : 0;
  });
  readonly earned = computed(() => 15 + Math.round(this.finalScore() / 10));

  ngOnInit(): void {
    const d = DIALOGUES.find((x) => x.id === this.id());
    if (!d) {
      this.router.navigate(['/dialogues']);
      return;
    }
    this.dialogue.set(d);
    this.botSays(d.steps[0].bot, d.steps[0].botIt, () => this.prepareOptions());
  }

  private botSays(en: string, it: string, then?: () => void): void {
    this.typing.set(true);
    this.scrollDown();
    const delay = Math.min(1400, 450 + en.length * 12);
    setTimeout(() => {
      this.typing.set(false);
      this.messages.update((m) => [...m, { from: 'bot', en, it }]);
      if (this.store.settings().autoSpeak) this.speech.speak(en);
      this.scrollDown();
      then?.();
    }, delay);
  }

  private prepareOptions(): void {
    const d = this.dialogue()!;
    this.options.set(shuffle(d.steps[this.step()].options));
    this.attempt.set(0);
    this.busy.set(false);
    this.scrollDown();
  }

  private scrollDown(): void {
    setTimeout(() => {
      const el = this.scroller()?.nativeElement;
      if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }, 30);
  }

  toggleReveal(i: number): void {
    this.revealed.update((s) => {
      const n = new Set(s);
      n.has(i) ? n.delete(i) : n.add(i);
      return n;
    });
  }

  choose(o: DialogueOption, saidText?: string): void {
    if (this.busy() || this.finished()) return;
    this.busy.set(true);
    this.heard.set(null);
    this.messages.update((m) => [...m, { from: 'me', en: saidText ?? o.en, it: o.it }]);
    this.scrollDown();

    if (o.quality === 'wrong') {
      this.attempt.update((a) => a + 1);
      setTimeout(() => {
        this.messages.update((m) => [
          ...m,
          { from: 'coach', en: o.feedback ?? 'Questa risposta non funziona qui. Riprova!', tone: 'bad' },
        ]);
        if (navigator.vibrate) navigator.vibrate([30, 40, 30]);
        // togliamo l'opzione sbagliata per aiutare
        this.options.update((opts) => opts.filter((x) => x !== o));
        this.busy.set(false);
        this.scrollDown();
      }, 500);
      return;
    }

    const base = STEP_SCORE[o.quality];
    this.scores.update((s) => [...s, Math.max(30, base - this.attempt() * 40)]);
    if (o.quality === 'ok' && o.feedback) {
      setTimeout(() => {
        this.messages.update((m) => [...m, { from: 'coach', en: o.feedback!, tone: 'warn' }]);
        this.scrollDown();
      }, 400);
    }
    if (navigator.vibrate) navigator.vibrate(20);

    const d = this.dialogue()!;
    const next = this.step() + 1;
    this.options.set([]);
    if (next < d.steps.length) {
      this.step.set(next);
      setTimeout(() => this.botSays(d.steps[next].bot, d.steps[next].botIt, () => this.prepareOptions()), o.feedback ? 700 : 300);
    } else {
      setTimeout(
        () =>
          this.botSays(d.closing, d.closingIt, () => {
            this.finished.set(true);
            this.store.finishDialogue(d.id, this.finalScore());
            this.store.addXp(this.earned());
            this.scrollDown();
          }),
        o.feedback ? 700 : 300,
      );
    }
  }

  /** Trova l'opzione più vicina a ciò che l'utente ha scritto o detto. */
  private matchFree(text: string): void {
    const opts = this.options();
    let best: DialogueOption | null = null;
    let bestScore = 0;
    for (const o of opts) {
      const s = similarity(text, o.en);
      if (s > bestScore) {
        bestScore = s;
        best = o;
      }
    }
    if (best && bestScore >= 0.55) {
      this.choose(best, text);
    } else {
      this.messages.update((m) => [
        ...m,
        { from: 'me', en: text },
        {
          from: 'coach',
          en: 'Non ho capito bene 🤔. Riprova, oppure passa a "Scegli" per vedere le risposte suggerite.',
          tone: 'warn',
        },
      ]);
      this.scrollDown();
    }
  }

  sendTyped(): void {
    const t = this.draft().trim();
    if (!t || this.busy()) return;
    this.draft.set('');
    this.matchFree(t);
  }

  async talk(): Promise<void> {
    if (this.speech.listening()) {
      this.speech.stopListening();
      return;
    }
    try {
      const alts = await this.speech.listen();
      if (!alts.length) return;
      // tra le alternative riconosciute scegliamo quella più vicina a una risposta valida
      let bestAlt = alts[0];
      let bestScore = 0;
      for (const a of alts)
        for (const o of this.options()) {
          const s = similarity(a, o.en);
          if (s > bestScore) {
            bestScore = s;
            bestAlt = a;
          }
        }
      this.heard.set(bestAlt);
      this.matchFree(bestAlt);
    } catch (e) {
      const err = (e as Error).message;
      this.messages.update((m) => [
        ...m,
        {
          from: 'coach',
          en:
            err === 'not-allowed'
              ? 'Serve il permesso per usare il microfono.'
              : 'Il microfono non ha funzionato. Riprova o scrivi la risposta.',
          tone: 'warn',
        },
      ]);
    }
  }

  restart(): void {
    this.step.set(0);
    this.messages.set([]);
    this.scores.set([]);
    this.finished.set(false);
    this.revealed.set(new Set());
    this.mode.set('choose');
    this.heard.set(null);
    this.draft.set('');
    this.ngOnInit();
  }
}
