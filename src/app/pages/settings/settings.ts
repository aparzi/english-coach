import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StoreService } from '../../core/store.service';
import { SpeechService } from '../../core/speech.service';
import { LEVELS } from '../../data/words';
import { Level } from '../../core/models';
import { APP_VERSION } from '../../core/version';

@Component({
  selector: 'app-settings',
  imports: [RouterLink],
  template: `
    <main class="page">
      <header class="topbar">
        <a routerLink="/" class="icon-btn" aria-label="Indietro">←</a>
        <h2>Impostazioni</h2>
      </header>

      <section class="card stack">
        <p class="eyebrow">Il tuo livello</p>
        <div class="seg">
          @for (l of levels; track l) {
            <button [class.on]="s().level === l" (click)="store.updateSettings({ level: l })">
              {{ l }}
            </button>
          }
        </div>
        <p class="muted small">{{ levelHint[s().level] }}</p>
      </section>

      <section class="card stack">
        <p class="eyebrow">Obiettivo giornaliero</p>
        <div class="seg">
          @for (g of goals; track g.xp) {
            <button
              [class.on]="s().dailyGoal === g.xp"
              (click)="store.updateSettings({ dailyGoal: g.xp })"
            >
              {{ g.label }}<small>{{ g.xp }} XP</small>
            </button>
          }
        </div>
      </section>

      <section class="card stack">
        <p class="eyebrow">Voce e pronuncia</p>
        @if (speech.voices().length) {
          <label class="field">
            <span>Voce</span>
            <select [value]="s().voiceURI ?? ''" (change)="setVoice($any($event.target).value)">
              <option value="">Automatica</option>
              @for (v of speech.voices(); track v.voiceURI) {
                <option [value]="v.voiceURI">{{ v.name }} ({{ v.lang }})</option>
              }
            </select>
          </label>
        } @else {
          <p class="muted small">Nessuna voce inglese trovata sul dispositivo.</p>
        }
        <label class="field">
          <span>Velocità: {{ s().rate.toFixed(2) }}×</span>
          <input
            type="range"
            min="0.6"
            max="1.2"
            step="0.05"
            [value]="s().rate"
            (input)="store.updateSettings({ rate: +$any($event.target).value })"
          />
        </label>
        <label class="toggle">
          <span class="spacer">Pronuncia automatica delle parole</span>
          <input
            type="checkbox"
            [checked]="s().autoSpeak"
            (change)="store.updateSettings({ autoSpeak: $any($event.target).checked })"
          />
        </label>
        <button
          class="btn ghost"
          (click)="
            speech.speak('Hello! This is how I sound. I can also say numbers, like twenty-three.')
          "
        >
          🔊 Prova la voce
        </button>
      </section>

      <section class="card stack">
        <p class="eyebrow">I tuoi dati</p>
        <p class="muted small">
          I progressi sono salvati solo su questo dispositivo. Esportali per fare un backup o
          passarli a un altro telefono.
        </p>
        <div class="row">
          <button class="btn ghost" (click)="exportData()">⬇️ Esporta</button>
          <label class="btn ghost">
            ⬆️ Importa
            <input type="file" accept="application/json" hidden (change)="importData($event)" />
          </label>
        </div>
        @if (message()) {
          <p class="small msg">{{ message() }}</p>
        }
        @if (!confirmingReset()) {
          <button class="btn bad" (click)="confirmingReset.set(true)">
            Azzera tutti i progressi
          </button>
        } @else {
          <div class="card confirm">
            <p class="small">
              Sei sicuro? Cancella per sempre tutti i progressi salvati su questo dispositivo. Non
              si può annullare.
            </p>
            <div class="row">
              <button class="btn ghost" (click)="confirmingReset.set(false)">Annulla</button>
              <button class="btn bad" (click)="reset()">Sì, azzera tutto</button>
            </div>
          </div>
        }
      </section>

      <p class="muted small center">English Coach v{{ version }} · {{ store.xp() }} XP totali</p>
    </main>
  `,
  styles: `
    .seg {
      display: flex;
      gap: 6px;
      background: var(--surface-2);
      padding: 4px;
      border-radius: 14px;
    }
    .seg button {
      flex: 1;
      padding: 10px 4px;
      border-radius: 10px;
      font-weight: 750;
      display: flex;
      flex-direction: column;
      align-items: center;
      color: var(--ink-soft);
    }
    .seg button small {
      font-size: 0.7rem;
      font-weight: 600;
    }
    .seg button.on {
      background: var(--surface);
      color: var(--ink);
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.1);
    }
    .field {
      display: flex;
      flex-direction: column;
      gap: 6px;
      font-weight: 650;
      font-size: 0.92rem;
    }
    select {
      min-height: 46px;
      border-radius: 12px;
      border: 1.5px solid var(--line);
      background: var(--surface);
      padding: 0 10px;
    }
    input[type='range'] {
      accent-color: var(--accent);
    }
    .toggle {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 600;
    }
    .toggle input {
      width: 22px;
      height: 22px;
      accent-color: var(--good);
    }
    .row .btn {
      flex: 1;
    }
    .confirm {
      border-color: var(--bad);
      gap: 10px;
    }
    .msg {
      font-weight: 700;
      color: var(--good);
    }
    .center {
      text-align: center;
    }
  `,
})
export class SettingsPage {
  readonly store = inject(StoreService);
  readonly speech = inject(SpeechService);
  readonly version = APP_VERSION;
  readonly s = this.store.settings;
  readonly levels = LEVELS;
  readonly message = signal('');
  readonly confirmingReset = signal(false);

  readonly goals = [
    { label: 'Relax', xp: 20 },
    { label: 'Normale', xp: 30 },
    { label: 'Serio', xp: 50 },
    { label: 'Intenso', xp: 80 },
  ];

  readonly levelHint: Record<Level, string> = {
    A1: 'Principiante: parole e frasi di base.',
    A2: 'Elementare: situazioni quotidiane, viaggi, lavoro semplice.',
    B1: 'Intermedio: phrasal verbs, falsi amici, conversazioni più ricche.',
    B2: 'Intermedio-avanzato: modi di dire, inglese professionale.',
  };

  setVoice(uri: string): void {
    this.store.updateSettings({ voiceURI: uri || null });
    setTimeout(() => this.speech.speak('Hello there!'), 50);
  }

  exportData(): void {
    const blob = new Blob([this.store.exportJson()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `english-coach-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    this.message.set('Backup scaricato ✓');
  }

  async importData(e: Event): Promise<void> {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    const ok = this.store.importJson(await file.text());
    this.message.set(ok ? 'Progressi importati ✓' : 'File non valido.');
  }

  reset(): void {
    this.store.reset();
    this.confirmingReset.set(false);
    this.message.set('Progressi azzerati.');
  }
}
