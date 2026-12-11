# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

English Coach is a mobile-first Angular 22 PWA for Italian speakers learning English. All UI copy, code comments and the README are in **Italian**; vocabulary/dialogue content is English with Italian translations. Keep new UI strings and comments in Italian to match.

## Git

Non aggiungere la riga "Co-Authored-By" ai commit.

## Commands

```bash
npm install
npm start                     # dev server on http://localhost:4200 (no service worker)
npm run build                 # production build → dist/english-coach/browser (service worker enabled)
npm run watch                 # dev build in watch mode
npm test                      # vitest via @angular/build:unit-test (there are currently no *.spec.ts files)
npx prettier --write .        # formatting: printWidth 100, single quotes, angular parser for .html
```

Offline mode only works in the production build; serve it with e.g. `npx http-server dist/english-coach/browser -p 8080`.

Production budgets in `angular.json`: initial bundle warns at 500kB / errors at 1MB; per-component styles warn at 4kB / error at 8kB. Large inline component styles will fail the build.

## Deployment

Static hosting only. `netlify.toml`, `vercel.json` and `public/_redirects` are preconfigured SPA fallbacks. `.github/workflows/deploy.yml` deploys to GitHub Pages on push to `main`: it computes `--base-href` from the repo name and copies `index.html` to `404.html` for deep links.

## Architecture

Angular 22, standalone components, signals everywhere, **no zone.js**. There is no NgModule and no RxJS beyond `toSignal` in `app.ts`. State changes must go through signals or change detection will not run.

### Routing and shell (`src/app/app.ts`, `app.routes.ts`, `app.config.ts`)
- Every page is lazy-loaded via `loadComponent`. Routes with `data: { play: true }` (`quiz/play`, `review/play`) reuse the same page component as their parent route; the component reads it as `readonly play = input(false)` thanks to `withComponentInputBinding()`. Route params (`dialogues/:id`) arrive the same way (`input.required<string>()`).
- The root `App` renders a bottom tab bar that is hidden in "focus mode", determined by a regex over the current URL (`/learn`, `/quiz/play`, `/review/play`, `/dialogues/:id`). Add new exercise routes to that regex if they should hide the tab bar.
- When running inside an iframe the app switches to `HashLocationStrategy` and disables the service worker.

### State: `core/store.service.ts`
Single root `StoreService` holding one `signal<AppState>` persisted to `localStorage` (key `english-coach-state-v1`) via an `effect`. All derived values (`dueWords`, `streak`, `todayXp`, `masteredCount`, …) are `computed`. Mutations are methods that call `state.update` immutably. If you add a field to `AppState` (`core/models.ts`), also add it to `fresh()`; `load()`/`importJson()` spread `fresh()` first so old saved states stay compatible.

Spaced repetition is a Leitner system: `INTERVALS = [0,1,2,4,7,15,30]` days per box; correct answer → box+1, wrong → box−2 and due today; `MASTERED_BOX = 4`. Streak is only valid if `lastActive` is today or yesterday. Dates are `YYYY-MM-DD` strings built with `util.today()`/`addDays()` (local time, not UTC).

### Content: `src/app/data/`
- `words.ts`: `WORDS` is built from `group(level, topic, rows)` where a row is `[en, it, example]`. Word ids are derived from level + slugified English text, so **renaming a word changes its id and orphans saved progress**. Topics must exist in `TOPICS`. English entries may start with `to ` (verbs) and translations may contain `/` alternatives; both are handled by `util.normalize()` and `questions.checkTyped()`.
- `dialogues.ts`: each `DialogueStep` has 2–3 `options` with `quality: 'best' | 'ok' | 'wrong'` and an Italian `feedback`. Scoring in `dialogue-chat.ts`: best = 100, ok = 70, minus 40 per wrong attempt (floor 30). Free-text/voice answers are matched to options with `util.similarity()` (Levenshtein, threshold 0.55).

### Exercise engine: `core/questions.ts` + `shared/question-view.ts`
`makeQuestion(word, kind)` produces one of five `QuestionKind`s (`en-it`, `it-en`, `listen`, `type`, `gap`); distractors come from same-level (preferring same-topic) words. `gap` is only valid when `blankOut()` finds the word in its example, which `randomKind()` enforces. The `<app-question>` component renders any kind and emits `next` with `{ correct }`; Learn, Quiz and Review pages all compose it with `SessionHeader`/`SessionDone` from `shared/session-header.ts`.

### Speech: `core/speech.service.ts`
Wraps Web Speech API. `canSpeak`/`canListen` are feature flags; templates hide the mic button when `canListen` is false. Voice selection comes from `settings.voiceURI` with en-GB → en-US fallback. `listen()` returns up to 3 alternative transcripts; callers pick the one closest to a valid answer.

### Styling
Global design tokens and shared utility classes (`.page`, `.card`, `.btn`, `.option`, `.chip`, `.stack`, `.row`, `.feedback`, `.text-input`, `.progress-track`, …) live in `src/styles.scss`, including dark mode via `prefers-color-scheme`. Prefer these over new per-component styles (see the 4kB budget above). Fonts are Fraunces (display) and Manrope (body) from `@fontsource-variable`.
