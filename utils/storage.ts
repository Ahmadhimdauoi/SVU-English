import { SavedTestProgress } from '../types';

const STORAGE_KEY = 'svu_english_progress_v1';

type AllProgress = Record<string, Record<string, SavedTestProgress>>;

function readStorage(): AllProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function writeStorage(data: AllProgress): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota / privacy mode failures
  }
}

export function getLevelProgress(
  levelId: number
): Record<string, SavedTestProgress> {
  const all = readStorage();
  return all[String(levelId)] || {};
}

export function saveTestProgress(
  levelId: number,
  testId: string,
  percentage: number
): void {
  const all = readStorage();
  const levelKey = String(levelId);
  const levelProgress = all[levelKey] || {};
  const previous = levelProgress[testId];

  levelProgress[testId] = {
    bestPercentage: previous
      ? Math.max(previous.bestPercentage, percentage)
      : percentage,
    lastPercentage: percentage,
    attempts: (previous?.attempts || 0) + 1,
    lastCompletedAt: new Date().toISOString(),
  };

  all[levelKey] = levelProgress;
  writeStorage(all);
}
