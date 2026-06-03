import type { Word } from "../types/word";

export type PracticeMode = "today" | "all" | "weak" | "unreviewed";

function getDateTime(value: string): number {
  const time = new Date(value).getTime();

  return Number.isNaN(time) ? 0 : time;
}

function isExcluded(word: Word, excludedIds?: Set<string>): boolean {
  return excludedIds?.has(word.id) ?? false;
}

export function getPracticeWords(
  words: Word[],
  mode: PracticeMode,
  excludedIds?: Set<string>,
): Word[] {
  const now = Date.now();

  return words
    .filter((word) => {
      if (isExcluded(word, excludedIds)) {
        return false;
      }

      if (mode === "today") {
        return getDateTime(word.nextReviewAt) <= now;
      }

      if (mode === "weak") {
        return (
          word.reviewCount > 0 &&
          (word.level <= 1 || word.correctCount / word.reviewCount < 0.6)
        );
      }

      if (mode === "unreviewed") {
        return word.reviewCount === 0;
      }

      return true;
    })
    .toSorted(
      (firstWord, secondWord) =>
        getDateTime(firstWord.nextReviewAt) - getDateTime(secondWord.nextReviewAt),
    );
}
