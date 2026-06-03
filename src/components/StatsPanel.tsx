import type { Word } from "../types/word";

type StatsPanelProps = {
  words: Word[];
};

export function StatsPanel({ words }: StatsPanelProps) {
  const now = Date.now();
  const todayReviewCount = words.filter((word) => {
    const nextReviewTime = new Date(word.nextReviewAt).getTime();

    return nextReviewTime <= now;
  }).length;
  const unreviewedCount = words.filter((word) => word.reviewCount === 0).length;
  const masteredCount = words.filter((word) => word.level >= 3).length;
  const totalReviewCount = words.reduce(
    (total, word) => total + word.reviewCount,
    0,
  );
  const totalCorrectCount = words.reduce(
    (total, word) => total + word.correctCount,
    0,
  );
  const correctRate =
    totalReviewCount === 0
      ? "0%"
      : `${Math.round((totalCorrectCount / totalReviewCount) * 100)}%`;

  return (
    <dl className="stats-panel">
      <div>
        <dt>总单词数</dt>
        <dd>{words.length}</dd>
      </div>
      <div>
        <dt>今日待复习数</dt>
        <dd>{todayReviewCount}</dd>
      </div>
      <div>
        <dt>未复习词数</dt>
        <dd>{unreviewedCount}</dd>
      </div>
      <div>
        <dt>已掌握词数</dt>
        <dd>{masteredCount}</dd>
      </div>
      <div>
        <dt>总复习次数</dt>
        <dd>{totalReviewCount}</dd>
      </div>
      <div>
        <dt>总认识次数</dt>
        <dd>{totalCorrectCount}</dd>
      </div>
      <div>
        <dt>正确认识率</dt>
        <dd>{correctRate}</dd>
      </div>
    </dl>
  );
}
