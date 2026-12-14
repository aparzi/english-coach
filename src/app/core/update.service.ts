import { Injectable, inject, signal } from '@angular/core';
import { SwUpdate, VersionReadyEvent } from '@angular/service-worker';

/** Rileva nuove versioni dell'app scaricate dal service worker e le attiva su richiesta. */
@Injectable({ providedIn: 'root' })
export class UpdateService {
  private swUpdate = inject(SwUpdate);

  readonly updateReady = signal(false);

  constructor() {
    if (!this.swUpdate.isEnabled) return;

    this.swUpdate.versionUpdates.subscribe((evt) => {
      if ((evt as VersionReadyEvent).type === 'VERSION_READY') this.updateReady.set(true);
    });

    // riaprendo l'app dal multitasking (senza una vera chiusura) il service worker
    // non controlla da solo: lo forziamo quando la pagina torna visibile.
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') this.swUpdate.checkForUpdate();
    });
  }

  activate(): void {
    this.swUpdate.activateUpdate().finally(() => document.location.reload());
  }
}
