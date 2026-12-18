import { useState, useEffect, useMemo } from 'react';
import { Search, X } from 'lucide-react';
import { CHAPTERS } from '../data/gitaData';
import { fetchChaptersMetadata } from '../services/gitaApi';
import ChapterModal from '../components/ChapterModal';

export default function ChaptersPage({ onOpenVerse }) {
  const [chapters, setChapters] = useState(
    CHAPTERS.map((c) => ({ ...c, meaningEn: c.meaning, summaryEn: c.theme }))
  );
  const [filterText, setFilterText] = useState('');
  const [selectedChapter, setSelectedChapter] = useState(null);

  useEffect(() => {
    let active = true;
    fetchChaptersMetadata().then((enriched) => {
      if (active) setChapters(enriched);
    });
    return () => {
      active = false;
    };
  }, []);

  const filteredChapters = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return chapters;
    return chapters.filter(
      (c) =>
        String(c.n).includes(q) ||
        c.en.toLowerCase().includes(q) ||
        (c.meaningEn || '').toLowerCase().includes(q) ||
        (c.theme || '').toLowerCase().includes(q) ||
        c.dev.includes(q)
    );
  }, [chapters, filterText]);

  return (
    <section className="page active" aria-label="18 Chapters">
      <h2 className="page-title">18 Sacred Chapters</h2>
      <p className="page-subtitle">
        Select any chapter to read its overview and jump directly to any verse.
      </p>

      <div className="chapter-filter-wrap">
        <Search size={16} className="chapter-filter-icon" aria-hidden="true" />
        <input
          type="text"
          className="chapter-filter-input"
          placeholder="Filter chapters by name, number, or theme..."
          value={filterText}
          onChange={(e) => setFilterText(e.target.value)}
          aria-label="Filter chapters"
        />
        {filterText && (
          <button
            type="button"
            className="chapter-filter-clear"
            onClick={() => setFilterText('')}
            aria-label="Clear filter"
          >
            <X size={15} />
          </button>
        )}
      </div>

      {filteredChapters.length === 0 ? (
        <div className="state-wrap">
          <p className="empty-hint">No chapters match “{filterText}”.</p>
        </div>
      ) : (
        <div className="chapters-grid">
          {filteredChapters.map((ch, idx) => (
            <button
              key={ch.n}
              type="button"
              className="card chap-card"
              style={{ animationDelay: `${Math.min(idx, 12) * 0.035}s` }}
              onClick={() => setSelectedChapter(ch)}
            >
              <div className="chap-card-top">
                <span className="chap-num">{ch.n}</span>
                <span className="chap-count">{ch.v} Verses</span>
              </div>
              <div className="chap-dev" lang="sa">{ch.dev}</div>
              <div className="chap-en">{ch.en}</div>
              <div className="chap-meaning">{ch.meaningEn || ch.meaning}</div>
            </button>
          ))}
        </div>
      )}

      <ChapterModal
        chapter={selectedChapter}
        onClose={() => setSelectedChapter(null)}
        onSelectVerse={(ch, vs) => {
          setSelectedChapter(null);
          onOpenVerse(ch, vs);
        }}
      />
    </section>
  );
}
