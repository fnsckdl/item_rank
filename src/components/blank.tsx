"use client";

import { useEffect, useRef, useState } from "react";

const PLACEHOLDER = "예: 무선 이어폰";

/**
 * The blank in "내 창업 아이템 ____ 이미 있나?". It grows with the idea, so a long one is
 * never cut off on a phone.
 */
export function Blank({ idea, min, max }: { idea: string; min: number; max: number }) {
  const [value, setValue] = useState(idea);
  const field = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const area = field.current;
    if (!area) return;
    // An idea is one sentence, so Enter sends it. Listening for the line break itself
    // leaves alone the Enter that only finishes a Korean syllable.
    const send = (event: InputEvent) => {
      if (event.inputType !== "insertLineBreak" && event.inputType !== "insertParagraph") return;
      event.preventDefault();
      area.form?.requestSubmit();
    };
    area.addEventListener("beforeinput", send);
    return () => area.removeEventListener("beforeinput", send);
  }, []);

  return (
    <span className="blank grid min-w-0 flex-1 text-accent">
      <span aria-hidden className="invisible whitespace-pre-wrap [grid-area:1/1]">
        {value || PLACEHOLDER}{" "}
      </span>
      <textarea
        ref={field}
        name="q"
        rows={1}
        required
        minLength={min}
        maxLength={max}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        autoComplete="off"
        enterKeyHint="search"
        placeholder={PLACEHOLDER}
        className="resize-none overflow-hidden bg-transparent outline-none [grid-area:1/1] placeholder:font-normal placeholder:text-muted"
      />
    </span>
  );
}
