/**
 * A seat in a cafe tells how taken a place is: somebody's bag on it when the idea is already there,
 * a smaller one when only something like it is, none when it was not found.
 */
export type Seating = "taken" | "similar" | "free" | "unknown";

const WHITE = { top: "var(--seat-top)", face: "var(--seat)", edge: "var(--seat-edge)" };
const ORANGE = { top: "#ff8a66", face: "#ff6238", edge: "#cf4320" };

// Called, not used as components: the share picture allows only plain elements inside a drawing.
const frame = ({ top, face, edge }: typeof WHITE) => (
  <g>
    <path d="M32 80 30 113M68 80 70 113" stroke={edge} strokeWidth="7" strokeLinecap="round" />
    <path d="M26 66V26M74 66V26" stroke={edge} strokeWidth="8" strokeLinecap="round" />
    <rect x="17" y="5" width="66" height="37" rx="15" fill={face} />
    <rect x="30" y="16" width="40" height="13" rx="6.5" fill={edge} opacity=".55" />
    <path d="M24 59H76Q80 59 82 62L91 76H9L18 62Q20 59 24 59Z" fill={top} />
    <rect x="7" y="73" width="86" height="13" rx="6.5" fill={face} />
    <path d="M18 86 14 119M82 86 86 119" stroke={face} strokeWidth="8" strokeLinecap="round" />
  </g>
);

const bag = (cloth: string, flap: string, clasp: string) => (
  <g>
    <path d="M37 39C37 17 63 17 63 39" fill="none" stroke="#12304e" strokeWidth="5" />
    <path d="M28 42Q28 35 35 35H65Q72 35 72 42L77 69Q78 77 70 77H30Q22 77 23 69Z" fill={cloth} />
    <path d="M25.5 56H74.5L73 47H27Z" fill={flap} />
    <rect x="45" y="51" width="10" height="11" rx="3" fill={clasp} />
  </g>
);

/** Nobody has looked at this seat, or nobody could. */
const outline = (
  <g fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeDasharray="7 8" opacity=".5">
    <rect x="18" y="6" width="64" height="35" rx="14" />
    <path d="M27 45V55M73 45V55" />
    <path d="M24 60H76Q80 60 82 63L91 78Q92 85 85 85H15Q8 85 9 78L18 63Q20 60 24 60Z" />
    <path d="M18 91 14 119M82 91 86 119" />
  </g>
);

export function Chair({
  seating,
  ...svg
}: { seating: Seating } & Pick<React.ComponentProps<"svg">, "className" | "width" | "height">) {
  return (
    <svg viewBox="0 0 100 124" aria-hidden {...svg}>
      {seating === "unknown" ? outline : frame(seating === "taken" ? WHITE : ORANGE)}
      {seating === "taken" && (
        <g className="motion-safe:animate-drop">{bag("#12304e", "#24507d", "#ffd25e")}</g>
      )}
      {seating === "similar" && (
        <g className="motion-safe:animate-drop">
          <g transform="translate(17 26.2) scale(.66)">{bag("#ffd25e", "#f2b632", "#12304e")}</g>
        </g>
      )}
    </svg>
  );
}

/** Its color comes from outside: orange where there is room, dark where there is not. */
export function MiniChair({ className }: { className: string }) {
  return <span aria-hidden className={`chair-shape block shrink-0 ${className}`} />;
}

/** As many of the ten are taken as the leading brand has tenths of AI's answers. */
export function TenChairs({ share, className }: { share: number; className: string }) {
  const taken = Math.min(10, Math.max(1, Math.round(share * 10)));
  return (
    <div
      aria-hidden
      className={`chair-row ${className}`}
      style={{ "--taken": taken } as React.CSSProperties}
    />
  );
}
