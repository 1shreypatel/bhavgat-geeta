import { useState, useCallback } from 'react';
import { Search, Sparkles } from 'lucide-react';
import { SEARCH_TOPICS } from '../data/gitaData';
import { fetchVerse } from '../services/gitaApi';
import VerseCard from '../components/VerseCard';
import { LoadingState, ErrorState } from '../components/StateFeedback';

export default function SearchPage({ isBookmarked, onToggleBookmark, onOpenInBrowser, onToast }) {
  const [query, setQuery] = useState('');
  const [activeTopic, setActiveTopic] = useState(null);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  const runSearch = useCallback(async (rawTerm) => {
    const q = rawTerm.trim().toLowerCase();
    if (!q) {
      setHasSearched(false);
      setResults([]);
      setActiveTopic(null);
      setError('');
      return;
    }

    setHasSearched(true);
    setLoading(true);
    setError('');

    const matchedTopic =
      SEARCH_TOPICS.find(
        (t) =>
          t.key === q ||
          t.label.toLowerCase().includes(q) ||
          t.aliases.some((alias) => q.includes(alias) || alias.includes(q))
      ) || null;

    setActiveTopic(matchedTopic);
    const pairs = matchedTopic ? matchedTopic.verses : [[2, 47], [2, 20], [9, 22], [18, 66], [6, 5]];

    try {
      const settled = await Promise.allSettled(
        pairs.slice(0, 5).map(([ch, vs]) => fetchVerse(ch, vs).then((data) => ({ data, ch, vs })))
      );
      const valid = settled.filter((r) => r.status === 'fulfilled').map((r) => r.value);
      if (valid.length === 0) throw new Error('No verses returned');
      setResults(valid);
    } catch {
      setError('Unable to complete your search right now. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    runSearch(query);
  };

  const handleTopicClick = (topic) => {
    setQuery(topic.key);
    runSearch(topic.key);
  };

  return (
    <section className="page active" aria-label="Search Wisdom">
      <h2 className="page-title">Search Wisdom</h2>
      <p className="page-subtitle">
        Explore key teachings of the Bhagavad Gita by spiritual theme or philosophical concept.
      </p>

      <form className="search-box" onSubmit={handleSubmit}>
        <input
          type="text"
          className="search-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search karma, dharma, soul, peace, devotion, liberation..."
          aria-label="Search Bhagavad Gita themes"
        />
        <button type="submit" className="search-go" title="Search" aria-label="Search">
          <Search size={18} />
        </button>
      </form>

      <div className="search-tags" role="group" aria-label="Suggested themes">
        {SEARCH_TOPICS.map((topic) => (
          <button
            key={topic.key}
            type="button"
            className={`search-tag ${activeTopic?.key === topic.key ? 'active' : ''}`}
            onClick={() => handleTopicClick(topic)}
          >
            {topic.label}
          </button>
        ))}
      </div>

      {!hasSearched && (
        <div className="card search-intro-card">
          <Sparkles size={22} className="search-intro-icon" />
          <h3>Discover Timeless Answers</h3>
          <p>
            Select any theme above or enter a concept like <strong>peace</strong>,{' '}
            <strong>duty</strong>, <strong>meditation</strong>, or <strong>surrender</strong> to
            read curated verses from Lord Krishna’s dialogue with Arjuna.
          </p>
        </div>
      )}

      {loading && <LoadingState message={`Gathering verses on "${query.trim()}"...`} />}
      {!loading && error && <ErrorState message={error} onRetry={() => runSearch(query)} />}

      {!loading && !error && hasSearched && results.length > 0 && (
        <div className="search-results-wrap">
          <div className="search-results-header">
            {activeTopic ? (
              <span>Showing curated verses for <strong>{activeTopic.label}</strong></span>
            ) : (
              <span>Showing essential verses related to <strong>“{query.trim()}”</strong></span>
            )}
          </div>

          {results.map(({ data, ch, vs }, idx) => (
            <div key={`${ch}-${vs}`}>
              <VerseCard
                data={data}
                chapter={ch}
                verse={vs}
                isBookmarked={isBookmarked(ch, vs)}
                onToggleBookmark={onToggleBookmark}
                onOpenInBrowser={onOpenInBrowser}
                onToast={onToast}
                topicTag={activeTopic ? activeTopic.key : undefined}
              />
              {idx < results.length - 1 && (
                <div className="ornament" aria-hidden="true">✦ ✦ ✦</div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
