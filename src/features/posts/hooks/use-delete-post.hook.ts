/**
 * useDeletePost — Mutation Hook
 *
 * Deletes a single post via PostsService.
 * Invalidates the entire post cache on success.
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postsService } from '@/shared/services';
import { postKeys } from './constants';

export function useDeletePost() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: string) => postsService.remove(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: postKeys.all });
        },
    });
}
