import { describe, expect, it } from "vitest";

import parse from "./../marify.parse";
import input from "./marien-input.txt?raw";
import output from "./marien-output";
import currentInput from "./marien-2026-input.txt?raw";

describe("Marinify Menu Parsing - http://www.restaurant-marienhof.at/restaurant/pdf/wochenmenue.pdf", () => {
  it("Should parse input accordingly", () => {
    expect(parse(input).days).toEqual(output);
    expect(parse(input).weekDateRange).toEqual("28.11.–02.12.2022");
  });

  it("parses the current PDF with readable holiday text and unchanged dishes and prices", () => {
    const menu = parse(currentInput);
    expect(menu.weekDateRange).toBe("07.12.-11.12.2026");
    expect(menu.days.map((day) => day.length)).toEqual([3, 1, 3, 3, 3]);
    expect(menu.days[1]).toEqual([
      ["Das Marienhof-Team wünscht einen schönen Feiertag!"],
    ]);
    expect(menu.days[0][2]).toEqual([
      "Chilli con Carne mit Parmesan-Polentaecken & Sauerrahm-Dip",
      "9,80",
    ]);
    expect(menu.days.flatMap((day) => day.map((item) => item[1]))).toEqual([
      "2,90",
      "9,80",
      "9,80",
      undefined,
      "2,90",
      "9,80",
      "9,80",
      "2,90",
      "9,80",
      "9,80",
      "2,90",
      "9,80",
      "9,80",
    ]);
  });
});
