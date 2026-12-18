import { useState, useEffect, useCallback } from 'react';
import { Calendar, Compass } from 'lucide-react';
import { fetchVerse, getDailyVerseCoordinates } from '../services/gitaApi';
import VerseCard from '../components/VerseCard';
import { LoadingState, ErrorState } from '../components/StateFeedback';

export default function DailyVersePage({ isBookmarked, onToggleBookmark, onOpenInBrowser, onToast }) {
  const [{ chapter, verse }] = useState(() => getDailyVerseCoordinates());
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const todayFormatted = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date());

  const loadDaily = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const result = await fetchVerse(chapter, verse);
      setData(result);
    } catch {
      setError('Unable to load today’s sacred verse. Please check your internet connection.');
    } finally {
      setLoading(false);
    }
  }, [chapter, verse]);

  useEffect(() => {
    loadDaily();
  }, [loadDaily]);

  return (
    <section className="page active" aria-label="Daily Verse">
      <h2 className="page-title">Daily Verse</h2>

      <div className="daily-meta-bar">
        <span className="daily-date-pill">
          <Calendar size={14} />
          <span>{todayFormatted}</span>
        </span>
        <button
          type="button"
          className="daily-browse-btn"
          onClick={() => onOpenInBrowser(chapter, verse)}
        >
          <Compass size={14} />
          <span>Read Chapter {chapter} in Browser</span>
        </button>
      </div>

      {loading && <LoadingState message="Retrieving today's sacred verse..." />}
      {!loading && error && <ErrorState message={error} onRetry={loadDaily} />}
      {!loading && !error && data && (
        <VerseCard
          data={data}
          chapter={chapter}
          verse={verse}
          isBookmarked={isBookmarked(chapter, verse)}
          onToggleBookmark={onToggleBookmark}
          onOpenInBrowser={onOpenInBrowser}
          onToast={onToast}
        />
      )}
    </section>
  );
}
