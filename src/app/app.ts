import { Component, computed, inject } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';
import { StoreService } from './core/store.service';
import { UpdateService } from './core/update.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    @if (update.updateReady()) {
      <div class="update-banner">
        <span>🚀 Nuova versione disponibile</span>
        <button class="btn" type="button" (click)="update.activate()">Aggiorna</button>
      </div>
    }
    <router-outlet />
    @if (!focusMode()) {
      <nav class="tabbar">
        @for (t of tabs; track t.path) {
          <a
            [routerLink]="t.path"
            routerLinkActive="on"
            [routerLinkActiveOptions]="{ exact: t.path === '/' }"
            class="tab"
          >
            <span class="ico">{{ t.icon }}</span>
            <span class="lbl">{{ t.label }}</span>
            @if (t.path === '/review' && due() > 0) {
              <span class="badge">{{ due() > 99 ? '99+' : due() }}</span>
            }
          </a>
        }
      </nav>
    }
  `,
  styles: `
    .tabbar {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 10;
      display: flex;
      justify-content: space-around;
      padding: 6px 6px calc(env(safe-area-inset-bottom) + 6px);
      background: color-mix(in srgb, var(--surface) 88%, transparent);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      border-top: 1px solid var(--line);
    }
    .tab {
      position: relative;
      flex: 1;
      max-width: 110px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
      padding: 6px 0;
      border-radius: 14px;
      color: var(--ink-soft);
      font-size: 0.7rem;
      font-weight: 700;
      transition:
        background 0.2s,
        color 0.2s;
    }
    .ico {
      font-size: 1.35rem;
      filter: grayscale(0.9);
      opacity: 0.7;
      transition:
        filter 0.2s,
        opacity 0.2s,
        transform 0.2s;
    }
    .tab.on {
      color: var(--ink);
      background: var(--surface-2);
    }
    .tab.on .ico {
      filter: none;
      opacity: 1;
      transform: translateY(-1px) scale(1.08);
    }
    .badge {
      position: absolute;
      top: 2px;
      right: calc(50% - 26px);
      min-width: 18px;
      height: 18px;
      padding: 0 5px;
      border-radius: 9px;
      background: var(--accent);
      color: #fff;
      font-size: 0.66rem;
      display: grid;
      place-items: center;
    }
    .update-banner {
      position: fixed;
      top: calc(env(safe-area-inset-top) + 10px);
      left: 14px;
      right: 14px;
      z-index: 20;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 10px 10px 10px 16px;
      border-radius: 16px;
      background: var(--ink);
      color: var(--bg);
      font-weight: 700;
      font-size: 0.88rem;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
    }
    .update-banner .btn {
      width: auto;
      flex-shrink: 0;
      padding: 8px 14px;
      min-height: auto;
      box-shadow: none;
    }
  `,
})
export class App {
  private router = inject(Router);
  private store = inject(StoreService);
  readonly update = inject(UpdateService);

  readonly tabs = [
    { path: '/', icon: '🏡', label: 'Home' },
    { path: '/review', icon: '🃏', label: 'Ripasso' },
    { path: '/quiz', icon: '🎯', label: 'Quiz' },
    { path: '/dialogues', icon: '💬', label: 'Dialoghi' },
    { path: '/listen', icon: '👂', label: 'Ascolto' },
  ];

  readonly due = computed(() => this.store.dueWords().length);

  private url = toSignal(
    this.router.events.pipe(
      filter((e) => e instanceof NavigationEnd),
      map((e) => (e as NavigationEnd).urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  /** Durante un esercizio nascondiamo la tab bar per concentrarsi. */
  readonly focusMode = computed(() => {
    const u = this.url();
    return /^\/(learn|quiz\/play|listen\/play|review\/play|dialogues\/[^/]+)/.test(u);
  });
}
