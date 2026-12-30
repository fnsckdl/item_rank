// Opens the pages of popular ideas one after the other, so visitors find their markets stored and
// the minute's 30 calls stay free. Run it after a deployment and every Monday, when the new week is out:
//   npm run warm -- https://주소
import { POPULAR } from "../src/lib/popular.ts";

const [site = "http://localhost:3000", count = POPULAR.length] = process.argv.slice(2);
const PAUSE_MS = 30_000; // about half of the minute's calls, the rest is for visitors
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

for (const [at, idea] of POPULAR.slice(0, Number(count)).entries()) {
  const start = Date.now();
  for (let tries = 1; tries <= 3; tries++) {
    const page = await fetch(`${site}/item?${new URLSearchParams({ q: idea })}`).then((r) => r.text());
    if (page.includes("오늘 쓸 수 있는 조회 횟수") || page.includes("이번 달에 쓸 수 있는 조회 횟수")) {
      console.log("오늘이나 이번 달의 조회 횟수를 다 써서 멈춥니다.");
      process.exit(1);
    }
    if (page.includes("아이템을 많이 찾으셨습니다")) {
      console.log("이 컴퓨터에서 한 시간에 찾을 수 있는 만큼 찾아서 멈춥니다. 한 시간 뒤에 다시 실행하세요.");
      process.exit(1);
    }
    const limited = page.includes("요청이 몰려");
    console.log(`${at + 1}/${count} ${idea}: ${limited ? "한도에 걸려 다시 엽니다" : "저장했습니다"} (${((Date.now() - start) / 1000).toFixed(0)}초)`);
    if (!limited) break;
    await wait(60_000);
  }
  // A page that came at once was stored already.
  if (Date.now() - start > 1500) await wait(PAUSE_MS);
}
