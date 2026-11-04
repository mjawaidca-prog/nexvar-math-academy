export default function MapleLeafMark({ size = 28, color = "#C8392B" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-label="Nexvar Math maple leaf" role="img">
      <path
        d="M50 95 L50 68 L31 74 L35 62 L16 64 L23 53 L8 44 L21 41 L15 29 L31 33 L33 20 L44 30 L50 9 L56 30 L67 20 L69 33 L85 29 L79 41 L92 44 L77 53 L84 64 L65 62 L69 74 Z"
        fill={color}
      />
    </svg>
  );
}
