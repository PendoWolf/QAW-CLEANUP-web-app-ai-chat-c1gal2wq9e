// Pendo Track Events. The Pendo agent attaches the current visitor and account to each
// event, so the properties here never include visitor or account ids.

type TrackPropertyValue = string | number | boolean | string[];

export type TrackProperties = Record<string, TrackPropertyValue>;

declare global {
  interface Window {
    pendo?: { track?: (event: string, properties?: TrackProperties) => void };
  }
}

/** Sends a Pendo Track Event when the Pendo agent is loaded. Tracking never breaks the app. */
export function trackEvent(event: string, properties: TrackProperties): void {
  try {
    window.pendo?.track?.(event, properties);
  } catch {
    // Tracking is best effort: a Pendo failure must not affect the user's action.
  }
}

const DAY_MS = 24 * 60 * 60 * 1000;

/** Today's local date as `YYYY-MM-DD`, the format the trip form uses. */
function today(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

/** Whole days from one `YYYY-MM-DD` date to another. */
function daysBetween(from: string, to: string): number {
  return Math.round((Date.parse(to) - Date.parse(from)) / DAY_MS);
}

/** The number of days a trip lasts, counting its start and end dates. */
export function tripLengthDays(trip: { startDate: string; endDate: string }): number {
  return daysBetween(trip.startDate, trip.endDate) + 1;
}

/** Days from today until a trip starts. Negative once the trip has started. */
export function daysUntilStart(trip: { startDate: string }): number {
  return daysBetween(today(), trip.startDate);
}
