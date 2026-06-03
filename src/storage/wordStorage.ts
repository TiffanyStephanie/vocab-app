import type { Word } from "../types/word";

const STORAGE_KEY = "vocab-app-words";

function readStoredWords(): Word[] {
  try {
    const storedWords = localStorage.getItem(STORAGE_KEY);

    if (!storedWords) {
      return [];
    }

    const parsedWords: unknown = JSON.parse(storedWords);

    if (!Array.isArray(parsedWords)) {
      return [];
    }

    return parsedWords as Word[];
  } catch {
    return [];
  }
}

export function getWords(): Word[] {
  return readStoredWords();
}

export function saveWords(words: Word[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(words));
  } catch {
    // Ignore storage failures so the app does not crash if localStorage is unavailable.
  }
}

export function addWord(word: Word): Word[] {
  const words = getWords();
  const updatedWords = [...words, word];

  saveWords(updatedWords);

  return updatedWords;
}

export function updateWord(word: Word): Word[] {
  const words = getWords();
  const updatedWords = words.map((currentWord) =>
    currentWord.id === word.id ? word : currentWord,
  );

  saveWords(updatedWords);

  return updatedWords;
}

export function deleteWord(id: string): Word[] {
  const words = getWords();
  const updatedWords = words.filter((word) => word.id !== id);

  saveWords(updatedWords);

  return updatedWords;
}
