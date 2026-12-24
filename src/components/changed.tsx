/** The idea with its changed words marked, the way a teacher marks a sentence. */
export function Changed({ name, words }: { name: string; words: string[] }) {
  const parts: { text: string; changed: boolean }[] = [];
  let rest = name;
  while (rest) {
    const next = words
      .map((word) => ({ word, at: rest.indexOf(word) }))
      .filter((w) => w.word && w.at >= 0)
      .sort((a, b) => a.at - b.at || b.word.length - a.word.length)[0];
    if (!next) break;
    if (next.at > 0) parts.push({ text: rest.slice(0, next.at), changed: false });
    parts.push({ text: next.word, changed: true });
    rest = rest.slice(next.at + next.word.length);
  }
  if (rest) parts.push({ text: rest, changed: false });
  return parts.map((p, i) =>
    p.changed ? (
      <mark key={i} className="bg-mark px-0.5 text-foreground">
        {p.text}
      </mark>
    ) : (
      <span key={i}>{p.text}</span>
    ),
  );
}
