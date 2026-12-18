import { RotateCcw, Sparkles } from 'lucide-react';

export function LoadingState({ message = 'Loading sacred wisdom...' }) {
  return (
    <div className="state-wrap" role="status" aria-live="polite">
      <div className="loader-orbit">
        <span className="loader-lotus" aria-hidden="true">
          <Sparkles size={34} strokeWidth={1.6} />
        </span>
      </div>
      <p className="loader-text">{message}</p>
    </div>
  );
}

export function ErrorState({ message = 'Unable to load this verse. Please check your connection.', onRetry }) {
  return (
    <div className="error-box" role="alert">
      <p className="error-title">Connection Interrupted</p>
      <p className="error-msg">{message}</p>
      {onRetry && (
        <button type="button" className="btn-retry" onClick={onRetry}>
          <RotateCcw size={15} />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
}
