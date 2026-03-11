/**
 * useUpdatePost — Mutation Hook
 *
 * Updates an existing post via PostsService.
 * Invalidates both the detail and list caches on success.
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postsService } from '@/shared/services';
import { postKeys } from './constants';
import type { UpdatePostPayload } from '../types';

interface UpdatePostVariables {
    id: string;
    payload: UpdatePostPayload;
}

export function useUpdatePost() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, payload }: UpdatePostVariables) =>
            postsService.update(id, payload),
        onSuccess: (_data, variables) => {
            queryClient.invalidateQueries({
                queryKey: postKeys.detail(variables.id),
            });
            queryClient.invalidateQueries({ queryKey: postKeys.lists() });
        },
    });
}
