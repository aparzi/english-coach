import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StoreService } from '../../core/store.service';
import { WORDS, TOPICS } from '../../data/words';
import { DIALOGUES } from '../../data/dialogues';
import { SpeakButton } from '../../shared/speak-button';

@Component({
  selector: 'app-home',
  imports: [RouterLink, SpeakButton],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class HomePage {
  readonly store = inject(StoreService);

  readonly greeting = computed(() => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 18) return 'Good afternoon';
    return 'Good evening';
  });

  readonly ring = computed(() => {
    const c = 2 * Math.PI * 34;
    return { c, offset: c * (1 - this.store.goalProgress()) };
  });

  readonly wordOfDay = computed(() => {
    const d = new Date();
    const seed = d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate();
    const level = this.store.settings().level;
    const pool = WORDS.filter((w) => w.level === level);
    return pool[(seed * 7919) % pool.length];
  });

  readonly topicOf = (t: string) => TOPICS[t];

  readonly newAvailable = computed(
    () => WORDS.filter((w) => w.level === this.store.settings().level && !this.store.state().words[w.id]).length,
  );

  readonly dialoguesDone = computed(() => Object.keys(this.store.state().dialoguesDone).length);
  readonly dialoguesTotal = DIALOGUES.length;
  readonly totalWords = WORDS.length;
}
