/**
 * The Doomsday limited edition: an emerald-and-iron theme until the end of 25 December 2026 (IST),
 * matching Spaces. Checked in the visitor's browser, so it turns itself off without a deploy.
 */
export const DOOMSDAY_ENDS_AT = Date.parse("2026-12-25T23:59:59+05:30");

export function doomsdayActive(now: number = Date.now()): boolean {
  return now < DOOMSDAY_ENDS_AT;
}
