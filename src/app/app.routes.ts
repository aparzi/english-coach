import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./pages/home/home').then((m) => m.HomePage) },
  { path: 'learn', loadComponent: () => import('./pages/learn/learn').then((m) => m.LearnPage) },
  {
    path: 'review',
    loadComponent: () => import('./pages/review/review').then((m) => m.ReviewPage),
  },
  {
    path: 'review/play',
    data: { play: true },
    loadComponent: () => import('./pages/review/review').then((m) => m.ReviewPage),
  },
  { path: 'quiz', loadComponent: () => import('./pages/quiz/quiz').then((m) => m.QuizPage) },
  {
    path: 'quiz/play',
    data: { play: true },
    loadComponent: () => import('./pages/quiz/quiz').then((m) => m.QuizPage),
  },
  {
    path: 'listen',
    loadComponent: () => import('./pages/listen/listen').then((m) => m.ListenPage),
  },
  {
    path: 'listen/play',
    data: { play: true },
    loadComponent: () => import('./pages/listen/listen').then((m) => m.ListenPage),
  },
  {
    path: 'dialogues',
    loadComponent: () => import('./pages/dialogues/dialogue-list').then((m) => m.DialogueListPage),
  },
  {
    path: 'dialogues/:id',
    loadComponent: () => import('./pages/dialogues/dialogue-chat').then((m) => m.DialogueChatPage),
  },
  { path: 'words', loadComponent: () => import('./pages/words/words').then((m) => m.WordsPage) },
  {
    path: 'settings',
    loadComponent: () => import('./pages/settings/settings').then((m) => m.SettingsPage),
  },
  { path: '**', redirectTo: '' },
];
