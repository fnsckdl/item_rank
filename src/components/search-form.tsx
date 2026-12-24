import Form from "next/form";
import { MAX_IDEA, MIN_IDEA } from "@/lib/idea";

export function SearchForm({ idea = "" }: { idea?: string }) {
  return (
    <Form action="/" role="search" className="flex flex-col gap-2 sm:flex-row">
      <label htmlFor="idea" className="sr-only">
        창업 아이템
      </label>
      <input
        key={idea}
        id="idea"
        name="q"
        type="search"
        required
        minLength={MIN_IDEA}
        maxLength={MAX_IDEA}
        defaultValue={idea}
        autoComplete="off"
        placeholder="예: 중고 명품을 거래하는 앱"
        className="min-w-0 flex-1 rounded-lg border border-line-strong bg-surface px-4 py-3 text-lg placeholder:text-muted"
      />
      <button
        type="submit"
        className="shrink-0 cursor-pointer rounded-lg bg-accent px-6 py-3 text-lg font-semibold text-on-accent hover:bg-accent-hover"
      >
        찾아보기
      </button>
    </Form>
  );
}
