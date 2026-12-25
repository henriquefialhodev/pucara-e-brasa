const petalAngles = Array.from({ length: 12 }, (_, index) => index * 30);

export function RoseWindow({ className }: { className: string }) {
  return (
    <svg
      className={`pointer-events-none absolute fill-none stroke-clay ${className}`}
      viewBox="-200 -200 400 400"
      strokeWidth="0.9"
      aria-hidden="true"
    >
      {[30, 44, 150, 188, 196].map((radius) => (
        <circle key={radius} r={radius} />
      ))}
      {petalAngles.map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <path d="M0 -44C-22 -78 -30 -112 0 -150C30 -112 22 -78 0 -44Z" />
          <path d="M0 -62C-11 -84 -14 -108 0 -130C14 -108 11 -84 0 -62Z" />
          <circle cy="-169" r="13" />
          <circle cy="-169" r="6" />
          <path d="M0 -30V-18" />
          <path d="M-14 -147L0 -186L14 -147" transform="rotate(15)" />
        </g>
      ))}
    </svg>
  );
}
