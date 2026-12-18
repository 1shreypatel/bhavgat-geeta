import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Compass,
  Sparkles,
  Sunrise,
} from 'lucide-react';
import { HERO_VERSES, TOTAL_VERSES } from '../data/gitaData';
import SacredMandala from '../components/SacredMandala';

export default function HomePage({ onNavigate, onOpenVerse, lastRead, bookmarkCount }) {
  const [heroIdx, setHeroIdx] = useState(0);
  const currentHero = HERO_VERSES[heroIdx];

  const prevHero = () => setHeroIdx((i) => (i - 1 + HERO_VERSES.length) % HERO_VERSES.length);
  const nextHero = () => setHeroIdx((i) => (i + 1) % HERO_VERSES.length);

  return (
    <section className="page active" aria-label="Home">
      <div className="card hero-quote-box">
        <SacredMandala className="hero-mandala-bg" />
        <div className="hero-top-row">
          <span className="hero-pill">
            <Sparkles size={13} />
            <span>Sacred Illumination</span>
          </span>
          <div className="hero-controls">
            <button type="button" className="hero-nav-btn" onClick={prevHero} aria-label="Previous featured verse">
              <ChevronLeft size={16} />
            </button>
            <div className="hero-dots" aria-hidden="true">
              {HERO_VERSES.map((item, idx) => (
                <button
                  key={`${item.ch}-${item.vs}`}
                  type="button"
                  className={`hero-dot ${idx === heroIdx ? 'active' : ''}`}
                  onClick={() => setHeroIdx(idx)}
                  aria-label={`Show verse ${item.ch}.${item.vs}`}
                />
              ))}
            </div>
            <button type="button" className="hero-nav-btn" onClick={nextHero} aria-label="Next featured verse">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <span className="hero-quote-marks" aria-hidden="true">“</span>
        <div className="hero-quote-text" lang="sa">
          {currentHero.sanskrit.split('\n').map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
        </div>
        <p className="hero-english-meaning">“{currentHero.english}”</p>
        <div className="hero-footer-row">
          <p className="hero-cite">— {currentHero.cite}</p>
          <button
            type="button"
            className="hero-explore-link"
            onClick={() => onOpenVerse(currentHero.ch, currentHero.vs)}
          >
            <span>Explore Full Verse</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {lastRead && (
        <div className="card resume-banner">
          <div className="resume-info">
            <span className="resume-kicker">Continue Your Study</span>
            <p className="resume-title">
              Chapter {lastRead.chapter}, Verse {lastRead.verse}
            </p>
          </div>
          <button
            type="button"
            className="btn-primary btn-sm"
            onClick={() => onOpenVerse(lastRead.chapter, lastRead.verse)}
          >
            <span>Resume Reading</span>
            <ArrowRight size={15} />
          </button>
        </div>
      )}

      <div className="sanctuary-stats" aria-label="Scripture overview">
        <div className="stat-pill">
          <strong>18</strong>
          <span>Sacred Chapters</span>
        </div>
        <div className="stat-pill">
          <strong>{TOTAL_VERSES}</strong>
          <span>Sanskrit Verses</span>
        </div>
        <div className="stat-pill">
          <strong>9</strong>
          <span>English Scholars</span>
        </div>
        <div className="stat-pill">
          <strong>{bookmarkCount}</strong>
          <span>Saved Verses</span>
        </div>
      </div>

      <div className="quick-grid">
        <button type="button" className="card quick-card" onClick={() => onNavigate('daily')}>
          <span className="quick-icon-wrap">
            <Sunrise size={26} />
          </span>
          <span className="quick-name">Daily Verse</span>
          <span className="quick-desc">Read a new timeless verse chosen for each day</span>
        </button>

        <button type="button" className="card quick-card" onClick={() => onNavigate('chapters')}>
          <span className="quick-icon-wrap">
            <BookOpen size={26} />
          </span>
          <span className="quick-name">18 Chapters</span>
          <span className="quick-desc">Explore summaries and teachings across every chapter</span>
        </button>

        <button type="button" className="card quick-card" onClick={() => onNavigate('browser')}>
          <span className="quick-icon-wrap">
            <Compass size={26} />
          </span>
          <span className="quick-name">Verse Browser</span>
          <span className="quick-desc">Navigate any chapter and verse with scholarly notes</span>
        </button>

        <button type="button" className="card quick-card" onClick={() => onNavigate('bookmarks')}>
          <span className="quick-icon-wrap">
            <Bookmark size={26} />
          </span>
          <span className="quick-name">Bookmarks</span>
          <span className="quick-desc">Revisit the verses you saved for daily reflection</span>
        </button>
      </div>

      <div className="maha-mantra">
        <div className="ornament" aria-hidden="true">✦ ✦ ✦</div>
        <p lang="sa">हरे कृष्ण हरे कृष्ण कृष्ण कृष्ण हरे हरे</p>
        <p lang="sa">हरे राम हरे राम राम राम हरे हरे</p>
        <span className="mantra-caption">The Sacred Maha Mantra · Chant for Peace &amp; Clarity</span>
      </div>
    </section>
  );
}
