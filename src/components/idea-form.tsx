import Form from "next/form";
import { MAX_IDEA, MIN_IDEA } from "@/lib/idea";
import { IdeaField } from "./idea-field";

/** The question the site answers, with the search box in the middle of it. */
export function IdeaForm({ idea = "", compact = false }: { idea?: string; compact?: boolean }) {
  return (
    <Form
      action="/item"
      role="search"
      className={`grid grid-cols-[1fr_auto] font-bold ${
        compact
          ? "gap-y-1.5 text-xl lg:grid-cols-[auto_1fr_auto_auto] lg:items-center lg:text-3xl"
          : "gap-y-3 text-[2.5rem] leading-tight tracking-tight sm:gap-y-4 sm:text-7xl sm:leading-tight"
      }`}
    >
      <h1 className="contents">
        {/* Around the field, not tied by id: Next keeps the last pages, each with its own form. */}
        <label className="contents">
          <span className={compact ? "col-span-2 lg:col-span-1 lg:mr-4" : "col-span-2"}>내 창업 아이템</span>
          <span
            className={`col-start-1 row-start-2 min-w-0 cursor-text border-3 border-accent bg-surface leading-normal tracking-normal outline-accent focus-within:outline-3 focus-within:-outline-offset-6 ${
              compact
                ? "px-3 py-1.5 text-xl lg:col-start-2 lg:row-start-1 lg:text-2xl"
                : "px-3.5 py-2.5 text-[1.375rem] sm:px-6 sm:py-5 sm:text-4xl sm:leading-normal"
            }`}
          >
            <IdeaField key={idea} idea={idea} min={MIN_IDEA} max={MAX_IDEA} />
          </span>
        </label>
        <span className={compact ? "col-span-2 lg:col-span-1 lg:col-start-4 lg:ml-4" : "col-span-2"}>이미 있나?</span>
      </h1>
      <button
        type="submit"
        className={`col-start-2 row-start-2 cursor-pointer bg-accent tracking-normal text-on-accent hover:bg-accent-hover ${
          compact
            ? "px-4 text-base lg:col-start-3 lg:row-start-1 lg:self-stretch lg:px-6 lg:text-lg"
            : "px-4 text-lg sm:px-10 sm:text-2xl"
        }`}
      >
        찾아보기
      </button>
    </Form>
  );
}
