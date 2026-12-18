import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Info, Shuffle } from 'lucide-react';
import { CHAPTERS } from '../data/gitaData';
import { fetchVerse, fetchChaptersMetadata } from '../services/gitaApi';
import VerseCard from '../components/VerseCard';
import { LoadingState, ErrorState } from '../components/StateFeedback';

export default function VerseBrowserPage({
  chapter,
  verse,
  onSelectCoordinates,
  isBookmarked,
  onToggleBookmark,
  onToast,
}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [chaptersMeta, setChaptersMeta] = useState(CHAPTERS);
  const [showSummary, setShowSummary] = useState(false);

  const currentChapterInfo = chaptersMeta[chapter - 1] || CHAPTERS[0];

  useEffect(() => {
    fetchChaptersMetadata().then(setChaptersMeta);
  }, []);

  const loadVerse = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchVerse(chapter, verse);
      setData(result);
    } catch {
      setError(`Unable to load Chapter ${chapter}, Verse ${verse}. Please try again.`);
    } finally {
      setLoading(false);
    }
  }, [chapter, verse]);

  useEffect(() => {
    loadVerse();
  }, [loadVerse]);

  const goPrevious = useCallback(() => {
    if (verse > 1) {
      onSelectCoordinates(chapter, verse - 1);
    } else if (chapter > 1) {
      const prevCh = CHAPTERS[chapter - 2];
      onSelectCoordinates(chapter - 1, prevCh.v);
    }
  }, [chapter, verse, onSelectCoordinates]);

  const goNext = useCallback(() => {
    if (verse < currentChapterInfo.v) {
      onSelectCoordinates(chapter, verse + 1);
    } else if (chapter < 18) {
      onSelectCoordinates(chapter + 1, 1);
    }
  }, [chapter, verse, currentChapterInfo.v, onSelectCoordinates]);

  const handleRandomVerse = () => {
    const randCh = CHAPTERS[Math.floor(Math.random() * CHAPTERS.length)];
    const randVs = Math.floor(Math.random() * randCh.v) + 1;
    onSelectCoordinates(randCh.n, randVs);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA') {
        return;
      }
      if (e.key === 'ArrowLeft') goPrevious();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goPrevious, goNext]);

  const isFirstOverall = chapter === 1 && verse === 1;
  const isLastOverall = chapter === 18 && verse === currentChapterInfo.v;

  return (
    <section className="page active" aria-label="Verse Browser">
      <h2 className="page-title">Verse Browser</h2>

      <div className="browser-controls">
        <label className="select-wrap">
          <span className="sr-only">Select Chapter</span>
          <select
            className="styled-select"
            value={chapter}
            onChange={(e) => onSelectCoordinates(Number(e.target.value), 1)}
          >
            {CHAPTERS.map((c) => (
              <option key={c.n} value={c.n}>
                Chapter {c.n}: {c.en}
              </option>
            ))}
          </select>
        </label>

        <label className="select-wrap select-verse-wrap">
          <span className="sr-only">Select Verse</span>
          <select
            className="styled-select styled-select-sm"
            value={verse}
            onChange={(e) => onSelectCoordinates(chapter, Number(e.target.value))}
          >
            {Array.from({ length: currentChapterInfo.v }, (_, i) => i + 1).map((v) => (
              <option key={v} value={v}>
                Verse {v} of {currentChapterInfo.v}
              </option>
            ))}
          </select>
        </label>

        <button type="button" className="btn-secondary" onClick={handleRandomVerse} title="Open a random verse">
          <Shuffle size={15} />
          <span>Surprise Me</span>
        </button>

        <button
          type="button"
          className={`btn-secondary ${showSummary ? 'active' : ''}`}
          onClick={() => setShowSummary((s) => !s)}
          aria-expanded={showSummary}
        >
          <Info size={15} />
          <span>Chapter Guide</span>
        </button>
      </div>

      {showSummary && (
        <div className="card chapter-guide-box">
          <div className="chapter-guide-head">
            <div>
              <span className="chapter-badge">Chapter {currentChapterInfo.n}</span>
              <h3>{currentChapterInfo.en} — {currentChapterInfo.meaningEn || currentChapterInfo.meaning}</h3>
            </div>
            <span className="chapter-guide-dev" lang="sa">{currentChapterInfo.dev}</span>
          </div>
          <p>{currentChapterInfo.summaryEn || currentChapterInfo.theme}</p>
        </div>
      )}

      {loading && <LoadingState message={`Loading Chapter ${chapter}, Verse ${verse}...`} />}
      {!loading && error && <ErrorState message={error} onRetry={loadVerse} />}
      {!loading && !error && data && (
        <>
          <VerseCard
            data={data}
            chapter={chapter}
            verse={verse}
            isBookmarked={isBookmarked(chapter, verse)}
            onToggleBookmark={onToggleBookmark}
            onToast={onToast}
          />

          <div className="verse-nav">
            <button
              type="button"
              className="arrow-btn"
              onClick={goPrevious}
              disabled={isFirstOverall}
            >
              <ChevronLeft size={17} />
              <span>Previous</span>
            </button>

            <div className="verse-counter-group">
              <span className="verse-counter">
                Ch. {chapter} · Verse {verse} / {currentChapterInfo.v}
              </span>
              <span className="keyboard-hint">Use ← → arrow keys to navigate</span>
            </div>

            <button
              type="button"
              className="arrow-btn next"
              onClick={goNext}
              disabled={isLastOverall}
            >
              <span>Next</span>
              <ChevronRight size={17} />
            </button>
          </div>
        </>
      )}
    </section>
  );
}
