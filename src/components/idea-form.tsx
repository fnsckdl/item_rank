import Form from "next/form";
import { MAX_IDEA, MIN_IDEA } from "@/lib/idea";
import { Chair } from "./chair";
import { IdeaField } from "./idea-field";

/**
 * The question the app answers, with the search box in the middle of it. The button lies on the
 * right end of the box, whose padding leaves that end free. Compact is one row, on phones only the box.
 */
export function IdeaForm({ idea = "", compact = false }: { idea?: string; compact?: boolean }) {
  return (
    <Form
      action="/item"
      role="search"
      className={`grid grid-cols-[1fr_auto] font-black tracking-tight ${
        compact
          ? "lg:grid-cols-[auto_1fr_auto_auto] lg:items-center lg:gap-x-5 lg:text-[1.75rem]"
          : "gap-y-3.5 text-[clamp(2.5rem,14vw,3.125rem)] leading-[1.12] sm:gap-y-4 sm:text-7xl sm:leading-[1.12] lg:gap-y-5 lg:text-8xl lg:leading-[1.12]"
      }`}
    >
      <h1 className="contents">
        {/* Around the field, not tied by id: Next keeps the last pages, each with its own form. */}
        <label className="contents">
          <span className={compact ? "sr-only lg:not-sr-only" : "col-span-2 row-start-1"}>
            내 창업 {!compact && <br className="sm:hidden" />}아이템
          </span>
          <span
            className={`relative col-span-2 col-start-1 cursor-text bg-background leading-normal tracking-normal outline-offset-3 outline-foreground focus-within:outline-3 ${
              compact
                ? "row-start-1 rounded-[1.125rem] py-3.5 pr-24 pl-4 text-lg font-bold lg:col-start-2 lg:rounded-3xl lg:py-3.5 lg:pr-40 lg:pl-6 lg:text-2xl"
                : "row-start-2 rounded-[1.375rem] py-[1.2rem] pr-[7.375rem] pl-5 text-lg font-medium sm:rounded-[1.75rem] sm:py-6 sm:pr-48 sm:pl-7 sm:text-[1.75rem] lg:rounded-[2.125rem] lg:py-7 lg:pr-64 lg:pl-10 lg:text-4xl lg:leading-normal"
            }`}
          >
            <IdeaField key={idea} idea={idea} min={MIN_IDEA} max={MAX_IDEA} />
            {!compact && (
              <Chair
                seating="free"
                className="pointer-events-none absolute right-3 bottom-[calc(100%-3px)] w-[clamp(5.5rem,32vw,7.25rem)] sm:right-8 sm:w-32 lg:right-14 lg:bottom-[calc(100%-5px)] lg:w-40"
              />
            )}
          </span>
        </label>
        <span className={compact ? "sr-only lg:not-sr-only lg:col-start-4" : "col-span-2 row-start-3"}>빈자리 있나?</span>
      </h1>
      <button
        type="submit"
        className={`relative col-start-2 cursor-pointer self-end bg-button font-bold tracking-normal text-on-button hover:bg-button-hover ${
          compact
            ? "row-start-1 m-[0.34375rem] h-11 w-[4.75rem] rounded-[0.8125rem] text-[0.9375rem] lg:col-start-3 lg:m-1.5 lg:h-[3.25rem] lg:w-32 lg:rounded-[1.125rem] lg:text-lg"
            : "row-start-2 m-[0.4375rem] h-[3.25rem] w-[6.125rem] rounded-2xl text-[1.0625rem] sm:m-2.5 sm:h-[4.375rem] sm:w-40 sm:rounded-[1.25rem] sm:text-2xl lg:m-3 lg:h-[5.375rem] lg:w-52 lg:rounded-3xl lg:text-3xl"
        }`}
      >
        찾아보기
      </button>
    </Form>
  );
}
