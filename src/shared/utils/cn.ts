/**
 * cn — Class Name Merge Utility
 *
 * A simple utility to merge CSS class names, filtering out falsy values.
 * Keeps the bundle small without needing clsx or classnames packages.
 */

export function cn(
    ...classes: (string | boolean | null | undefined)[]
): string {
    return classes.filter(Boolean).join(' ');
}
