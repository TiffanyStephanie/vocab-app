import type { Word } from "../types/word";

type LibraryActionsProps = {
  words: Word[];
  onReplaceWords: (words: Word[]) => void;
};

export function LibraryActions({ words, onReplaceWords }: LibraryActionsProps) {
  function handleResetProgress() {
    const confirmed = confirm("确定要重置所有单词的学习进度吗？");

    if (!confirmed) {
      return;
    }

    const nextReviewAt = new Date().toISOString();
    const resetWords = words.map((word) => ({
      ...word,
      level: 0,
      reviewCount: 0,
      correctCount: 0,
      nextReviewAt,
    }));

    onReplaceWords(resetWords);
  }

  function handleClearWords() {
    const confirmed = confirm("确定要清空全部词库吗？");

    if (!confirmed) {
      return;
    }

    onReplaceWords([]);
  }

  return (
    <div>
      <button type="button" onClick={handleResetProgress}>
        重置学习进度
      </button>
      <button type="button" onClick={handleClearWords}>
        清空全部词库
      </button>
    </div>
  );
}
