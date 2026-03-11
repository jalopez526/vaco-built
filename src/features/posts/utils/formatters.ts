/**
 * Date Formatting Utilities
 *
 * Handles the timestamp format returned by the API
 * (e.g., "Fri Jan 26 09:30:20 PST 2018") and converts
 * to user-friendly display formats.
 */

/**
 * Formats an API timestamp into a readable date string.
 * Falls back gracefully if the timestamp is malformed.
 */
export function formatPostDate(timestamp: string): string {
    try {
        const date = new Date(timestamp);
        if (isNaN(date.getTime())) {
            return timestamp; // Return raw string if unparseable
        }
        return new Intl.DateTimeFormat('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        }).format(date);
    } catch {
        return timestamp;
    }
}

/**
 * Extracts just the Month and Year for grouping posts natively.
 */
export function formatMonthYear(timestamp: string): string {
    try {
        const date = new Date(timestamp);
        if (isNaN(date.getTime())) return 'Other';
        return new Intl.DateTimeFormat('en-US', {
            year: 'numeric',
            month: 'long',
        }).format(date);
    } catch {
        return 'Other';
    }
}

/**
 * Formats a timestamp into a relative time string (e.g., "3 days ago").
 */
export function formatRelativeTime(timestamp: string): string {
    try {
        const date = new Date(timestamp);
        if (isNaN(date.getTime())) return timestamp;

        const now = new Date();
        const diffMs = now.getTime() - date.getTime();
        const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

        if (diffDays === 0) return 'Today';
        if (diffDays === 1) return 'Yesterday';
        if (diffDays < 7) return `${diffDays} days ago`;
        if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
        if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
        return `${Math.floor(diffDays / 365)} years ago`;
    } catch {
        return timestamp;
    }
}

/**
 * Truncates an HTML string to a plain-text excerpt.
 * Strips tags and limits character count.
 */
export function createExcerpt(html: string, maxLength = 150): string {
    const text = html.replace(/<[^>]*>/g, '').trim();
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trimEnd() + '…';
}
