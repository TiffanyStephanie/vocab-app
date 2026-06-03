import type { Word } from "../types/word";

type ParseImportedWordsResult = {
  words: Word[];
  errors: string[];
};

export function parseImportedWords(
  text: string,
  existingWords: Word[],
): ParseImportedWordsResult {
  const words: Word[] = [];
  const errors: string[] = [];
  const existingWordSet = new Set(
    existingWords.map((word) => word.word.trim().toLowerCase()),
  );

  text.split(/\r?\n/).forEach((line, index) => {
    const lineNumber = index + 1;

    if (!line.trim()) {
      return;
    }

    const columns = line.split("\t");

    if (columns.length < 2 || columns.length > 3) {
      errors.push(`第 ${lineNumber} 行格式错误`);
      return;
    }

    const importedWord = columns[0].trim();
    const meaning = columns[1].trim();
    const example = columns[2]?.trim();

    if (!importedWord || !meaning) {
      errors.push(`第 ${lineNumber} 行单词或释义不能为空`);
      return;
    }

    const normalizedWord = importedWord.toLowerCase();

    if (existingWordSet.has(normalizedWord)) {
      errors.push(`第 ${lineNumber} 行重复，已跳过`);
      return;
    }

    const now = new Date().toISOString();

    words.push({
      id: crypto.randomUUID(),
      word: importedWord,
      meaning,
      example: example || undefined,
      level: 0,
      reviewCount: 0,
      correctCount: 0,
      nextReviewAt: now,
      createdAt: now,
    });

    existingWordSet.add(normalizedWord);
  });

  return { words, errors };
}
