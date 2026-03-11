/**
 * PostListContainer
 *
 * Coordinates data fetching and mutations for the posts list.
 * Passes data and callbacks to the presentational PostList and Toolbar.
 */

import { useState } from 'react';
import { useNavigate, useSearch } from '@tanstack/react-router';
import {
    usePostsQuery,
    useGenerateSampleData,
    useDeleteAllPosts,
} from '../hooks';
import { PostList, GroupedPostList, Toolbar } from '../components';
import { formatMonthYear } from '../utils/formatters';
import type { Post } from '../types';
import {
    PostListSkeleton,
    ErrorState,
    EmptyState,
    ConfirmDialog,
} from '@/shared/components';
import toast from 'react-hot-toast';

export function PostListContainer() {
    const navigate = useNavigate();
    const { admin: isAdmin } = useSearch({ strict: false });

    // Queries & Mutations
    const { data: posts, isLoading, isError, refetch } = usePostsQuery();
    const { mutate: generateData, isPending: isGenerating } =
        useGenerateSampleData();
    const { mutate: deleteAll, isPending: isDeleting } = useDeleteAllPosts();

    // Local State
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const [viewMode, setViewMode] = useState<'list' | 'grouped'>('list');

    // Handlers
    const handleNavigateToPost = (id: string) => {
        void navigate({ to: `/posts/${id}` });
    };

    const handleCreatePost = () => {
        void navigate({ to: '/posts/new' });
    };

    const handleDeleteAll = () => {
        deleteAll(undefined, {
            onSuccess: () => setIsConfirmOpen(false),
        });
    };

    if (isLoading) {
        return (
            <div className="max-w-4xl mx-auto">
                <Toolbar
                    postCount={0}
                    onCreatePost={handleCreatePost}
                    onGenerateSampleData={() => { }}
                    onDeleteAllPosts={() => { }}
                    viewMode={viewMode}
                    onViewModeChange={setViewMode}
                    isAdmin={!!isAdmin}
                />
                <PostListSkeleton count={3} />
            </div>
        );
    }

    if (isError) {
        return (
            <div className="max-w-4xl mx-auto mt-12">
                <ErrorState
                    title="Failed to load posts"
                    onRetry={() => void refetch()}
                />
            </div>
        );
    }

    const hasPosts = posts && posts.length > 0;

    // Derived State: Sort posts newest first
    const sortedPosts = hasPosts
        ? [...posts].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
        : [];

    // Group posts if in grouped mode
    let groupedPosts: Array<[string, Post[]]> = [];
    if (viewMode === 'grouped' && hasPosts) {
        const groups: Record<string, Post[]> = {};
        sortedPosts.forEach((post) => {
            const groupName = formatMonthYear(post.timestamp);
            if (!groups[groupName]) groups[groupName] = [];
            groups[groupName].push(post);
        });
        groupedPosts = Object.entries(groups);
    }

    return (
        <div className="max-w-4xl mx-auto">
            <Toolbar
                postCount={posts?.length ?? 0}
                viewMode={viewMode}
                onViewModeChange={setViewMode}
                onCreatePost={handleCreatePost}
                onGenerateSampleData={() => generateData(undefined, {
                    onSuccess: () => toast.success('Sample data generated successfully!'),
                    onError: () => toast.error('Failed to generate sample data.'),
                })}
                onDeleteAllPosts={() => setIsConfirmOpen(true)}
                isGenerating={isGenerating}
                isDeletingAll={isDeleting}
                isAdmin={!!isAdmin}
            />

            {hasPosts ? (
                viewMode === 'grouped' ? (
                    <GroupedPostList groupedPosts={groupedPosts} onNavigateToPost={handleNavigateToPost} />
                ) : (
                    <PostList posts={sortedPosts} onNavigateToPost={handleNavigateToPost} />
                )
            ) : (
                <EmptyState
                    title="No posts yet"
                    description="Get started by creating a new blog post or generating some sample data."
                />
            )}

            <ConfirmDialog
                isOpen={isConfirmOpen}
                title="Delete all posts?"
                message="This action cannot be undone. All blog posts will be permanently removed."
                confirmLabel="Delete All"
                isLoading={isDeleting}
                onConfirm={handleDeleteAll}
                onCancel={() => setIsConfirmOpen(false)}
            />
        </div>
    );
}
