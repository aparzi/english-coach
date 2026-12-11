import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DIALOGUES } from '../../data/dialogues';
import { StoreService } from '../../core/store.service';
import { LEVELS } from '../../data/words';

@Component({
  selector: 'app-dialogue-list',
  imports: [RouterLink],
  template: `
    <main class="page">
      <header>
        <p class="eyebrow">Conversazioni simulate</p>
        <h1>Dialoghi</h1>
        <p class="muted small intro">
          Situazioni reali: rispondi scegliendo, scrivendo o parlando al microfono. Ti correggo strada facendo.
        </p>
      </header>

      @for (lvl of levels; track lvl) {
        @if (byLevel(lvl).length) {
          <section class="stack">
            <p class="eyebrow">Livello {{ lvl }}</p>
            @for (d of byLevel(lvl); track d.id; let i = $index) {
              <a [routerLink]="['/dialogues', d.id]" class="card dlg enter" [style.animation-delay.ms]="i * 40">
                <span class="emoji">{{ d.emoji }}</span>
                <div class="spacer">
                  <h3>{{ d.title }}</h3>
                  <p class="muted small">{{ d.partner }} · {{ d.steps.length }} battute</p>
                </div>
                @if (store.state().dialoguesDone[d.id] !== undefined) {
                  <span class="score" [class.top]="store.state().dialoguesDone[d.id] >= 90">
                    {{ store.state().dialoguesDone[d.id] }}%
                  </span>
                } @else {
                  <span class="go">→</span>
                }
              </a>
            }
          </section>
        }
      }
    </main>
  `,
  styles: `
    .intro {
      margin-top: 6px;
    }
    .dlg {
      display: flex;
      align-items: center;
      gap: 14px;
      padding: 14px 16px;
      transition: transform 0.1s;
    }
    .dlg:active {
      transform: scale(0.98);
    }
    .emoji {
      width: 52px;
      height: 52px;
      border-radius: 16px;
      background: var(--blue-soft);
      display: grid;
      place-items: center;
      font-size: 1.7rem;
      flex-shrink: 0;
    }
    .score {
      font-weight: 800;
      font-size: 0.85rem;
      padding: 6px 10px;
      border-radius: 12px;
      background: var(--warn-soft);
    }
    .score.top {
      background: var(--good-soft);
      color: var(--good);
    }
    .go {
      font-size: 1.3rem;
      color: var(--ink-soft);
    }
  `,
})
export class DialogueListPage {
  readonly store = inject(StoreService);
  readonly levels = LEVELS;
  byLevel(l: string) {
    return DIALOGUES.filter((d) => d.level === l);
  }
}
