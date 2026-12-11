import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StoreService, MASTERED_BOX } from '../../core/store.service';
import { LEVELS, TOPICS, WORDS } from '../../data/words';
import { Level, Word } from '../../core/models';
import { normalize } from '../../core/util';
import { SpeakButton } from '../../shared/speak-button';

type Status = 'all' | 'new' | 'learning' | 'mastered';

@Component({
  selector: 'app-words',
  imports: [FormsModule, SpeakButton],
  template: `
    <main class="page">
      <header>
        <p class="eyebrow">Dizionario</p>
        <h1>Parole</h1>
      </header>

      <input
        class="text-input"
        type="search"
        placeholder="🔍 Cerca in inglese o italiano"
        [ngModel]="query()"
        (ngModelChange)="query.set($event)"
      />

      <div class="chips">
        <button class="chip" [class.active]="level() === null" (click)="level.set(null)">Tutti i livelli</button>
        @for (l of levels; track l) {
          <button class="chip" [class.active]="level() === l" (click)="level.set(l)">{{ l }}</button>
        }
      </div>
      <div class="chips">
        @for (s of statuses; track s.key) {
          <button class="chip" [class.active]="status() === s.key" (click)="status.set(s.key)">
            {{ s.label }} <span class="n">{{ counts()[s.key] }}</span>
          </button>
        }
      </div>

      <section class="list">
        @for (w of filtered(); track w.id) {
          <article class="item" (click)="toggle(w.id)">
            <span class="dot" [class]="'dot ' + statusOf(w)"></span>
            <div class="spacer">
              <div class="row">
                <b>{{ w.en }}</b>
                <span class="lvl">{{ w.level }}</span>
              </div>
              <p class="muted small">{{ w.it }}</p>
              @if (open() === w.id) {
                <p class="ex small enter">{{ topics[w.topic].emoji }} <i>“{{ w.example }}”</i></p>
              }
            </div>
            <app-speak [text]="open() === w.id ? w.example : w.en" />
          </article>
        } @empty {
          <div class="empty muted">Nessuna parola trovata.</div>
        }
      </section>
    </main>
  `,
  styles: `
    .n {
      opacity: 0.6;
    }
    .list {
      display: flex;
      flex-direction: column;
      background: var(--surface);
      border: 1px solid var(--line);
      border-radius: var(--radius);
      overflow: hidden;
    }
    .item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px 14px;
      border-bottom: 1px solid var(--line);
      cursor: pointer;
    }
    .item:last-child {
      border-bottom: none;
    }
    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: var(--line);
      flex-shrink: 0;
    }
    .dot.learning {
      background: var(--warn);
    }
    .dot.mastered {
      background: var(--good);
    }
    .lvl {
      font-size: 0.68rem;
      font-weight: 800;
      padding: 2px 6px;
      border-radius: 6px;
      background: var(--surface-2);
      color: var(--ink-soft);
    }
    .ex {
      margin-top: 6px;
      color: var(--ink-soft);
    }
  `,
})
export class WordsPage {
  private store = inject(StoreService);
  readonly levels = LEVELS;
  readonly topics = TOPICS;
  readonly statuses: { key: Status; label: string }[] = [
    { key: 'all', label: 'Tutte' },
    { key: 'new', label: '⚪ Nuove' },
    { key: 'learning', label: '🟡 In studio' },
    { key: 'mastered', label: '🟢 Padroneggiate' },
  ];

  readonly query = signal('');
  readonly level = signal<Level | null>(null);
  readonly status = signal<Status>('all');
  readonly open = signal<string | null>(null);

  statusOf(w: Word): Exclude<Status, 'all'> {
    const p = this.store.state().words[w.id];
    if (!p) return 'new';
    return p.box >= MASTERED_BOX ? 'mastered' : 'learning';
  }

  private byLevelAndQuery = computed(() => {
    const q = normalize(this.query());
    const lvl = this.level();
    return WORDS.filter(
      (w) => (!lvl || w.level === lvl) && (!q || normalize(w.en).includes(q) || normalize(w.it).includes(q)),
    );
  });

  readonly counts = computed(() => {
    this.store.state();
    const c = { all: 0, new: 0, learning: 0, mastered: 0 };
    for (const w of this.byLevelAndQuery()) {
      c.all++;
      c[this.statusOf(w)]++;
    }
    return c;
  });

  readonly filtered = computed(() => {
    this.store.state();
    const s = this.status();
    return this.byLevelAndQuery()
      .filter((w) => s === 'all' || this.statusOf(w) === s)
      .sort((a, b) => a.en.replace(/^to /, '').localeCompare(b.en.replace(/^to /, '')));
  });

  toggle(id: string): void {
    this.open.update((o) => (o === id ? null : id));
  }
}
