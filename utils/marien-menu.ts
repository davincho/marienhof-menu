import pdf from "../app/pdfShim";
import parser from "./marify.parse";

export const MARIEN_MENU_URL =
  "https://www.restaurant-marienhof.at/pdf/wochenmenue.pdf";

export async function fetchMarienMenu() {
  const response = await fetch(MARIEN_MENU_URL, {
    signal: AbortSignal.timeout(15_000),
  });

  if (!response.ok) {
    throw new Error(`Marienhof menu request failed: ${response.status}`);
  }

  const buffer = Buffer.from(await response.arrayBuffer());
  if (!buffer.subarray(0, 5).equals(Buffer.from("%PDF-"))) {
    throw new Error("Marienhof menu response is not a PDF");
  }

  const data = await pdf(buffer);
  const menu = parser(data.text);
  if (!menu.weekDateRange || menu.days.length !== 5) {
    throw new Error("Marienhof menu format was not recognized");
  }

  return {
    ...menu,
    timestamp: response.headers.get("date") ?? new Date().toISOString(),
  };
}
