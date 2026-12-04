/** AZONE monochrome download mark. Keep the existing component API. */
export function LogoMark({ size = 22, glass = "white" }: { size?: number; glass?: "white" | "indigo" }) {
  const ink = glass === "white" ? "#f5f4f0" : "#292929";
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true" className="logo-mark">
      <path d="M9 48L26 10H38L55 48H44L32 20L20 48Z" fill={ink}/>
      <path d="M32 32V52M24 44L32 52L40 44" stroke={ink} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export function BrandTile({ size = 28 }: { size?: number }) {
  return (
    <span className="brand-tile" style={{ width: size, height: size, borderRadius: size * 0.29, background: "#292929" }}>
      <LogoMark size={Math.round(size * 0.78)} />
    </span>
  );
}
