import Link from "next/link";
import { EXAMPLES } from "@/lib/site";

const TIPS = [
  ["마지막 단어가 가장 중요합니다.", "커피, 이어폰처럼 무엇인지로 끝내세요. 이 단어로 시장을 정합니다."],
  ["특징은 한두 개만 적으세요.", "많을수록 맞는 브랜드가 줄어듭니다."],
  ["앱이나 서비스는 하는 일까지 적으세요.", "‘영어 앱’보다 ‘영어 회화를 연습하는 앱’이 좋습니다."],
  ["가게나 업체는 무엇을 해 주는지 적으세요.", "예: 노트북 수리 업체, 신발 세탁 가게"],
];

export function Tips() {
  return (
    <details>
      <summary className="cursor-pointer py-2 font-semibold hover:text-accent">
        어떻게 적으면 잘 찾나요
      </summary>
      <dl className="mt-1 space-y-3">
        {TIPS.map(([rule, why]) => (
          <div key={rule}>
            <dt className="font-semibold">{rule}</dt>
            <dd className="text-muted">{why}</dd>
          </div>
        ))}
      </dl>
    </details>
  );
}

export function Examples() {
  return (
    <section aria-labelledby="examples">
      <h2 id="examples" className="font-semibold">
        눌러서 바로 찾아보기
      </h2>
      <ul className="mt-1 divide-y divide-line">
        {EXAMPLES.map((example) => (
          <li key={example}>
            <Link
              href={{ pathname: "/item", query: { q: example } }}
              prefetch={false}
              className="block py-2.5 underline-offset-4 hover:text-accent hover:underline"
            >
              {example}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
