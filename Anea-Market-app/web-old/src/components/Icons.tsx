export function CarrotLogo() {
  return (
    <svg className="logo" viewBox="0 0 48 56">
      <path
        d="M24 16 L17 3 M24 16 L24 1 M24 16 L31 3"
        stroke="#53B175"
        strokeWidth={4}
        strokeLinecap="round"
      />
      <path d="M10 22 Q24 10 38 22 L24 56 Z" fill="#F3603F" />
    </svg>
  );
}

export function MapIllustration() {
  return (
    <svg className="illus" viewBox="0 0 200 140">
      <path d="M20 90 L70 70 L120 90 L180 70 L180 120 L120 140 L70 120 L20 140 Z" fill="#DDEFE3" />
      <path d="M70 70 L70 120 M120 90 L120 140" stroke="#B8DCC4" strokeWidth={2} />
      <path
        d="M100 10 a28 28 0 0 1 28 28 c0 22 -28 52 -28 52 s-28 -30 -28 -52 a28 28 0 0 1 28 -28z"
        fill="#4A80F0"
      />
      <circle cx="100" cy="38" r="10" fill="#fff" />
    </svg>
  );
}