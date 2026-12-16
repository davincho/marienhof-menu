/* eslint-disable no-console */
import { unstable_cache } from "next/cache";

import HomePage from "../../components/HomePage";
import { marienRenderer } from "../../utils/render";
import Shell from "../../components/Shell";
import Regenerate from "../../components/Regenerate";
import { fetchMarienMenu, MARIEN_MENU_URL } from "../../utils/marien-menu";

export const revalidate = 60;

const getMenu = unstable_cache(fetchMarienMenu, ["marienhof-menu-v2"], {
  revalidate: 60,
  tags: ["marie"],
});

export default async function Page() {
  let menu;
  try {
    menu = await getMenu();
  } catch (error) {
    console.error("Unable to load the Marienhof menu", error);
    return (
      <Shell title="🧑🏼‍🍳 Marienhof Menu 🧑🏼‍🍳">
        <div role="status" className="space-y-4 rounded-md border-2 p-4">
          <p>
            Das Wochenmenü ist gerade nicht verfügbar. Bitte versuche es später
            erneut.
          </p>
          <a className="block underline" href={MARIEN_MENU_URL}>
            Original-Menü als PDF öffnen
          </a>
          <a className="block underline" href="tel:+431408890530">
            ☎️ Marienhof anrufen
          </a>
          <Regenerate />
        </div>
      </Shell>
    );
  }
  const { days, timestamp, weekDateRange } = menu;

  return (
    <HomePage
      title="Marienhof Menu"
      emoji="🧑🏼‍🍳"
      telNumber="+431408890530"
      days={days}
      weekDateRange={weekDateRange}
      timestamp={timestamp}
      menuRenderer={marienRenderer}
    />
  );
}
