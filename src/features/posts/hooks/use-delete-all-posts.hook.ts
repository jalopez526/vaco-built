/**
 * useDeleteAllPosts — Mutation Hook
 *
 * Deletes all posts via PostsService.
 * Invalidates the entire post cache on success.
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postsService } from '@/shared/services';
import { postKeys } from './constants';

export function useDeleteAllPosts() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: () => postsService.removeAll(),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: postKeys.all });
        },
    });
}
