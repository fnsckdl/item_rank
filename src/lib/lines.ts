/**
 * Keeps a line from ending where the reader would trip: "똑같은 건", "한 번", "언급된 것만" stay
 * together, and so does a particle with the "81%" or the ‘quoted words’ before it.
 */
export const unbroken = (text: string) =>
  text
    .replace(/[%’”)](?=\p{L})/gu, "$&\u2060")
    .replace(/ (?=(?:건|것[가-힣]{0,2}|수[가는도]?|번)(?![가-힣]))/gu, "\u00a0");
