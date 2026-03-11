/**
 * PostDetailContainer
 *
 * Coordinates data fetching and deletion for a single post.
 */

import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { usePostQuery, useDeletePost } from '../hooks';
import { PostDetails } from '../components/PostDetails';
import {
    PostDetailSkeleton,
    ErrorState,
    ConfirmDialog,
    Button,
} from '@/shared/components';

interface PostDetailContainerProps {
    postId: string;
}

export function PostDetailContainer({ postId }: PostDetailContainerProps) {
    const navigate = useNavigate();

    // Queries & Mutations
    const { data: post, isLoading, isError } = usePostQuery(postId);
    const { mutate: deletePost, isPending: isDeleting } = useDeletePost();

    // Local State
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);

    // Handlers
    const handleEdit = () => {
        void navigate({ to: `/posts/${postId}/edit` });
    };

    const handleBack = () => {
        void navigate({ to: '/' });
    };

    const handleDelete = () => {
        deletePost(postId, {
            onSuccess: () => {
                setIsConfirmOpen(false);
                void navigate({ to: '/' });
            },
        });
    };

    if (isLoading) {
        return <PostDetailSkeleton />;
    }

    if (isError || !post) {
        return (
            <div className="max-w-3xl mx-auto mt-12 text-center">
                <ErrorState
                    title="Post not found"
                    message="We couldn't load this post. It may have been deleted."
                />
                <div className="mt-6 flex justify-center">
                    <Button variant="secondary" onClick={handleBack}>
                        Back to Home
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <>
            <PostDetails
                post={post}
                onEdit={handleEdit}
                onDelete={() => setIsConfirmOpen(true)}
                onBack={handleBack}
                isDeleting={isDeleting}
            />

            <ConfirmDialog
                isOpen={isConfirmOpen}
                title="Delete this post?"
                message={`Are you sure you want to delete "${post.title}"? This cannot be undone.`}
                confirmLabel="Delete"
                isLoading={isDeleting}
                onConfirm={handleDelete}
                onCancel={() => setIsConfirmOpen(false)}
            />
        </>
    );
}
