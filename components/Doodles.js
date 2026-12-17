// Small hand-drawn style shapes. They take their color from the text color around them.

export function Sparkle({ className = "", size = 28 }) {
  return (
    <svg className={`doodle ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 0c.7 6.2 3.4 10.1 12 12-8.6 1.9-11.3 5.8-12 12-.7-6.2-3.4-10.1-12-12C8.6 10.1 11.3 6.2 12 0z" />
    </svg>
  );
}

export function Scribble({ className = "" }) {
  // loose hand-drawn ellipse that stretches to fit whatever it sits behind
  return (
    <svg className={`doodle scribble ${className}`} viewBox="0 0 200 80" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <path
        d="M20 44C14 18 70 6 112 8c52 2 88 14 82 36-6 24-62 30-110 28C36 70 6 62 8 40 10 22 44 12 80 10"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function Squiggle({ className = "" }) {
  return (
    <svg className={`doodle ${className}`} width="120" height="14" viewBox="0 0 120 14" fill="none" aria-hidden="true">
      <path d="M2 8c8-8 12 6 20-1s12 6 20-1 12 6 20-1 12 6 20-1 12 6 20-1" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function Arrow({ className = "" }) {
  return (
    <svg className={`doodle ${className}`} width="70" height="50" viewBox="0 0 70 50" fill="none" aria-hidden="true">
      <path d="M3 8c24-6 50 0 56 28" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M48 32l12 6 4-14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
