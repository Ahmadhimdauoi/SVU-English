import fs from 'node:fs';
import path from 'node:path';

const DATA_DIR = path.resolve(process.cwd(), 'data');

function collectJsonFiles(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectJsonFiles(fullPath));
    } else if (entry.name.endsWith('.json')) {
      files.push(fullPath);
    }
  }
  return files;
}

const jsonFiles = collectJsonFiles(DATA_DIR);
let totalQuestions = 0;
const errors = [];

for (const filePath of jsonFiles) {
  const relPath = path.relative(process.cwd(), filePath);
  const isNewFormatLevel =
    relPath.startsWith(path.join('data', 'level1')) ||
    relPath.startsWith(path.join('data', 'level2')) ||
    relPath.startsWith(path.join('data', 'level3')) ||
    relPath.startsWith(path.join('data', 'level4')) ||
    relPath.startsWith(path.join('data', 'level5'));

  let parsed;
  try {
    parsed = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (err) {
    errors.push(`${relPath}: Invalid JSON (${err.message})`);
    continue;
  }

  const rawQuestions = Array.isArray(parsed)
    ? parsed
    : parsed && typeof parsed === 'object' && Array.isArray(parsed.questions)
    ? parsed.questions
    : null;

  if (!rawQuestions) {
    errors.push(`${relPath}: Top-level JSON must be an array or an object with a "questions" array`);
    continue;
  }

  const questions = rawQuestions.flat(Infinity);
  if (questions.length === 0) {
    errors.push(`${relPath}: Question array is empty`);
    continue;
  }

  const seenQuestions = new Set();

  questions.forEach((q, idx) => {
    totalQuestions++;
    const label = `${relPath} [index ${idx}]`;

    if (!q || typeof q !== 'object') {
      errors.push(`${label}: Entry is not an object`);
      return;
    }

    if (typeof q.question !== 'string' || q.question.trim().length === 0) {
      errors.push(`${label}: Missing or empty "question"`);
    }

    const opts = q.options ?? q.choices;
    if (!Array.isArray(opts) || opts.length < 2) {
      errors.push(`${label}: Must have at least 2 options`);
    } else {
      const cleaned = opts.map((o) =>
        String(o).replace(/^[a-dA-D][.)]\s+/, '').trim()
      );
      if (cleaned.some((o) => o.length === 0)) {
        errors.push(`${label}: Contains an empty option`);
      }
      if (new Set(cleaned).size !== cleaned.length) {
        errors.push(`${label}: Contains duplicate options`);
      }

      if (typeof q.question === 'string' && q.question.trim().length > 0) {
        const sig = `${q.question.trim().toLowerCase()}||${[...cleaned]
          .map((o) => o.toLowerCase())
          .sort()
          .join('|')}`;
        if (seenQuestions.has(sig)) {
          errors.push(`${label}: Duplicate question and options within file`);
        }
        seenQuestions.add(sig);
      }

      const correctIdx =
        q.correctIndex !== undefined
          ? q.correctIndex
          : q.correct_index !== undefined
          ? q.correct_index
          : typeof q.correctAnswer === 'number'
          ? q.correctAnswer
          : undefined;
      const stringAnswer =
        typeof q.answer === 'string'
          ? q.answer
          : typeof q.correctAnswer === 'string'
          ? q.correctAnswer
          : undefined;

      if (stringAnswer !== undefined) {
        const cleanedAns = stringAnswer.replace(/^[a-dA-D][.)]\s+/, '').trim();
        if (!cleaned.includes(cleanedAns)) {
          errors.push(`${label}: String answer not found in options`);
        }
      } else if (
        typeof correctIdx !== 'number' ||
        !Number.isInteger(correctIdx) ||
        correctIdx < 0 ||
        correctIdx >= opts.length
      ) {
        errors.push(`${label}: Invalid or out-of-range answer index (${correctIdx})`);
      }
    }

    if (isNewFormatLevel) {
      if (typeof q.explanation !== 'string' || q.explanation.trim().length === 0) {
        errors.push(`${label}: Missing Arabic "explanation" required for level1-level5`);
      }
    }
  });
}

if (errors.length > 0) {
  console.error(`Validation failed with ${errors.length} error(s):\n`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `Validated ${jsonFiles.length} JSON files (${totalQuestions} questions) with 0 errors.`
);
