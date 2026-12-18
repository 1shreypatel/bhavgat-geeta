import { useEffect } from 'react';
import { BookOpen, ArrowRight, X } from 'lucide-react';

export default function ChapterModal({ chapter, onClose, onSelectVerse }) {
  useEffect(() => {
    if (!chapter) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [chapter, onClose]);

  if (!chapter) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="chap-modal-title">
      <div className="card modal-panel" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Close chapter overview">
          <X size={20} />
        </button>

        <div className="modal-header">
          <span className="chapter-badge">Chapter {chapter.n} · {chapter.v} Verses</span>
          <h3 id="chap-modal-title" className="modal-title">
            {chapter.en}
          </h3>
          <p className="modal-dev" lang="sa">{chapter.dev}</p>
          <p className="modal-meaning">{chapter.meaningEn || chapter.meaning}</p>
        </div>

        <div className="modal-summary-box">
          <h4>
            <BookOpen size={15} />
            <span>Chapter Summary</span>
          </h4>
          <p>{chapter.summaryEn || chapter.theme}</p>
        </div>

        <div className="modal-verses-section">
          <div className="modal-verses-head">
            <span>Jump to any verse</span>
            <button
              type="button"
              className="btn-primary btn-sm"
              onClick={() => onSelectVerse(chapter.n, 1)}
            >
              <span>Start Reading Verse 1</span>
              <ArrowRight size={15} />
            </button>
          </div>
          <div className="verse-chip-grid">
            {Array.from({ length: chapter.v }, (_, i) => i + 1).map((verseNum) => (
              <button
                key={verseNum}
                type="button"
                className="verse-chip"
                onClick={() => onSelectVerse(chapter.n, verseNum)}
              >
                {verseNum}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
