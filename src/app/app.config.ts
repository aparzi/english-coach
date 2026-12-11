import { HashLocationStrategy, LocationStrategy, PathLocationStrategy } from '@angular/common';
import { ApplicationConfig, provideBrowserGlobalErrorListeners, isDevMode } from '@angular/core';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';
import { provideServiceWorker } from '@angular/service-worker';

/** Dentro un iframe (anteprime, embed) usiamo il routing con # che funziona ovunque. */
const embedded = typeof window !== 'undefined' && window.self !== window.top;

export const appConfig: ApplicationConfig = {
  providers: [
    { provide: LocationStrategy, useClass: embedded ? HashLocationStrategy : PathLocationStrategy },
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withComponentInputBinding(), withInMemoryScrolling({ scrollPositionRestoration: 'top' })),
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode() && !embedded && 'serviceWorker' in navigator,
      registrationStrategy: 'registerWhenStable:30000',
    }),
  ],
};
