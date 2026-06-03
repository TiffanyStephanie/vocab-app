import { useState } from "react";
import type { ReviewResult, Word } from "../types/word";

type WordCardProps = {
  word: Word;
  onReview: (result: ReviewResult) => void;
};

export function WordCard({ word, onReview }: WordCardProps) {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <div className="word-card">
      <p>当前单词</p>
      <h2>{word.word}</h2>

      {!showAnswer ? (
        <button type="button" onClick={() => setShowAnswer(true)}>
          显示答案
        </button>
      ) : (
        <div>
          <p>释义：{word.meaning}</p>
          {word.example ? <p>例句：{word.example}</p> : null}
          <div>
            <button type="button" onClick={() => onReview("forgot")}>
              不认识
            </button>
            <button type="button" onClick={() => onReview("hard")}>
              模糊
            </button>
            <button type="button" onClick={() => onReview("easy")}>
              认识
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
