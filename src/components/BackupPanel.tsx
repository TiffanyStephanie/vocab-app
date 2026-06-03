import { useState, type ChangeEvent } from "react";
import type { Word } from "../types/word";

type BackupPanelProps = {
  words: Word[];
  onRestoreWords: (words: Word[]) => void;
};

function isWord(value: unknown): value is Word {
  if (!value || typeof value !== "object") {
    return false;
  }

  const word = value as Record<string, unknown>;

  return (
    typeof word.id === "string" &&
    typeof word.word === "string" &&
    typeof word.meaning === "string" &&
    (word.example === undefined || typeof word.example === "string") &&
    typeof word.level === "number" &&
    typeof word.reviewCount === "number" &&
    typeof word.correctCount === "number" &&
    typeof word.nextReviewAt === "string" &&
    typeof word.createdAt === "string"
  );
}

function isWordArray(value: unknown): value is Word[] {
  return Array.isArray(value) && value.every(isWord);
}

export function BackupPanel({ words, onRestoreWords }: BackupPanelProps) {
  const [error, setError] = useState("");

  function handleExport() {
    const json = JSON.stringify(words, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "vocab-backup.json";
    link.click();

    URL.revokeObjectURL(url);
  }

  function handleImport(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      try {
        const parsedJson: unknown = JSON.parse(String(reader.result));

        if (!isWordArray(parsedJson)) {
          setError("文件格式错误");
          return;
        }

        setError("");
        onRestoreWords(parsedJson);
      } catch {
        setError("文件格式错误");
      } finally {
        event.target.value = "";
      }
    };

    reader.onerror = () => {
      setError("文件读取失败");
      event.target.value = "";
    };

    reader.readAsText(file);
  }

  return (
    <div>
      <button type="button" onClick={handleExport}>
        导出词库
      </button>

      <input type="file" accept="application/json" onChange={handleImport} />

      {error ? <p>{error}</p> : null}
    </div>
  );
}
