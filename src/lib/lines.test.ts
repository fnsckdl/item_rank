import assert from "node:assert/strict";
import { test } from "node:test";
import { unbroken } from "./lines.ts";

const seen = (text: string) => unbroken(text).replace(/\u00a0/g, "_").replace(/\u2060/g, "+");

test("words that lean on the one before stay on its line", () => {
  assert.equal(seen("한국, 북미 모두 똑같은 건 찾지 못했습니다"), "한국, 북미 모두 똑같은_건 찾지 못했습니다");
  assert.equal(seen("아직 아무도 안 한 것일 수도 있습니다. 한 번 더"), "아직 아무도 안 한_것일_수도 있습니다. 한_번 더");
  assert.equal(seen("답변의 81%에 나오는 모모스커피"), "답변의 81%+에 나오는 모모스커피");
  assert.equal(seen("‘물에 안 젖는’을 묻는 커널형(인이어)이"), "‘물에 안 젖는’+을 묻는 커널형(인이어)+이");
});

test("words of their own may start a line", () => {
  const text = "펜슬 수리 업체, 건강 번역, 81% 넘는 수건";
  assert.equal(unbroken(text), text);
});
