/**
 * usePostsQuery — Query Hook
 *
 * Fetches the full list of posts via PostsService.
 * Used by container components to provide data to presentational list views.
 */

import { useQuery } from '@tanstack/react-query';
import { postsService } from '@/shared/services';
import { postKeys } from './constants';

export function usePostsQuery() {
    return useQuery({
        queryKey: postKeys.lists(),
        queryFn: () => postsService.getAll(),
        staleTime: 1000 * 60 * 2, // 2 minutes
        retry: 2,
    });
}
