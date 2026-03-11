/**
 * Post Query Keys
 *
 * Centralized query key factory for consistent cache management.
 * Using a factory pattern ensures type-safe, refactor-friendly keys.
 *
 * Hierarchy:
 *   ['posts']           → invalidates everything post-related
 *   ['posts', 'list']   → invalidates the list of all posts
 *   ['posts', 'detail', id] → invalidates a specific post
 */

export const postKeys = {
    all: ['posts'] as const,
    lists: () => [...postKeys.all, 'list'] as const,
    detail: (id: string) => [...postKeys.all, 'detail', id] as const,
};
