import { useState, useCallback, useRef } from 'react';
import StarfieldCanvas from './components/StarfieldCanvas';
import Header from './components/Header';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import DailyVersePage from './pages/DailyVersePage';
import ChaptersPage from './pages/ChaptersPage';
import VerseBrowserPage from './pages/VerseBrowserPage';
import SearchPage from './pages/SearchPage';
import BookmarksPage from './pages/BookmarksPage';
import { useLocalStorage } from './hooks/useLocalStorage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [browserCoords, setBrowserCoords] = useLocalStorage('gita_last_read', {
    chapter: 2,
    verse: 47,
  });
  const [bookmarks, setBookmarks] = useLocalStorage('gita_bookmarks', []);
  const [toast, setToast] = useState({ message: '', visible: false });
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message) => {
    setToast({ message, visible: true });
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2600);
  }, []);

  const isBookmarked = useCallback(
    (ch, vs) => bookmarks.some((b) => b.ch === ch && b.vs === vs),
    [bookmarks]
  );

  const toggleBookmark = useCallback(
    (ch, vs) => {
      setBookmarks((prev) => {
        const exists = prev.some((b) => b.ch === ch && b.vs === vs);
        if (exists) {
          showToast(`Removed Chapter ${ch}, Verse ${vs} from bookmarks`);
          return prev.filter((b) => !(b.ch === ch && b.vs === vs));
        }
        showToast(`Saved Chapter ${ch}, Verse ${vs} to bookmarks`);
        return [{ ch, vs, ts: Date.now() }, ...prev];
      });
    },
    [setBookmarks, showToast]
  );

  const clearAllBookmarks = useCallback(() => {
    setBookmarks([]);
    showToast('Cleared all saved bookmarks');
  }, [setBookmarks, showToast]);

  const navigate = useCallback((page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openInBrowser = useCallback(
    (chapter, verse) => {
      setBrowserCoords({ chapter, verse });
      setCurrentPage('browser');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [setBrowserCoords]
  );

  return (
    <>
      <StarfieldCanvas />

      <div className="app">
        <Header onGoHome={() => navigate('home')} />

        <Navbar
          currentPage={currentPage}
          onNavigate={navigate}
          bookmarkCount={bookmarks.length}
        />

        <main className="content-wrap">
          {currentPage === 'home' && (
            <HomePage
              onNavigate={navigate}
              onOpenVerse={openInBrowser}
              lastRead={browserCoords}
              bookmarkCount={bookmarks.length}
            />
          )}

          {currentPage === 'daily' && (
            <DailyVersePage
              isBookmarked={isBookmarked}
              onToggleBookmark={toggleBookmark}
              onOpenInBrowser={openInBrowser}
              onToast={showToast}
            />
          )}

          {currentPage === 'chapters' && <ChaptersPage onOpenVerse={openInBrowser} />}

          {currentPage === 'browser' && (
            <VerseBrowserPage
              chapter={browserCoords.chapter}
              verse={browserCoords.verse}
              onSelectCoordinates={(chapter, verse) => setBrowserCoords({ chapter, verse })}
              isBookmarked={isBookmarked}
              onToggleBookmark={toggleBookmark}
              onToast={showToast}
            />
          )}

          {currentPage === 'search' && (
            <SearchPage
              isBookmarked={isBookmarked}
              onToggleBookmark={toggleBookmark}
              onOpenInBrowser={openInBrowser}
              onToast={showToast}
            />
          )}

          {currentPage === 'bookmarks' && (
            <BookmarksPage
              bookmarks={bookmarks}
              isBookmarked={isBookmarked}
              onToggleBookmark={toggleBookmark}
              onClearAll={clearAllBookmarks}
              onOpenInBrowser={openInBrowser}
              onNavigate={navigate}
              onToast={showToast}
            />
          )}
        </main>

        <footer className="site-footer">
          <p className="footer-mantra" lang="sa">ॐ नमो भगवते वासुदेवाय</p>
          <p>Eternal Wisdom of the Bhagavad Gita · Crafted with Devotion</p>
        </footer>
      </div>

      <div
        id="toast"
        className={toast.visible ? 'show' : ''}
        role="status"
        aria-live="polite"
      >
        {toast.message}
      </div>
    </>
  );
}
