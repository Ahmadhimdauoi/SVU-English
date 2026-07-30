import { Question } from '../types';

export interface JSONQuestion {
  question: string;
  options?: string[];
  choices?: string[];
  correctIndex?: number;
  correct_index?: number;
  answer?: string;
  explanation?: string;
}

export function convertJSONQuestions(
  json: any[],
  difficultyLabel: string,
  startId: number = 1
): Question[] {
  const flatJson: JSONQuestion[] = json.flat(Infinity);
  return flatJson.map((q, idx) => {
    const opts = q.options || q.choices || [];
    let answer = "";
    if (typeof q.answer === "string") {
      answer = q.answer;
    } else {
      const correctIdx = q.correctIndex !== undefined ? q.correctIndex : q.correct_index;
      if (correctIdx !== undefined && opts && opts[correctIdx] !== undefined) {
        answer = opts[correctIdx];
      }
    }
    return {
      id: startId + idx,
      difficulty_label: difficultyLabel,
      question: q.question,
      options: opts,
      answer: answer,
      explanation: q.explanation
    };
  });
}
