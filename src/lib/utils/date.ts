const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
];

/**
 * Formats a date as e.g. "Sat 27, Jul 2024" (in UTC, so frontmatter dates
 * like `2024-07-27` don't shift with the build machine's timezone).
 */
export function readableDate(date: Date): string {
    const day = DAYS[date.getUTCDay()];
    const daynum = String(date.getUTCDate()).padStart(2, "0");
    const month = MONTHS[date.getUTCMonth()];
    const year = date.getUTCFullYear();

    return `${day} ${daynum}, ${month} ${year}`;
}
