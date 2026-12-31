const DAY = 24 * 60 * 60 * 1000;
const KOREA = 9 * 60 * 60 * 1000;

/** 9:00 in Korea is midnight in UTC, so a day in Korea and its date in UTC are the same here. */
export function nextMonday(now: Date): Date {
  const today = new Date(now.getTime() + KOREA);
  const days = (8 - today.getUTCDay()) % 7 || 7;
  return new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()) + days * DAY);
}

const stamp = (date: Date) => date.toISOString().replace(/[-:]|\.\d+/g, "");
const LASTS = 10 * 60 * 1000;

const titleFor = (idea: string) => `${idea}: 이번 주 달라진 점 보기`;

/** Lines of a calendar file may hold 75 bytes; the rest goes on after a space. */
function fold(line: string): string {
  const lines = [""];
  let bytes = 0;
  for (const char of line) {
    const size = new TextEncoder().encode(char).length;
    if (bytes + size > 74) {
      lines.push("");
      bytes = 0;
    }
    lines[lines.length - 1] += char;
    bytes += size;
  }
  return lines.join("\r\n ");
}

const escaped = (text: string) => text.replace(/[\\;,]/g, "\\$&").replace(/[\r\n]+/g, "\\n");

/** Every Monday at 9, when the new week of GenRank has been read. */
export function calendarFile(idea: string, page: string, now: Date): string {
  const start = nextMonday(now);
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//idea-gap//KO",
    "BEGIN:VEVENT",
    `UID:${encodeURIComponent(idea)}@idea-gap`,
    `DTSTAMP:${stamp(now)}`,
    `DTSTART:${stamp(start)}`,
    `DTEND:${stamp(new Date(start.getTime() + LASTS))}`,
    "RRULE:FREQ=WEEKLY;BYDAY=MO",
    `SUMMARY:${escaped(titleFor(idea))}`,
    `DESCRIPTION:${escaped(page)}`,
    `URL:${page}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ]
    .map(fold)
    .join("\r\n");
}

export function googleCalendar(idea: string, page: string, now: Date): string {
  const start = nextMonday(now);
  return `https://calendar.google.com/calendar/render?${new URLSearchParams({
    action: "TEMPLATE",
    text: titleFor(idea),
    dates: `${stamp(start)}/${stamp(new Date(start.getTime() + LASTS))}`,
    recur: "RRULE:FREQ=WEEKLY;BYDAY=MO",
    details: page,
  })}`;
}
