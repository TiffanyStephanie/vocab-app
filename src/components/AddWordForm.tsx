import { useState, type FormEvent } from "react";
import type { Word } from "../types/word";

type AddWordFormProps = {
  onAddWord: (word: Word) => void;
};

export function AddWordForm({ onAddWord }: AddWordFormProps) {
  const [word, setWord] = useState("");
  const [meaning, setMeaning] = useState("");
  const [example, setExample] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedWord = word.trim();
    const trimmedMeaning = meaning.trim();
    const trimmedExample = example.trim();

    if (!trimmedWord || !trimmedMeaning) {
      return;
    }

    const now = new Date().toISOString();
    const newWord: Word = {
      id: crypto.randomUUID(),
      word: trimmedWord,
      meaning: trimmedMeaning,
      example: trimmedExample || undefined,
      level: 0,
      reviewCount: 0,
      correctCount: 0,
      nextReviewAt: now,
      createdAt: now,
    };

    onAddWord(newWord);
    setWord("");
    setMeaning("");
    setExample("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        英文单词
        <input
          type="text"
          value={word}
          onChange={(event) => setWord(event.target.value)}
        />
      </label>

      <label>
        中文释义
        <input
          type="text"
          value={meaning}
          onChange={(event) => setMeaning(event.target.value)}
        />
      </label>

      <label>
        例句
        <input
          type="text"
          value={example}
          onChange={(event) => setExample(event.target.value)}
        />
      </label>

      <button type="submit">添加单词</button>
    </form>
  );
}
