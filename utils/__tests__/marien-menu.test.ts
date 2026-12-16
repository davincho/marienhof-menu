import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchMarienMenu, MARIEN_MENU_URL } from "../marien-menu";

const { parsePdf } = vi.hoisted(() => ({ parsePdf: vi.fn() }));
vi.mock("../../app/pdfShim", () => ({ default: parsePdf }));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetAllMocks();
});

describe("Marienhof menu download", () => {
  it("rejects an upstream 404 before attempting to parse HTML as a PDF", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("Not found", { status: 404 })),
    );
    await expect(fetchMarienMenu()).rejects.toThrow("404");
    expect(parsePdf).not.toHaveBeenCalled();
  });

  it("rejects an HTML response even when the upstream returns 200", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("<html>Unavailable</html>")),
    );
    await expect(fetchMarienMenu()).rejects.toThrow("not a PDF");
    expect(parsePdf).not.toHaveBeenCalled();
  });

  it("downloads from the current HTTPS URL and parses a full week", async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response("%PDF-test"));
    vi.stubGlobal("fetch", fetchMock);
    parsePdf.mockResolvedValue({
      text: `Menüplan 07.12.-11.12.2026\n${[
        "Montag",
        "Dienstag",
        "Mittwoch",
        "Donnerstag",
        "Freitag",
      ]
        .map((day) => `${day}\nSuppe € 2,90`)
        .join("\n")}\nWOCHENEMPFEHLUNG`,
    });
    const menu = await fetchMarienMenu();
    expect(fetchMock).toHaveBeenCalledWith(
      MARIEN_MENU_URL,
      expect.objectContaining({ signal: expect.any(AbortSignal) }),
    );
    expect(menu.days).toHaveLength(5);
    expect(menu.days[0]).toEqual([["Suppe", "2,90"]]);
    expect(menu.weekDateRange).toBe("07.12.-11.12.2026");
    expect(menu.timestamp).toBeTruthy();
  });

  it("rejects a PDF whose menu layout is no longer recognized", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("%PDF-test")),
    );
    parsePdf.mockResolvedValue({ text: "A different document" });
    await expect(fetchMarienMenu()).rejects.toThrow(
      "format was not recognized",
    );
  });
});
