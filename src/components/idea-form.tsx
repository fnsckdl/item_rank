import Form from "next/form";
import { MAX_IDEA, MIN_IDEA } from "@/lib/idea";
import { Blank } from "./blank";

/** The question the site answers, with a blank for the idea. */
export function IdeaForm({ idea = "", compact = false }: { idea?: string; compact?: boolean }) {
  return (
    <Form action="/item" role="search" className="relative">
      <h1
        className={
          compact
            ? "text-xl font-bold lg:flex lg:items-end lg:gap-4 lg:pr-36 lg:text-3xl lg:leading-[1.4]"
            : "text-[2.125rem] leading-tight font-bold tracking-tight sm:text-6xl sm:leading-tight"
        }
      >
        {/* Around the field, not tied by id: Next keeps the last pages, each with its own form. */}
        <label className="contents">
          <span className="block shrink-0">내 창업 아이템</span>
          <span className={compact ? "flex text-[1.625rem] leading-[1.4] lg:flex-1 lg:text-3xl lg:leading-[1.4]" : "flex"}>
            <Blank key={idea} idea={idea} min={MIN_IDEA} max={MAX_IDEA} />
          </span>
        </label>
        <span className={`mt-2 flex shrink-0 items-center ${compact ? "min-h-11 lg:mt-0 lg:min-h-0" : "min-h-13 sm:min-h-20"}`}>
          이미 있나?
        </span>
      </h1>
      <button
        type="submit"
        className={`absolute right-0 bottom-0 cursor-pointer rounded-sm bg-accent font-semibold text-on-accent hover:bg-accent-hover ${
          compact ? "h-11 px-5" : "h-13 px-6 text-lg sm:h-16 sm:px-9 sm:text-xl"
        }`}
      >
        찾아보기
      </button>
    </Form>
  );
}
