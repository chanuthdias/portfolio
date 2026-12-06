/**
 * Simple stroke icons taken from the approved design (24×24 grid).
 * Use a name from `lineIcons`, so data files stay type-checked.
 */
const lineIcons = {
  phone: "M8 2h8a2 2 0 012 2v16a2 2 0 01-2 2H8a2 2 0 01-2-2V4a2 2 0 012-2zM11 18h2",
  cloud: "M7 18a5 5 0 010-10 6 6 0 0111.5 1.5A4.5 4.5 0 0118 18z",
  spark: "M12 3l2 7 7 2-7 2-2 7-2-7-7-2 7-2z",
  ear: "M6 9a6 6 0 1112 0c0 3-3 4-3 7a3 3 0 01-6 0M9 9a3 3 0 016 0",
  film: "M3 4h18v16H3zM7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4",
  shield: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  chart: "M4 20V10M10 20V4M16 20v-7M22 20H2",
  arrowRight: "M5 12h14m-6-6l6 6-6 6",
  arrowUpRight: "M7 17L17 7M8 7h9v9",
  check: "M5 12l5 5L20 7",
  mail: "M3 5h18v14H3zM3 7l9 6 9-6",
  download: "M12 3v12m0 0l-5-5m5 5l5-5M5 21h14",
  telephone: "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2",
  code: "M8 6l-6 6 6 6M16 6l6 6-6 6",
  menu: "M4 7h16M4 12h16M4 17h16",
  close: "M6 6l12 12M18 6L6 18",
} as const;

export type LineIconName = keyof typeof lineIcons;

interface LineIconProps {
  name: LineIconName;
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export function LineIcon({ name, size = 24, strokeWidth = 2, className }: LineIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d={lineIcons[name]} />
    </svg>
  );
}
