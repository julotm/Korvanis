// Mot "mitad" avec un rond coupé en deux
export default function Logo({ size = 28 }: { size?: number }) {
  return (
    <span className="logo" style={{ fontSize: size }}>
      <svg viewBox="0 0 20 20" aria-hidden>
        <circle cx="10" cy="10" r="8.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
        <path d="M10 1.5a8.5 8.5 0 0 1 0 17z" fill="var(--accent)" />
      </svg>
      mitad
    </span>
  );
}
