import { useState, useEffect, useCallback } from 'react';
import { Bookmark, Compass, Trash2 } from 'lucide-react';
import { fetchVerse } from '../services/gitaApi';
import VerseCard from '../components/VerseCard';
import { LoadingState, ErrorState } from '../components/StateFeedback';

export default function BookmarksPage({
  bookmarks,
  isBookmarked,
  onToggleBookmark,
  onClearAll,
  onOpenInBrowser,
  onNavigate,
  onToast,
}) {
  const [verses, setVerses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadSavedVerses = useCallback(async () => {
    if (bookmarks.length === 0) {
      setVerses([]);
      setLoading(false);
      setError('');
      return;
    }

    setLoading(true);
    setError('');
    try {
      const settled = await Promise.allSettled(
        bookmarks.map((b) => fetchVerse(b.ch, b.vs).then((data) => ({ data, ch: b.ch, vs: b.vs })))
      );
      const valid = settled.filter((r) => r.status === 'fulfilled').map((r) => r.value);
      if (valid.length === 0) throw new Error('Unable to load saved verses');
      setVerses(valid);
    } catch {
      setError('Unable to load your saved verses right now.');
    } finally {
      setLoading(false);
    }
  }, [bookmarks]);

  useEffect(() => {
    loadSavedVerses();
  }, [loadSavedVerses]);

  return (
    <section className="page active" aria-label="Saved Verses">
      <h2 className="page-title">Saved Verses</h2>

      {bookmarks.length > 0 && (
        <div className="bookmarks-toolbar">
          <span className="bookmarks-count-pill">
            <Bookmark size={14} />
            <span>
              {bookmarks.length} {bookmarks.length === 1 ? 'Saved Verse' : 'Saved Verses'}
            </span>
          </span>
          <button type="button" className="btn-clear-bookmarks" onClick={onClearAll}>
            <Trash2 size={14} />
            <span>Clear All</span>
          </button>
        </div>
      )}

      {bookmarks.length === 0 && (
        <div className="card bookmarks-empty">
          <span className="empty-icon" aria-hidden="true">
            <Bookmark size={42} strokeWidth={1.3} />
          </span>
          <h3>No Saved Verses Yet</h3>
          <p>
            Click the bookmark icon on any verse card to save meaningful teachings for quick
            daily reflection.
          </p>
          <div className="empty-actions">
            <button type="button" className="btn-primary" onClick={() => onNavigate('browser')}>
              <Compass size={15} />
              <span>Browse Verses</span>
            </button>
            <button type="button" className="btn-secondary" onClick={() => onNavigate('daily')}>
              <span>View Daily Verse</span>
            </button>
          </div>
        </div>
      )}

      {loading && <LoadingState message="Loading your saved verses..." />}
      {!loading && error && <ErrorState message={error} onRetry={loadSavedVerses} />}

      {!loading && !error && verses.length > 0 && (
        <div className="bookmarks-list">
          {verses.map(({ data, ch, vs }, idx) => (
            <div key={`${ch}-${vs}`}>
              <VerseCard
                data={data}
                chapter={ch}
                verse={vs}
                isBookmarked={isBookmarked(ch, vs)}
                onToggleBookmark={onToggleBookmark}
                onOpenInBrowser={onOpenInBrowser}
                onToast={onToast}
              />
              {idx < verses.length - 1 && (
                <div className="ornament" aria-hidden="true">✦ ✦ ✦</div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
