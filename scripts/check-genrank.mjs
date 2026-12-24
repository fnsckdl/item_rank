// Makes one GenRank API call to check the key. Run with: npm run check:api
const key = process.env.GENRANK_API_KEY;
if (!key) {
  console.error("GENRANK_API_KEY가 비어 있습니다. .env.local에 키를 넣어주세요.");
  process.exit(1);
}

const url = new URL("https://www.genrank.com/api/v2/categories");
url.search = new URLSearchParams({ language: "ko", q: "영어", limit: "5" }).toString();

const res = await fetch(url, {
  headers: { Authorization: `Bearer ${key}` },
  signal: AbortSignal.timeout(20_000),
});
const text = await res.text();
const h = (name) => res.headers.get(name) ?? "-";

console.log(`HTTP ${res.status}`);
console.log(`분당 한도 ${h("x-ratelimit-limit")}`);
console.log(`오늘 ${h("x-quota-remaining")}/${h("x-quota-limit")} 남음`);
console.log(`이번 달 ${h("x-quota-month-remaining")}/${h("x-quota-month-limit")} 남음`);

if (!res.ok) {
  console.error(text.slice(0, 500));
  process.exitCode = 1;
} else {
  for (const c of JSON.parse(text).categories) {
    console.log(`- ${c.name_ko} (${c.key}): ${c.leaders.map((l) => l.name).join(", ")}`);
  }
}
