/**
 * Feature Routes: Posts
 *
 * Defines all routes for the posts feature.
 * These routes map directly to Container components, enforcing
 * the separation of concerns.
 */

import { createRoute } from '@tanstack/react-router';
import { rootRoute } from '@/app/router/root';
import {
    PostListContainer,
    PostDetailContainer,
    CreatePostContainer,
    EditPostContainer,
} from '../containers';

// Base layout-only route for posts (no path to act as a pure layout id)
export const postsRoute = createRoute({
    getParentRoute: () => rootRoute,
    id: 'posts',
});

// / - List all posts
export const postsListRoute = createRoute({
    getParentRoute: () => postsRoute,
    path: '/',
    validateSearch: (search: Record<string, unknown>): { admin?: boolean } => ({
        admin: search.admin === 'true' || search.admin === true,
    }),
    component: PostListContainer,
});

// /posts/new - Create a new post
export const postCreateRoute = createRoute({
    getParentRoute: () => postsRoute,
    path: '/posts/new',
    component: CreatePostContainer,
});

// /posts/$postId - View a single post
export const postDetailRoute = createRoute({
    getParentRoute: () => postsRoute,
    path: '/posts/$postId',
    component: function PostDetailRouteComponent() {
        const { postId } = postDetailRoute.useParams();
        return <PostDetailContainer postId={postId} />;
    },
});

// /posts/$postId/edit - Edit a single post
export const postEditRoute = createRoute({
    getParentRoute: () => postsRoute,
    path: '/posts/$postId/edit',
    component: function PostEditRouteComponent() {
        const { postId } = postEditRoute.useParams();
        return <EditPostContainer postId={postId} />;
    },
});

// Build the route tree for this feature
export const postsRouteTree = postsRoute.addChildren([
    postsListRoute,
    postCreateRoute,
    postDetailRoute,
    postEditRoute,
]);
