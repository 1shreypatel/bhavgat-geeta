export default function SacredMandala({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="100" cy="100" r="92" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 5" opacity="0.45" />
      <circle cx="100" cy="100" r="76" stroke="currentColor" strokeWidth="0.8" opacity="0.3" />
      <circle cx="100" cy="100" r="56" stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 4" opacity="0.4" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = i * 30;
        return (
          <g key={i} transform={`rotate(${angle} 100 100)`}>
            <path
              d="M100 14 C108 34, 108 48, 100 62 C92 48, 92 34, 100 14 Z"
              stroke="currentColor"
              strokeWidth="0.7"
              opacity="0.38"
            />
            <circle cx="100" cy="24" r="1.4" fill="currentColor" opacity="0.5" />
          </g>
        );
      })}
      {Array.from({ length: 8 }).map((_, i) => {
        const angle = i * 45 + 22.5;
        return (
          <g key={`inner-${i}`} transform={`rotate(${angle} 100 100)`}>
            <path
              d="M100 42 C105 55, 105 64, 100 72 C95 64, 95 55, 100 42 Z"
              stroke="currentColor"
              strokeWidth="0.65"
              opacity="0.28"
            />
          </g>
        );
      })}
    </svg>
  );
}
