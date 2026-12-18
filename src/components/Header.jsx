import SacredMandala from './SacredMandala';

export default function Header({ onGoHome }) {
  return (
    <header className="site-header">
      <div className="header-emblem" onClick={onGoHome} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && onGoHome()}>
        <SacredMandala className="header-mandala" />
        <div className="om" aria-hidden="true">ॐ</div>
      </div>
      <h1 className="site-title">Bhagavad Gita</h1>
      <p className="site-dev" lang="sa">श्रीमद्भगवद्गीता</p>
      <p className="site-sub">The Song of the Divine · Eternal Wisdom of Lord Sri Krishna</p>
    </header>
  );
}
