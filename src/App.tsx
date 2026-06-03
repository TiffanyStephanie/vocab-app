import { useMemo, useState } from "react";
import "./App.css";
import { AddWordForm } from "./components/AddWordForm";
import { BackupPanel } from "./components/BackupPanel";
import { BulkImportForm } from "./components/BulkImportForm";
import { LibraryActions } from "./components/LibraryActions";
import { StatsPanel } from "./components/StatsPanel";
import { WordCard } from "./components/WordCard";
import { WordList } from "./components/WordList";
import {
  addWord,
  deleteWord,
  getWords,
  saveWords,
  updateWord,
} from "./storage/wordStorage";
import type { ReviewResult, Word } from "./types/word";
import {
  getPracticeWords,
  type PracticeMode,
} from "./utils/practiceFilters";
import { updateWordAfterReview } from "./utils/scheduler";

type WordListFilter = "all" | "today" | "unreviewed" | "mastered";
type WordListSort = "createdAt" | "nextReviewAt" | "level";

function getDateTime(value: string): number {
  const time = new Date(value).getTime();

  return Number.isNaN(time) ? 0 : time;
}

function App() {
  const [words, setWords] = useState<Word[]>(() => getWords());
  const [reviewTimestamp, setReviewTimestamp] = useState(() => Date.now());
  const [practiceMode, setPracticeMode] = useState<PracticeMode>("today");
  const [reviewedSessionIds, setReviewedSessionIds] = useState<Set<string>>(
    () => new Set(),
  );
  const [wordSearch, setWordSearch] = useState("");
  const [wordListFilter, setWordListFilter] =
    useState<WordListFilter>("all");
  const [wordListSort, setWordListSort] =
    useState<WordListSort>("createdAt");

  const practiceWords = useMemo(() => {
    return getPracticeWords(words, practiceMode, reviewedSessionIds);
  }, [practiceMode, reviewTimestamp, reviewedSessionIds, words]);

  const currentReviewWord = practiceWords[0];
  const reviewTotal = reviewedSessionIds.size + practiceWords.length;
  const currentReviewIndex = reviewedSessionIds.size + 1;

  const displayedWords = useMemo(() => {
    const normalizedSearch = wordSearch.trim().toLowerCase();

    return words
      .filter((word) => {
        if (!normalizedSearch) {
          return true;
        }

        return (
          word.word.toLowerCase().includes(normalizedSearch) ||
          word.meaning.toLowerCase().includes(normalizedSearch)
        );
      })
      .filter((word) => {
        if (wordListFilter === "today") {
          return getDateTime(word.nextReviewAt) <= reviewTimestamp;
        }

        if (wordListFilter === "unreviewed") {
          return word.reviewCount === 0;
        }

        if (wordListFilter === "mastered") {
          return word.level >= 3;
        }

        return true;
      })
      .toSorted((firstWord, secondWord) => {
        if (wordListSort === "nextReviewAt") {
          return (
            getDateTime(firstWord.nextReviewAt) -
            getDateTime(secondWord.nextReviewAt)
          );
        }

        if (wordListSort === "level") {
          return secondWord.level - firstWord.level;
        }

        return (
          getDateTime(secondWord.createdAt) - getDateTime(firstWord.createdAt)
        );
      });
  }, [reviewTimestamp, wordListFilter, wordListSort, wordSearch, words]);

  function handleAddWord(word: Word) {
    const updatedWords = addWord(word);
    setWords(updatedWords);
    setReviewTimestamp(Date.now());
  }

  function handleDeleteWord(id: string) {
    const updatedWords = deleteWord(id);
    setWords(updatedWords);
    setReviewedSessionIds((ids) => {
      const nextIds = new Set(ids);

      nextIds.delete(id);

      return nextIds;
    });
  }

  function handleImportWords(importedWords: Word[]) {
    const nextWords = [...words, ...importedWords];

    saveWords(nextWords);
    setWords(nextWords);
    setReviewTimestamp(Date.now());
  }

  function handleRestoreWords(restoredWords: Word[]) {
    saveWords(restoredWords);
    setWords(restoredWords);
    setReviewedSessionIds(new Set());
    setReviewTimestamp(Date.now());
  }

  function handleReplaceWords(nextWords: Word[]) {
    saveWords(nextWords);
    setWords(nextWords);
    setReviewedSessionIds(new Set());
    setReviewTimestamp(Date.now());
  }

  function handlePracticeModeChange(nextPracticeMode: PracticeMode) {
    setPracticeMode(nextPracticeMode);
    setReviewedSessionIds(new Set());
    setReviewTimestamp(Date.now());
  }

  function handleReview(result: ReviewResult) {
    if (!currentReviewWord) {
      return;
    }

    const reviewedWord = updateWordAfterReview(currentReviewWord, result);
    const updatedWords = updateWord(reviewedWord);
    setWords(updatedWords);
    setReviewedSessionIds((ids) => {
      const nextIds = new Set(ids);

      nextIds.add(currentReviewWord.id);

      return nextIds;
    });
    setReviewTimestamp(Date.now());
  }

  function getPracticeEmptyMessage() {
    if (practiceMode === "all") {
      return "没有可练习的单词";
    }

    if (practiceMode === "weak") {
      return "暂无薄弱词";
    }

    if (practiceMode === "unreviewed") {
      return "暂无未复习单词";
    }

    return "今天没有需要复习的单词";
  }

  return (
    <main className="app">
      <h1>背单词</h1>

      <section className="app-section">
        <h2>学习统计</h2>
        <StatsPanel words={words} />
      </section>

      <section className="app-section">
        <h2>添加单词</h2>
        <AddWordForm onAddWord={handleAddWord} />
      </section>

      <section className="app-section">
        <h2>批量导入单词</h2>
        <BulkImportForm
          existingWords={words}
          onImportWords={handleImportWords}
        />
      </section>

      <section className="app-section">
        <h2>数据备份</h2>
        <BackupPanel words={words} onRestoreWords={handleRestoreWords} />
      </section>

      <section className="app-section">
        <h2>词库管理</h2>
        <LibraryActions words={words} onReplaceWords={handleReplaceWords} />
      </section>

      <section className="app-section">
        <h2>今日复习</h2>
        <label className="practice-mode-control">
          复习模式
          <select
            value={practiceMode}
            onChange={(event) =>
              handlePracticeModeChange(event.target.value as PracticeMode)
            }
          >
            <option value="today">今日复习</option>
            <option value="all">全部练习</option>
            <option value="weak">薄弱词练习</option>
            <option value="unreviewed">未复习词练习</option>
          </select>
        </label>
        <p className="review-summary">当前模式待练习总数：{reviewTotal}</p>
        {currentReviewWord ? (
          <>
            <p className="review-summary">
              当前进度：第 {currentReviewIndex} / {reviewTotal} 个
            </p>
            <WordCard
              key={currentReviewWord.id}
              word={currentReviewWord}
              onReview={handleReview}
            />
          </>
        ) : (
          <p>{getPracticeEmptyMessage()}</p>
        )}
      </section>

      <section className="app-section">
        <h2>单词列表</h2>
        <div className="list-controls">
          <label>
            搜索
            <input
              type="search"
              value={wordSearch}
              placeholder="搜索英文单词或中文释义"
              onChange={(event) => setWordSearch(event.target.value)}
            />
          </label>

          <label>
            筛选
            <select
              value={wordListFilter}
              onChange={(event) =>
                setWordListFilter(event.target.value as WordListFilter)
              }
            >
              <option value="all">全部单词</option>
              <option value="today">今日复习</option>
              <option value="unreviewed">未复习过</option>
              <option value="mastered">已掌握</option>
            </select>
          </label>

          <label>
            排序
            <select
              value={wordListSort}
              onChange={(event) =>
                setWordListSort(event.target.value as WordListSort)
              }
            >
              <option value="createdAt">创建时间</option>
              <option value="nextReviewAt">下次复习时间</option>
              <option value="level">掌握等级</option>
            </select>
          </label>
        </div>
        <p className="list-summary">
          当前显示 {displayedWords.length} / {words.length} 个单词
        </p>
        <WordList
          words={displayedWords}
          onDeleteWord={handleDeleteWord}
          emptyMessage={words.length === 0 ? "还没有添加单词" : "没有符合条件的单词"}
        />
      </section>
    </main>
  );
}

export default App;
