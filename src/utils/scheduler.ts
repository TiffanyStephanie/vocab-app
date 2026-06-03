import type { ReviewResult, Word } from "../types/word";

const DAY_IN_MS = 24 * 60 * 60 * 1000;

function getFutureDate(days: number): string {
  return new Date(Date.now() + days * DAY_IN_MS).toISOString();
}

export function updateWordAfterReview(
  word: Word,
  result: ReviewResult,
): Word {
  const reviewCount = word.reviewCount + 1;

  if (result === "forgot") {
    return {
      ...word,
      level: 0,
      reviewCount,
      nextReviewAt: getFutureDate(1),
    };
  }

  const level = word.level + 1;
  const daysUntilNextReview = result === "hard" ? 2 : 2 ** level;

  return {
    ...word,
    level,
    reviewCount,
    correctCount: word.correctCount + 1,
    nextReviewAt: getFutureDate(daysUntilNextReview),
  };
}
