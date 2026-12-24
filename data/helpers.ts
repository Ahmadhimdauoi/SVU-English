import { Question, QuizSettings, TestInfo } from '../types';

export interface JSONQuestion {
  question: string;
  options?: string[];
  choices?: string[];
  correctIndex?: number;
  correct_index?: number;
  correctAnswer?: number | string;
  answer?: string;
  explanation?: string;
}

const OPTION_PREFIX_RE = /^[a-dA-D][.)]\s+/;

function cleanOptionText(option: string): string {
  return String(option).replace(OPTION_PREFIX_RE, '').trim();
}

function extractQuestionsArray(input: any): JSONQuestion[] {
  if (Array.isArray(input)) {
    return input.flat(Infinity);
  }
  if (input && typeof input === 'object' && Array.isArray(input.questions)) {
    return input.questions.flat(Infinity);
  }
  return [];
}

export function convertJSONQuestions(
  json: any,
  difficultyLabel: string,
  startId: number = 1,
  topic?: string
): Question[] {
  const flatJson: JSONQuestion[] = extractQuestionsArray(json);
  return flatJson.map((q, idx) => {
    const rawOpts = q.options || q.choices || [];
    const opts = rawOpts.map(cleanOptionText);

    let answer = "";
    if (typeof q.answer === "string") {
      answer = cleanOptionText(q.answer);
    } else if (typeof q.correctAnswer === "string") {
      answer = cleanOptionText(q.correctAnswer);
    } else {
      const correctIdx =
        q.correctIndex !== undefined
          ? q.correctIndex
          : q.correct_index !== undefined
          ? q.correct_index
          : typeof q.correctAnswer === "number"
          ? q.correctAnswer
          : undefined;

      if (correctIdx !== undefined && opts[correctIdx] !== undefined) {
        answer = opts[correctIdx];
      }
    }

    return {
      id: startId + idx,
      difficulty_label: difficultyLabel,
      question: q.question,
      options: opts,
      answer: answer,
      explanation: q.explanation,
      ...(topic ? { topic } : {}),
    };
  });
}

function getQuestionSignature(q: Question): string {
  const normalizedQ = q.question
    .replace(/^(Ch\d+\s*-\s*\d+\.\s*|Q\d+\.\s*)/i, '')
    .trim()
    .toLowerCase();
  const sortedOpts = q.options
    .map((o) => o.trim().toLowerCase())
    .sort()
    .join('|');
  return `${normalizedQ}||${sortedOpts}`;
}

/**
 * Combines lesson/model tests into a single deduplicated comprehensive question bank
 * with unique IDs and preserves each question's source title as its topic.
 */
export function buildComprehensiveQuestions(lessonTests: TestInfo[]): Question[] {
  const seen = new Set<string>();
  const result: Question[] = [];
  let nextId = 1;

  for (const test of lessonTests) {
    for (const q of test.questions) {
      const sig = getQuestionSignature(q);
      if (seen.has(sig)) continue;
      seen.add(sig);
      result.push({
        ...q,
        id: nextId++,
        topic: q.topic || test.title,
      });
    }
  }

  return result;
}

function fisherYatesShuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function hasPositionalOption(options: string[]): boolean {
  return options.some((opt) =>
    /\b(all of the above|none of the above|both [a-d] and [a-d])\b/i.test(opt)
  );
}

/**
 * Prepares questions for a quiz session with optional balanced sampling,
 * question shuffling, and option shuffling.
 */
export function prepareQuizQuestions(
  questions: Question[],
  settings: Partial<QuizSettings> = {}
): Question[] {
  const {
    shuffleQuestions = false,
    shuffleOptions = true,
    questionLimit,
  } = settings;

  let selected = [...questions];

  // If limiting questions (e.g. quick comprehensive test), sample evenly across topics
  if (questionLimit && questionLimit > 0 && questionLimit < selected.length) {
    const groups = new Map<string, Question[]>();
    for (const q of selected) {
      const key = q.topic || '__default__';
      const list = groups.get(key) || [];
      list.push(q);
      groups.set(key, list);
    }

    const buckets = Array.from(groups.values()).map((bucket) =>
      fisherYatesShuffle(bucket)
    );
    const sampled: Question[] = [];
    let round = 0;

    while (sampled.length < questionLimit) {
      let addedInRound = false;
      for (const bucket of buckets) {
        if (round < bucket.length && sampled.length < questionLimit) {
          sampled.push(bucket[round]);
          addedInRound = true;
        }
      }
      if (!addedInRound) break;
      round++;
    }
    selected = sampled;
  }

  if (shuffleQuestions) {
    selected = fisherYatesShuffle(selected);
  }

  if (shuffleOptions) {
    selected = selected.map((q) => {
      if (q.options.length <= 1 || hasPositionalOption(q.options)) {
        return q;
      }
      return {
        ...q,
        options: fisherYatesShuffle(q.options),
      };
    });
  }

  return selected;
}
