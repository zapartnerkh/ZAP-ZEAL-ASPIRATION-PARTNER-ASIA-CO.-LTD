// Centralized seasonal festival calendar and theme resolver for ZAP.
// All date evaluations use the Asia/Phnom_Penh timezone (UTC+7) so activation
// and expiration are deterministic across server (Cloudflare) and client browsers.

export const SEASONAL_TIMEZONE = "Asia/Phnom_Penh";

export const SEASONAL_THEME_IDS = {
  NONE: "none",
  CHRISTMAS: "christmas",
  NEW_YEAR: "new-year",
  KHMER_NEW_YEAR: "khmer-new-year",
  JAPANESE_NEW_YEAR: "japanese-new-year",
  CHINESE_NEW_YEAR: "chinese-new-year",
  SAKURA: "sakura",
  TANABATA: "tanabata",
  OBON: "obon",
  PCHUM_BEN: "pchum-ben",
  AUTUMN_LEAVES: "autumn-leaves",
  WATER_FESTIVAL: "water-festival",
};

// Centralized registry of Cambodian, Japanese, and international festivals.
// Priority rules (higher wins when windows overlap):
//   25: Special New Year 2027 campaign (Dec 31, 2026 - Jan 7, 2027)
//   20: Khmer New Year (major Cambodian national holiday)
//   19: Pchum Ben & Water Festival (major Cambodian holidays; override Autumn Leaves in Nov)
//   18: Japanese New Year (active automatically in 2028+ after New Year 2027 campaign)
//   17: Chinese New Year (lunar dates configured per year)
//   15: Tanabata & Obon (short Japanese cultural festivals)
//   10: Multi-week seasonal backdrops (Sakura, Autumn Leaves, Christmas)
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
    id: SEASONAL_THEME_IDS.PCHUM_BEN,
    name: "Pchum Ben",
    country: "Cambodia",
    enabled: true,
    priority: 19,
    // 2027 confirmed (Sep 29 - Oct 1); 2028 lunar projection (Sep 17 - Sep 19, subject to sub-decree).
    datesByYear: {
      2027: { start: "2027-09-29", end: "2027-10-01" },
      2028: { start: "2028-09-17", end: "2028-09-19" },
    },
  },
  {
    id: SEASONAL_THEME_IDS.WATER_FESTIVAL,
    name: "Water Festival",
    country: "Cambodia",
    enabled: true,
    priority: 19,
    // Bon Om Touk: 2027 confirmed (Nov 12 - 14); 2028 lunar projection (Oct 31 - Nov 2, subject to sub-decree).
    datesByYear: {
      2027: { start: "2027-11-12", end: "2027-11-14" },
      2028: { start: "2028-10-31", end: "2028-11-02" },
    },
  },
  {
    id: SEASONAL_THEME_IDS.JAPANESE_NEW_YEAR,
    name: "Japanese New Year",
    country: "Japan",
    enabled: true,
    priority: 18,
    // Shogatsu (Jan 1 - Jan 7). In 2027 yields to Happy New Year 2027 (priority 25); activates automatically in 2028.
    datesByYear: {
      2027: { start: "2027-01-01", end: "2027-01-07" },
      2028: { start: "2028-01-01", end: "2028-01-07" },
    },
  },
  {
    id: SEASONAL_THEME_IDS.CHINESE_NEW_YEAR,
    name: "Chinese New Year",
    country: "International",
    enabled: true,
    priority: 17,
    // Lunar New Year Day: Feb 6, 2027 (window Feb 5 - 10) and Jan 26, 2028 (window Jan 25 - 30).
    datesByYear: {
      2027: { start: "2027-02-05", end: "2027-02-10" },
      2028: { start: "2028-01-25", end: "2028-01-30" },
    },
  },
  {
    id: SEASONAL_THEME_IDS.TANABATA,
    name: "Tanabata",
    country: "Japan",
    enabled: true,
    priority: 15,
    // Japanese Star Festival (July 7).
    datesByYear: {
      2027: { start: "2027-07-01", end: "2027-07-07" },
      2028: { start: "2028-07-01", end: "2028-07-07" },
    },
  },
  {
    id: SEASONAL_THEME_IDS.OBON,
    name: "Obon",
    country: "Japan",
    enabled: true,
    priority: 15,
    // Traditional Japanese Obon observance (Aug 13 - 16).
    datesByYear: {
      2027: { start: "2027-08-13", end: "2027-08-16" },
      2028: { start: "2028-08-13", end: "2028-08-16" },
    },
  },
  {
    id: SEASONAL_THEME_IDS.SAKURA,
    name: "Sakura Season",
    country: "Japan",
    enabled: true,
    priority: 10,
    // Peak cherry blossom season (ends Apr 12 right before Khmer New Year).
    datesByYear: {
      2027: { start: "2027-03-25", end: "2027-04-12" },
      2028: { start: "2028-03-25", end: "2028-04-12" },
    },
  },
  {
    id: SEASONAL_THEME_IDS.AUTUMN_LEAVES,
    name: "Autumn Leaves",
    country: "Japan",
    enabled: true,
    priority: 10,
    // Peak Koyo season (Nov 1 - 25); automatically yields to Water Festival during overlap days.
    datesByYear: {
      2027: { start: "2027-11-01", end: "2027-11-25" },
      2028: { start: "2028-11-01", end: "2028-11-25" },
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
      2028: { start: "2028-12-01", end: "2028-12-30" },
    },
  },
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
