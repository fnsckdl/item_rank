import { openness, type Lead } from "./analysis.ts";
import { particle } from "./particle.ts";
import type { Verdict } from "./score";

export interface Finding {
  place: string;
  verdict: Verdict;
}

const listed = (places: string[]) =>
  places.reduce((all, place) => `${all}${particle(all, "과", "와")} ${place}`);

/** What the answers mean for someone about to start, and what to do next. */
export function conclude({
  korea,
  abroad,
  lead,
  canChange,
  silent = null,
}: {
  korea: Verdict;
  /** Only the places where every word of the idea could be looked for. */
  abroad: Finding[];
  /** Who leads the market of the idea as it is, when people ask for just that. */
  lead: Lead | null;
  /** Whether there are directions to show below. */
  canChange: boolean;
  /** The thing itself, when GenRank has nothing about it in Korea. */
  silent?: string | null;
}): { title: string; text: string } {
  if (korea === "exists") {
    const share = lead && Math.round(lead.share * 100);
    if (lead && openness(lead.share) === "open") {
      return {
        title: "이미 있지만, 독차지한 브랜드는 없습니다",
        text: `가장 자주 나온 ${lead.name}도 AI 답변의 ${share}%입니다. 그대로 시작할 틈이 있는지 먼저 살펴보세요.${
          canChange ? " 더 좁히고 싶으면 아래의 방향에서 바꿔 볼 수 있습니다." : ""
        }`,
      };
    }
    return {
      title: `한국에 이미 있습니다${canChange ? ". 조금 바꿔 보세요" : ""}`,
      text: lead
        ? `그대로 시작하면 AI 답변의 ${share}%에 나오는 ${lead.name}부터 넘어야 합니다.`
        : "그대로 시작하면 위 브랜드와 바로 부딪힙니다.",
    };
  }
  const there = abroad.filter((f) => f.verdict === "exists").map((f) => f.place);
  if (there.length > 0) {
    return {
      title: `${listed(there)}에는 있고, 한국에서는 찾지 못했습니다`,
      text: "해외 브랜드가 어떻게 팔고 있는지 먼저 보고, 한국에 들여올 수 있을지 따져 보세요.",
    };
  }
  if (silent) {
    return {
      title: `‘${silent}’ 자료를 찾지 못했습니다`,
      text: `GenRank의 AI 답변에 ‘${silent}’${particle(silent, "을", "를")} 다루는 브랜드가 나오지 않았습니다. 팔리지 않는다는 뜻은 아니니 직접 찾아보세요.`,
    };
  }
  if (korea === "similar") {
    return {
      title: "똑같은 건 찾지 못했습니다",
      text: `비슷한 브랜드와 정말 다른지 확인하세요.${canChange ? " 다른 점이 작다면 아래의 방향으로 바꿔 보세요." : ""}`,
    };
  }
  return {
    title:
      abroad.length === 0
        ? "한국에서 똑같은 건 찾지 못했습니다"
        : `${["한국", ...abroad.map((f) => f.place)].join(", ")} 모두 똑같은 건 찾지 못했습니다`,
    text: "GenRank 자료에 빠진 것일 수도, 아직 아무도 안 한 것일 수도 있습니다. 포털에서 한 번 더 찾아보고, 살 사람이 있는지 확인하세요.",
  };
}
