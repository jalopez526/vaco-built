/**
 * useCreatePost — Mutation Hook
 *
 * Creates a new post via PostsService.
 * Invalidates the posts list cache on success.
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postsService } from '@/shared/services';
import { postKeys } from './constants';
import type { CreatePostPayload } from '../types';

export function useCreatePost() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (payload: CreatePostPayload) => postsService.create(payload),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: postKeys.lists() });
        },
    });
}
