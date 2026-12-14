import { Word } from './models';
import { WORDS } from '../data/words';
import { blankOut, normalize, sample, shuffle, similarity } from './util';

export type QuestionKind = 'en-it' | 'it-en' | 'listen' | 'type' | 'gap' | 'dictation';

export interface Question {
  kind: QuestionKind;
  word: Word;
  title: string;
  prompt: string;
  speak?: string;
  options: string[];
  answer: string;
}

const TITLES: Record<QuestionKind, string> = {
  'en-it': 'Cosa significa?',
  'it-en': 'Come si dice in inglese?',
  listen: 'Ascolta e scegli',
  type: 'Scrivi in inglese',
  gap: 'Completa la frase',
  dictation: 'Ascolta e scrivi la frase',
};

function distractors(word: Word, field: 'en' | 'it', n = 3): string[] {
  const sameLevel = WORDS.filter(
    (w) => w.id !== word.id && w.level === word.level && w[field] !== word[field],
  );
  const sameTopic = sameLevel.filter((w) => w.topic === word.topic);
  // un po' di parole dello stesso argomento rendono il quiz meno banale
  const pick = [...sample(sameTopic, 2), ...sample(sameLevel, 6)].map((w) => w[field]);
  return [...new Set(pick)].slice(0, n);
}

export function makeQuestion(word: Word, kind: QuestionKind): Question {
  switch (kind) {
    case 'en-it':
      return {
        kind,
        word,
        title: TITLES[kind],
        prompt: word.en,
        speak: word.en,
        options: shuffle([word.it, ...distractors(word, 'it')]),
        answer: word.it,
      };
    case 'it-en':
      return {
        kind,
        word,
        title: TITLES[kind],
        prompt: word.it,
        options: shuffle([word.en, ...distractors(word, 'en')]),
        answer: word.en,
      };
    case 'listen':
      return {
        kind,
        word,
        title: TITLES[kind],
        prompt: '',
        speak: word.en,
        options: shuffle([word.en, ...distractors(word, 'en')]),
        answer: word.en,
      };
    case 'type':
      return { kind, word, title: TITLES[kind], prompt: word.it, options: [], answer: word.en };
    case 'dictation':
      return {
        kind,
        word,
        title: TITLES[kind],
        prompt: '',
        speak: word.example,
        options: [],
        answer: word.example,
      };
    case 'gap': {
      const gapped = blankOut(word.example, word.en) ?? word.example;
      const base = word.en.replace(/^to /, '');
      return {
        kind,
        word,
        title: TITLES[kind],
        prompt: gapped,
        options: shuffle([base, ...distractors(word, 'en').map((d) => d.replace(/^to /, ''))]),
        answer: base,
      };
    }
  }
}

/** Sceglie un tipo di domanda adatto alla parola. */
export function randomKind(word: Word, allowed: QuestionKind[]): QuestionKind {
  const ok = allowed.filter((k) => k !== 'gap' || blankOut(word.example, word.en) !== null);
  return ok[Math.floor(Math.random() * ok.length)];
}

/** Verifica una risposta scritta con tolleranza per piccoli errori di battitura. */
export function checkTyped(input: string, answer: string): 'exact' | 'close' | 'wrong' {
  const a = normalize(input);
  const b = normalize(answer);
  if (!a) return 'wrong';
  if (a === b) return 'exact';
  // accetta anche una delle alternative separate da "/"
  if (b.split('/').some((x) => x.trim() === a)) return 'exact';
  return similarity(a, b) >= 0.8 ? 'close' : 'wrong';
}
