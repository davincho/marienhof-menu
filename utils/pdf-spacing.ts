// In letter-spaced PDF text, single spaces separate letters while wider gaps
// separate words. Recover those boundaries before collapsing whitespace.
export function normalizePdfSpacing(line: string): string {
  const text = line.replace(/\u00a0/g, " ").trim();
  const words = text.split(/[ \t]{2,}/);
  const letter = "[A-Za-zÄÖÜäöüß]";
  const spacedLetter = new RegExp(`^${letter}(?:[-'’]${letter})?[.,!?;:]?$`);
  const hasSpacedWord = new RegExp(`(?:${letter} ){2}${letter}`).test(text);
  const allTokensAreSpaced = words.every((word) =>
    word
      .split(/ +/)
      .every(
        (token) =>
          spacedLetter.test(token) ||
          /^[*.,!?;:€–—-]+$/.test(token) ||
          /^\d+(?:[.,]\d+)*$/.test(token),
      ),
  );

  if (hasSpacedWord && allTokensAreSpaced) {
    return words
      .map((word) => word.replace(/ /g, ""))
      .join(" ")
      .replace(/^\*+\s*|\s*\*+$/g, "");
  }

  return text.replace(/[ \t]+/g, " ");
}
