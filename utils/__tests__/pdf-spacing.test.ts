import { describe, expect, it } from "vitest";
import { normalizePdfSpacing } from "../pdf-spacing";

describe("PDF letter spacing", () => {
  it("repairs the Tuesday holiday notice using the PDF's wider word gaps", () => {
    expect(
      normalizePdfSpacing(
        "* * *   D a s   M a r i e n h o f-T e a m   w ü n s c h t   e i n e n   s c h ö n e n   F e i e r t a g !   * * *",
      ),
    ).toBe("Das Marienhof-Team wünscht einen schönen Feiertag!");
  });

  it("handles short words, nonbreaking spaces, and punctuation", () => {
    expect(
      normalizePdfSpacing("W i r   s i n d   a m   M o n t a g   d a !"),
    ).toBe("Wir sind am Montag da!");
    expect(
      normalizePdfSpacing(
        "S\u00a0c\u00a0h\u00a0ö\u00a0n\u00a0e\u00a0n   F e i e r t a g !",
      ),
    ).toBe("Schönen Feiertag!");
  });

  it("keeps numeric prices intact", () => {
    expect(normalizePdfSpacing("S u p p e   €   2,90")).toBe("Suppe € 2,90");
  });

  it.each([
    [
      "Hühnerbouillon mit Fritatten € 2,90",
      "Hühnerbouillon mit Fritatten € 2,90",
    ],
    ["  Chilli con Carne   €      9,80  ", "Chilli con Carne € 9,80"],
    ["Vitamine A B C mit Reis", "Vitamine A B C mit Reis"],
    ["Menüplan 07.12.-11.12.2026", "Menüplan 07.12.-11.12.2026"],
  ])("preserves source wording and punctuation: %s", (input, expected) => {
    expect(normalizePdfSpacing(input)).toBe(expected);
  });
});
