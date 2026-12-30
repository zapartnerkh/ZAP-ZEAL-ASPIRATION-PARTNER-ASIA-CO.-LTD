// Centralized seasonal festival calendar and theme resolver for ZAP.
// All date evaluations use the Asia/Phnom_Penh timezone (UTC+7) so activation
// and expiration are deterministic across server (Cloudflare) and client browsers.

export const SEASONAL_TIMEZONE = "Asia/Phnom_Penh";

export const SEASONAL_THEME_IDS = {
  NONE: "none",
  CHRISTMAS: "christmas",
  NEW_YEAR: "new-year",
  KHMER_NEW_YEAR: "khmer-new-year",
};

// Centralized registry of Cambodian, Japanese, and international festivals.
// Only implemented themes have `enabled: true`; future festivals can be turned on
// by adding their per-year dates and UI component without changing this resolver.
export const SEASONAL_EVENTS = [
  {
    id: SEASONAL_THEME_IDS.NEW_YEAR,
    name: "Happy New Year 2027",
    country: "International",
    enabled: true,
    priority: 25,
    greeting: "Happy New Year 2027",
    datesByYear: {
      2027: { start: "2026-12-31", end: "2027-01-07" },
    },
  },
  {
    id: SEASONAL_THEME_IDS.KHMER_NEW_YEAR,
    name: "Khmer New Year",
    country: "Cambodia",
    enabled: true,
    priority: 20,
    greeting: "Happy Khmer New Year",
    // Khmer New Year dates vary slightly by year; configure each year here.
    datesByYear: {
      2026: { start: "2026-04-13", end: "2026-04-17" },
      2027: { start: "2027-04-13", end: "2027-04-17" },
      2028: { start: "2028-04-13", end: "2028-04-17" },
    },
  },
  {
    id: SEASONAL_THEME_IDS.CHRISTMAS,
    name: "Christmas",
    country: "International",
    enabled: true,
    priority: 10,
    datesByYear: {
      2026: { start: "2026-12-01", end: "2026-12-30" },
      2027: { start: "2027-12-01", end: "2027-12-30" },
    },
  },
  // Planned future seasonal themes (disabled until implemented):
  { id: "japanese-new-year", name: "Japanese New Year", country: "Japan", enabled: false, priority: 15, datesByYear: {} },
  { id: "chinese-new-year", name: "Chinese New Year", country: "International", enabled: false, priority: 15, datesByYear: {} },
  { id: "sakura", name: "Sakura Season", country: "Japan", enabled: false, priority: 10, datesByYear: {} },
  { id: "tanabata", name: "Tanabata", country: "Japan", enabled: false, priority: 10, datesByYear: {} },
  { id: "obon", name: "Obon", country: "Japan", enabled: false, priority: 10, datesByYear: {} },
  { id: "pchum-ben", name: "Pchum Ben", country: "Cambodia", enabled: false, priority: 15, datesByYear: {} },
  { id: "autumn-leaves", name: "Autumn Leaves", country: "Japan", enabled: false, priority: 10, datesByYear: {} },
  { id: "water-festival", name: "Water Festival", country: "Cambodia", enabled: false, priority: 15, datesByYear: {} },
];

const ENABLED_THEME_IDS = new Set(
  SEASONAL_EVENTS.filter((e) => e.enabled).map((e) => e.id)
);

/**
 * Formats a Date (or ISO date string) as YYYY-MM-DD in Asia/Phnom_Penh.
 */
export function getPhnomPenhDateString(input = new Date()) {
  if (typeof input === "string" && /^\d{4}-\d{2}-\d{2}$/.test(input.trim())) {
    return input.trim();
  }
  const date = input instanceof Date ? input : new Date(input);
  if (Number.isNaN(date.getTime())) {
    return getPhnomPenhDateString(new Date());
  }

  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: SEASONAL_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);

  const year = parts.find((p) => p.type === "year")?.value;
  const month = parts.find((p) => p.type === "month")?.value;
  const day = parts.find((p) => p.type === "day")?.value;
  return `${year}-${month}-${day}`;
}

/**
 * Checks whether a YYYY-MM-DD date string falls within any configured year window
 * of an event (supports windows that cross year boundaries such as Dec 31 -> Jan 3).
 */
export function isDateInEventWindow(dateStr, event) {
  if (!event || !event.enabled || !event.datesByYear) return false;
  for (const range of Object.values(event.datesByYear)) {
    if (!range || !range.start || !range.end) continue;
    if (dateStr >= range.start && dateStr <= range.end) {
      return true;
    }
  }
  return false;
}

export function getSeasonalEventById(id) {
  return SEASONAL_EVENTS.find((event) => event.id === id) || null;
}

/**
 * Resolves the single active seasonal theme ID (or null for the default website).
 * Guarantees that at most one seasonal theme is active at a time, so Christmas snow
 * can never appear during Khmer New Year.
 */
export function resolveActiveSeasonalTheme({
  now = new Date(),
  forcedTheme = null,
  disabled = false,
} = {}) {
  if (disabled) return null;

  if (typeof forcedTheme === "string" && forcedTheme.trim()) {
    const normalized = forcedTheme.trim().toLowerCase();
    if (normalized === SEASONAL_THEME_IDS.NONE || normalized === "off" || normalized === "false") {
      return null;
    }
    if (ENABLED_THEME_IDS.has(normalized)) {
      return normalized;
    }
  }

  const today = getPhnomPenhDateString(now);
  const matching = SEASONAL_EVENTS.filter((event) =>
    isDateInEventWindow(today, event)
  ).sort((a, b) => (b.priority || 0) - (a.priority || 0));

  return matching.length > 0 ? matching[0].id : null;
}

/**
 * Server-side helper reading runtime Cloudflare/Node env overrides without
 * build-time NEXT_PUBLIC_ inlining.
 */
export function resolveServerSeasonalTheme(env = process.env) {
  const rawTheme = env?.SEASONAL_THEME || null;
  const legacySnowDisabled = env?.SEASONAL_SNOW === "false";
  const resolved = resolveActiveSeasonalTheme({
    now: new Date(),
    forcedTheme: rawTheme,
    disabled: rawTheme === "none" || rawTheme === "off" || rawTheme === "false",
  });

  // Preserve backwards-compatibility with SEASONAL_SNOW=false for Christmas only
  if (legacySnowDisabled && resolved === SEASONAL_THEME_IDS.CHRISTMAS) {
    return null;
  }
  return resolved;
}
