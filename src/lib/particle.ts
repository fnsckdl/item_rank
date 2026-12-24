/** 커피를, 이어폰을: the particle that fits the last sound of a word. */
export function particle(word: string, afterConsonant: string, afterVowel: string): string {
  const last = word.trim().at(-1) ?? "";
  if (/[가-힣]/.test(last)) {
    return (last.charCodeAt(0) - 0xac00) % 28 > 0 ? afterConsonant : afterVowel;
  }
  if (/\d/.test(last)) return /[013678]/.test(last) ? afterConsonant : afterVowel;
  // Letters are read out: L, M, N and R end in a consonant.
  return /[lmnr]/i.test(last) ? afterConsonant : afterVowel;
}
