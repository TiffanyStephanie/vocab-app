export type ReviewResult = "forgot" | "hard" | "easy";

export type Word = {
  id: string;
  word: string;
  meaning: string;
  example?: string;
  level: number;
  reviewCount: number;
  correctCount: number;
  nextReviewAt: string;
  createdAt: string;
};
