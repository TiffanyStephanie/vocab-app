import type { Word } from "../types/word";

type WordListProps = {
  words: Word[];
  onDeleteWord: (id: string) => void;
  emptyMessage?: string;
};

function formatNextReviewAt(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "时间格式错误";
  }

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");

  return `${year}-${month}-${day} ${hours}:${minutes}`;
}

export function WordList({
  words,
  onDeleteWord,
  emptyMessage = "还没有添加单词",
}: WordListProps) {
  if (words.length === 0) {
    return <p>{emptyMessage}</p>;
  }

  return (
    <ul className="word-list">
      {words.map((word) => (
        <li key={word.id}>
          <div>
            <strong>{word.word}</strong>
            <p>{word.meaning}</p>
            <p>掌握等级：{word.level}</p>
            <p>复习次数：{word.reviewCount}</p>
            <p>认识次数：{word.correctCount}</p>
            <p>下次复习时间：{formatNextReviewAt(word.nextReviewAt)}</p>
          </div>
          <button type="button" onClick={() => onDeleteWord(word.id)}>
            删除
          </button>
        </li>
      ))}
    </ul>
  );
}
