import { Injectable, inject, signal } from '@angular/core';
import { StoreService } from './store.service';

// Tipi minimi per la Web Speech API (non inclusi in lib.dom per tutti i browser)
interface RecognitionResultEvent {
  results: ArrayLike<ArrayLike<{ transcript: string }>>;
}
interface Recognition {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((e: RecognitionResultEvent) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
  start(): void;
  stop(): void;
}

@Injectable({ providedIn: 'root' })
export class SpeechService {
  private store = inject(StoreService);

  readonly voices = signal<SpeechSynthesisVoice[]>([]);
  readonly listening = signal(false);
  readonly canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;
  readonly canListen =
    typeof window !== 'undefined' &&
    ('SpeechRecognition' in window || 'webkitSpeechRecognition' in window);

  private recognition: Recognition | null = null;

  constructor() {
    if (!this.canSpeak) return;
    const refresh = () =>
      this.voices.set(speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith('en')));
    refresh();
    speechSynthesis.addEventListener?.('voiceschanged', refresh);
  }

  private pickVoice(): SpeechSynthesisVoice | undefined {
    const list = this.voices();
    const wanted = this.store.settings().voiceURI;
    return (
      list.find((v) => v.voiceURI === wanted) ??
      list.find((v) => v.lang === 'en-GB') ??
      list.find((v) => v.lang === 'en-US') ??
      list[0]
    );
  }

  speak(text: string, rate?: number): void {
    if (!this.canSpeak) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const v = this.pickVoice();
    if (v) u.voice = v;
    u.lang = v?.lang ?? 'en-GB';
    u.rate = rate ?? this.store.settings().rate;
    speechSynthesis.speak(u);
  }

  stop(): void {
    if (this.canSpeak) speechSynthesis.cancel();
  }

  /** Ascolta una frase dal microfono e restituisce le trascrizioni candidate. */
  listen(): Promise<string[]> {
    return new Promise((resolve, reject) => {
      if (!this.canListen) return reject(new Error('unsupported'));
      const w = window as unknown as Record<string, new () => Recognition>;
      const Ctor = w['SpeechRecognition'] ?? w['webkitSpeechRecognition'];
      const rec = new Ctor();
      this.recognition = rec;
      rec.lang = 'en-US';
      rec.interimResults = false;
      rec.maxAlternatives = 3;
      let done = false;
      rec.onresult = (e) => {
        done = true;
        const first = e.results[0];
        const alts: string[] = [];
        for (let i = 0; i < first.length; i++) alts.push(first[i].transcript);
        resolve(alts);
      };
      rec.onerror = (e) => {
        done = true;
        reject(new Error(e.error));
      };
      rec.onend = () => {
        this.listening.set(false);
        if (!done) resolve([]);
      };
      this.stop();
      this.listening.set(true);
      rec.start();
    });
  }

  stopListening(): void {
    this.recognition?.stop();
  }
}
