/**
 * usePostQuery — Query Hook
 *
 * Fetches a single post by ID via PostsService.
 * Only enabled when the id is provided.
 */

import { useQuery } from '@tanstack/react-query';
import { postsService } from '@/shared/services';
import { postKeys } from './constants';

export function usePostQuery(id: string | undefined) {
    return useQuery({
        queryKey: postKeys.detail(id!),
        queryFn: () => postsService.getById(id!),
        enabled: !!id,
        staleTime: 1000 * 60 * 2,
        retry: 2,
    });
}
