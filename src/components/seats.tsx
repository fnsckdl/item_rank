"use client";

import { createContext, use, useId, useRef, useState, type ReactNode } from "react";

const COLUMN = { ko: "col-start-1", en: "col-start-2", ja: "col-start-3" };
type PlaceKey = keyof typeof COLUMN;

const Opened = createContext<[PlaceKey | null, (place: PlaceKey | null) => void]>([null, () => {}]);

/** The places side by side on one floor, their chairs against the sky. */
export function Seats({ children }: { children: ReactNode }) {
  return (
    <Opened value={useState<PlaceKey | null>(null)}>
      <div className="bg-[linear-gradient(var(--sky)_var(--floor),var(--background)_0)] [--floor:8.25rem] sm:[--floor:9.5rem] lg:[--floor:12.5rem]">
        <div className="page-width">
          <div className="-mx-3 grid grid-cols-3 gap-x-1 sm:mx-0 sm:gap-x-6">{children}</div>
        </div>
      </div>
    </Opened>
  );
}

/**
 * One place: its column in the row, and what AI said there, which needs the width of all three.
 * Only one of these is open at a time, right below the button that opens it.
 */
export function Seat({
  place,
  name,
  said,
  more,
  children,
}: {
  place: PlaceKey;
  name: string;
  said?: ReactNode;
  /** What the button that opens it says. */
  more?: string;
  children: ReactNode;
}) {
  const [opened, open] = use(Opened);
  const id = useId();
  const opener = useRef<HTMLButtonElement>(null);
  const shown = opened === place;
  /** From the end of a long list, back up to where it was opened. */
  const close = () => {
    open(null);
    opener.current?.focus();
  };
  return (
    <>
      <section
        aria-label={name}
        className={`${COLUMN[place]} row-span-5 row-start-1 grid min-w-0 grid-cols-1 grid-rows-subgrid justify-items-center text-center`}
      >
        {children}
        {said && (
          <button
            ref={opener}
            type="button"
            aria-expanded={shown}
            aria-controls={id}
            onClick={() => open(shown ? null : place)}
            className="row-start-5 mt-3 min-h-11 min-w-25 cursor-pointer rounded-xl bg-soft px-2.5 text-sm font-bold hover:bg-soft-hover aria-expanded:bg-button aria-expanded:text-on-button lg:min-w-34 lg:text-base"
          >
            {shown ? "접기" : more}
            <span className="sr-only">, {name}</span>
          </button>
        )}
      </section>
      {said && (
        <div
          id={id}
          hidden={!shown}
          className="order-1 col-span-3 mt-3 rounded-[1.25rem] bg-soft px-4 py-4 sm:px-6 lg:mt-5 lg:px-8 lg:py-6"
        >
          {said}
          <button
            type="button"
            onClick={close}
            className="mt-3 min-h-11 w-full cursor-pointer rounded-xl bg-background text-sm font-bold sm:w-34 lg:text-base"
          >
            접기
          </button>
        </div>
      )}
    </>
  );
}
