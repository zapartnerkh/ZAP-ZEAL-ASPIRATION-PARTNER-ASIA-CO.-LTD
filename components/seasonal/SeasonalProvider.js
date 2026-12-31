"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  SEASONAL_THEME_IDS,
  resolveActiveSeasonalTheme,
} from "../../lib/seasonal/calendar";
import SeasonalSnow from "../SeasonalSnow";
import KhmerNewYear from "./KhmerNewYear";
import NewYear2027 from "./NewYear2027";
import SeasonalFestivalOverlay, {
  isManagedFestivalTheme,
} from "./SeasonalFestivalOverlay";

const SeasonalContext = createContext({
  activeTheme: null,
});

export function useSeasonalTheme() {
  return useContext(SeasonalContext);
}

export default function SeasonalProvider({ initialTheme = null, children }) {
  const [activeTheme, setActiveTheme] = useState(initialTheme);

  useEffect(() => {
    const syncTheme = () => {
      const params = new URLSearchParams(window.location.search);
      const queryTheme = params.get("seasonal");
      const queryDate = params.get("seasonalDate");

      if (queryTheme) {
        setActiveTheme(
          resolveActiveSeasonalTheme({ forcedTheme: queryTheme })
        );
        return;
      }
      if (queryDate) {
        setActiveTheme(
          resolveActiveSeasonalTheme({ now: queryDate })
        );
        return;
      }

      // Always re-evaluate the Asia/Phnom_Penh calendar on the client so static pages
      // automatically activate/expire across date boundaries without requiring a rebuild.
      setActiveTheme(resolveActiveSeasonalTheme({ now: new Date() }));
    };

    syncTheme();
  }, [initialTheme]);

  return (
    <SeasonalContext.Provider value={{ activeTheme }}>
      {children}
      {activeTheme === SEASONAL_THEME_IDS.CHRISTMAS && (
        <SeasonalSnow enabled bypassDateCheck />
      )}
      {activeTheme === SEASONAL_THEME_IDS.NEW_YEAR && <NewYear2027 />}
      {activeTheme === SEASONAL_THEME_IDS.KHMER_NEW_YEAR && <KhmerNewYear />}
      {isManagedFestivalTheme(activeTheme) && (
        <SeasonalFestivalOverlay themeId={activeTheme} />
      )}
    </SeasonalContext.Provider>
  );
}
