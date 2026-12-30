"use client";

import { createContext, useContext, useEffect, useState } from "react";
import {
  SEASONAL_THEME_IDS,
  resolveActiveSeasonalTheme,
} from "../../lib/seasonal/calendar";
import SeasonalSnow from "../SeasonalSnow";
import KhmerNewYear from "./KhmerNewYear";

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

      // If server explicitly forced a theme or resolved one, keep calendar in sync on client
      if (initialTheme) {
        setActiveTheme(initialTheme);
        return;
      }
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
      {activeTheme === SEASONAL_THEME_IDS.KHMER_NEW_YEAR && <KhmerNewYear />}
    </SeasonalContext.Provider>
  );
}
