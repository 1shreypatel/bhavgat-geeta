import { useState, useMemo, useEffect } from 'react';
import {
  Bookmark,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  Languages,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CHAPTERS, TRANSLATION_SCHOLARS, formatSpeaker } from '../data/gitaData';

export default function VerseCard({
  data,
  chapter,
  verse,
  isBookmarked,
  onToggleBookmark,
  onOpenInBrowser,
  onToast,
  topicTag,
}) {
  const chInfo = CHAPTERS[chapter - 1] || CHAPTERS[0];
  const speaker = formatSpeaker(data?.speaker);

  const translations = useMemo(() => {
    if (!data) return [];
    return TRANSLATION_SCHOLARS.filter((s) => data[s.id]?.et && data[s.id].et.trim().length > 0).map(
      (s) => ({
        id: s.id,
        label: s.label,
        author: data[s.id].author || s.label,
        text: data[s.id].et.trim(),
        commentary: data[s.id].ec ? data[s.id].ec.trim() : '',
      })
    );
  }, [data]);

  const [activeTab, setActiveTab] = useState(translations[0]?.id || 'siva');
  const [showTranslit, setShowTranslit] = useState(true);
  const [showCommentary, setShowCommentary] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    if (translations.length > 0 && !translations.some((t) => t.id === activeTab)) {
      setActiveTab(translations[0].id);
    }
    setShowCommentary(false);
  }, [chapter, verse, translations, activeTab]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [chapter, verse]);

  const currentTrans = translations.find((t) => t.id === activeTab) || translations[0];

  const formattedSanskrit = useMemo(() => {
    const raw = data?.slok || '';
    if (!raw) return [];
    return raw
      .replace(/\s*\|\s*/g, ' |\n')
      .replace(/।\s*/g, '।\n')
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
  }, [data?.slok]);

  const transliterationLines = useMemo(() => {
    const raw = data?.transliteration || data?.iast || '';
    if (!raw) return [];
    return raw
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
  }, [data?.transliteration, data?.iast]);

  const handleCopy = async () => {
    const lines = [
      `Bhagavad Gita ${chapter}.${verse} — ${chInfo.en} (${speaker})`,
      '',
      data?.slok || '',
      '',
      currentTrans ? `${currentTrans.text}\n— ${currentTrans.author}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(lines);
      setCopied(true);
      onToast?.('Verse copied to clipboard');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onToast?.('Unable to copy verse');
    }
  };

  const handleSpeak = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      onToast?.('Audio narration is not supported in this browser');
      return;
    }

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    if (!currentTrans?.text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      `Chapter ${chapter}, Verse ${verse}. ${speaker} says: ${currentTrans.text}`
    );
    utterance.rate = 0.94;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <article className="card shlok-card" aria-label={`Chapter ${chapter}, Verse ${verse}`}>
      <div className="card-corner-tl" aria-hidden="true" />
      <div className="card-corner-br" aria-hidden="true" />

      <div className="shlok-meta">
        <div className="shlok-badges">
          <span className="chapter-badge">
            Chapter {chapter} · Verse {verse}
          </span>
          <span className="chapter-title-pill" title={chInfo.meaning}>
            {chInfo.en}
          </span>
          <span className="speaker-badge">{speaker}</span>
          {topicTag && <span className="topic-pill">{topicTag}</span>}
        </div>

        <div className="shlok-actions">
          <button
            type="button"
            className="icon-action-btn"
            onClick={() => setShowTranslit((prev) => !prev)}
            title={showTranslit ? 'Hide transliteration' : 'Show transliteration'}
            aria-pressed={showTranslit}
          >
            <Languages size={16} />
          </button>
          <button
            type="button"
            className={`icon-action-btn ${isSpeaking ? 'active-glow' : ''}`}
            onClick={handleSpeak}
            title={isSpeaking ? 'Stop audio narration' : 'Listen to English translation'}
            aria-pressed={isSpeaking}
          >
            {isSpeaking ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          <button
            type="button"
            className="icon-action-btn"
            onClick={handleCopy}
            title="Copy Sanskrit and English verse"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
          {onOpenInBrowser && (
            <button
              type="button"
              className="icon-action-btn"
              onClick={() => onOpenInBrowser(chapter, verse)}
              title="Open in Verse Browser"
            >
              <ExternalLink size={16} />
            </button>
          )}
          <button
            type="button"
            className={`bookmark-btn ${isBookmarked ? 'saved' : ''}`}
            onClick={() => onToggleBookmark(chapter, verse)}
            title={isBookmarked ? 'Remove bookmark' : 'Save bookmark'}
            aria-pressed={isBookmarked}
          >
            <Bookmark size={18} fill={isBookmarked ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      <div className="shlok-sanskrit" lang="sa">
        {formattedSanskrit.length > 0 ? (
          formattedSanskrit.map((line, idx) => <p key={idx}>{line}</p>)
        ) : (
          <p className="muted-italic">Sanskrit text unavailable for this verse.</p>
        )}
      </div>

      {showTranslit && transliterationLines.length > 0 && (
        <div className="shlok-transliteration">
          {transliterationLines.map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
        </div>
      )}

      <div className="shlok-divider" aria-hidden="true">
        <span>✦</span>
      </div>

      {translations.length > 0 ? (
        <div className="translation-section">
          <div className="translation-tabs" role="tablist" aria-label="English Translations">
            {translations.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={activeTab === t.id}
                className={`tab-btn ${activeTab === t.id ? 'active' : ''}`}
                onClick={() => setActiveTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div className="translation-panel" role="tabpanel">
            <p className="translation-text">{currentTrans?.text}</p>
            <p className="trans-author">— English Translation by {currentTrans?.author}</p>

            {currentTrans?.commentary && (
              <div className="commentary-block">
                <button
                  type="button"
                  className="commentary-toggle"
                  onClick={() => setShowCommentary((prev) => !prev)}
                  aria-expanded={showCommentary}
                >
                  <span>{showCommentary ? 'Hide Scholar Commentary' : 'Read Scholar Commentary'}</span>
                  {showCommentary ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </button>
                {showCommentary && (
                  <div className="commentary-body">
                    <p>{currentTrans.commentary}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      ) : (
        <p className="translation-unavailable">
          English translation is currently unavailable for this verse.
        </p>
      )}
    </article>
  );
}
