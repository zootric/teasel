/** "2026-11-18" becomes "18 November 2026". Fixed to UTC so the server and the browser always agree. */
export function formatNoteDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
