/**
 * useGenerateSampleData — Mutation Hook
 *
 * Generates sample blog posts via PostsService.
 * Invalidates the posts list cache on success.
 */

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { postsService } from '@/shared/services';
import { postKeys } from './constants';

export function useGenerateSampleData() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: () => postsService.generateSampleData(),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: postKeys.lists() });
        },
    });
}
