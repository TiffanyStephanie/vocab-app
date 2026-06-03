import { useState, type FormEvent } from "react";
import type { Word } from "../types/word";
import { parseImportedWords } from "../utils/importWords";

type BulkImportFormProps = {
  existingWords: Word[];
  onImportWords: (words: Word[]) => void;
};

export function BulkImportForm({
  existingWords,
  onImportWords,
}: BulkImportFormProps) {
  const [text, setText] = useState("");
  const [successCount, setSuccessCount] = useState(0);
  const [errors, setErrors] = useState<string[]>([]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!text.trim()) {
      setSuccessCount(0);
      setErrors(["请先粘贴单词表"]);
      return;
    }

    const result = parseImportedWords(text, existingWords);

    if (result.words.length > 0) {
      onImportWords(result.words);
      setText("");
    }

    setSuccessCount(result.words.length);
    setErrors(result.errors);
  }

  return (
    <form onSubmit={handleSubmit}>
      <p>每行格式：英文单词&lt;TAB&gt;中文释义&lt;TAB&gt;例句</p>
      <p>例句可选</p>

      <textarea
        value={text}
        onChange={(event) => setText(event.target.value)}
        rows={8}
      />

      <button type="submit">批量导入</button>

      <p>成功导入数量：{successCount}</p>

      {errors.length > 0 ? (
        <ul>
          {errors.map((error) => (
            <li key={error}>{error}</li>
          ))}
        </ul>
      ) : null}
    </form>
  );
}
