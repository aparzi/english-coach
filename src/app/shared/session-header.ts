import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-session-header',
  imports: [RouterLink],
  template: `
    <header class="topbar">
      <a [routerLink]="back()" class="icon-btn" aria-label="Esci">✕</a>
      <div class="progress-track">
        <div class="progress-fill" [style.width.%]="(value() / Math.max(total(), 1)) * 100"></div>
      </div>
      <span class="count small muted">{{ value() }}/{{ total() }}</span>
      <a routerLink="/" class="icon-btn" aria-label="Torna alla home" title="Home">🏠</a>
    </header>
  `,
  styles: `
    .count {
      min-width: 38px;
      text-align: right;
      font-weight: 700;
    }
  `,
})
export class SessionHeader {
  readonly value = input.required<number>();
  readonly total = input.required<number>();
  readonly back = input('/');
  protected readonly Math = Math;
}

@Component({
  selector: 'app-session-done',
  imports: [RouterLink],
  template: `
    <section class="done enter">
      <div class="trophy">{{ emoji() }}</div>
      <h1>{{ title() }}</h1>
      <p class="muted">{{ subtitle() }}</p>
      <div class="stats">
        <div class="stat"><b>+{{ xp() }}</b><span>XP</span></div>
        @if (accuracy() !== null) {
          <div class="stat"><b>{{ accuracy() }}%</b><span>precisione</span></div>
        }
      </div>
      <div class="stack actions">
        <ng-content />
        <a routerLink="/" class="btn ghost">Torna alla home</a>
      </div>
    </section>
  `,
  styles: `
    .done {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      gap: 10px;
    }
    .trophy {
      font-size: 4.5rem;
      animation: pop 0.5s ease;
    }
    .stats {
      display: flex;
      gap: 12px;
      margin: 14px 0;
    }
    .stat {
      background: var(--surface);
      border: 1px solid var(--line);
      border-radius: 18px;
      padding: 12px 20px;
      display: flex;
      flex-direction: column;
      min-width: 110px;
    }
    .stat b {
      font-family: var(--display);
      font-size: 1.7rem;
    }
    .stat span {
      font-size: 0.8rem;
      color: var(--ink-soft);
      font-weight: 700;
    }
    .actions {
      width: 100%;
      margin-top: 10px;
    }
  `,
})
export class SessionDone {
  readonly emoji = input('🏆');
  readonly title = input('Ben fatto!');
  readonly subtitle = input('');
  readonly xp = input(0);
  readonly accuracy = input<number | null>(null);
}
