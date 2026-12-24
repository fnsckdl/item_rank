/**
 * How taken a place is, as a circle that fills up: ● all of it, ◑ half, ○ free.
 * Null draws a broken ring, for what could not be told.
 */
export function Mark({
  fill,
  open = fill === 0,
  className = "size-9",
}: {
  fill: number | null;
  /** Drawn in the accent colour: there is room here. */
  open?: boolean;
  className?: string;
}) {
  const around = 2 * Math.PI * 7;
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden
      className={`shrink-0 ${open ? "text-accent" : "text-foreground"} ${className}`}
    >
      <circle
        cx="16"
        cy="16"
        r="13.5"
        fill="none"
        stroke="currentColor"
        strokeWidth={fill === 0 ? 4 : 2.5}
        strokeDasharray={fill === null ? "5 5.6" : undefined}
      />
      {fill !== null && fill > 0 && (
        <circle
          cx="16"
          cy="16"
          r="7"
          fill="none"
          stroke="currentColor"
          strokeWidth="14"
          strokeDasharray={`${around * fill} ${around}`}
          transform="rotate(-90 16 16)"
        />
      )}
    </svg>
  );
}
