import { Home, Sunrise, BookOpen, Compass, Search, Bookmark } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', mobileLabel: 'Home', Icon: Home },
  { id: 'daily', label: 'Daily Verse', mobileLabel: 'Daily', Icon: Sunrise },
  { id: 'chapters', label: 'Chapters', mobileLabel: 'Chapters', Icon: BookOpen },
  { id: 'browser', label: 'Verse Browser', mobileLabel: 'Browse', Icon: Compass },
  { id: 'search', label: 'Search', mobileLabel: 'Search', Icon: Search },
  { id: 'bookmarks', label: 'Bookmarks', mobileLabel: 'Saved', Icon: Bookmark },
];

export default function Navbar({ currentPage, onNavigate, bookmarkCount }) {
  return (
    <nav className="nav-wrap" role="navigation" aria-label="Primary Navigation">
      <div className="nav-inner">
        {NAV_ITEMS.map(({ id, label, mobileLabel, Icon }) => {
          const isActive = currentPage === id;
          return (
            <button
              key={id}
              type="button"
              className={`nav-btn ${isActive ? 'active' : ''}`}
              onClick={() => onNavigate(id)}
              aria-current={isActive ? 'page' : undefined}
            >
              <Icon className="nav-icon" size={16} strokeWidth={2} aria-hidden="true" />
              <span className="nav-label-desktop">{label}</span>
              <span className="nav-label-mobile">{mobileLabel}</span>
              {id === 'bookmarks' && bookmarkCount > 0 && (
                <span className="nav-badge" aria-label={`${bookmarkCount} saved verses`}>
                  {bookmarkCount}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
