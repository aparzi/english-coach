import { Component, inject, input } from '@angular/core';
import { SpeechService } from '../core/speech.service';

@Component({
  selector: 'app-speak',
  template: `
    @if (speech.canSpeak) {
      <button
        type="button"
        class="speak"
        [class.large]="size() === 'lg'"
        (click)="$event.stopPropagation(); speech.speak(text())"
        [attr.aria-label]="'Ascolta: ' + text()"
      >
        🔊
      </button>
    }
  `,
  styles: `
    .speak {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      background: var(--blue-soft);
      display: grid;
      place-items: center;
      font-size: 1.05rem;
      flex-shrink: 0;
      transition: transform 0.1s;
    }
    .speak:active {
      transform: scale(0.9);
    }
    .large {
      width: 56px;
      height: 56px;
      font-size: 1.5rem;
    }
  `,
})
export class SpeakButton {
  readonly speech = inject(SpeechService);
  readonly text = input.required<string>();
  readonly size = input<'md' | 'lg'>('md');
}
