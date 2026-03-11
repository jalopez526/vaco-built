/**
 * EditPostContainer
 *
 * Composes the PostForm with data fetching and the update mutation.
 */

import { useNavigate } from '@tanstack/react-router';
import { usePostQuery, useUpdatePost, usePostForm } from '../hooks';
import { PostForm } from '../components/PostForm';
import { PostDetailSkeleton, ErrorState, Button } from '@/shared/components';
import toast from 'react-hot-toast';
import type { PostFormValues } from '../types';

interface EditPostContainerProps {
    postId: string;
}

export function EditPostContainer({ postId }: EditPostContainerProps) {
    const navigate = useNavigate();

    // Queries
    const { data: post, isLoading, isError } = usePostQuery(postId);
    const { mutate: updatePost, isPending } = useUpdatePost();

    // Custom hook manages form state via react-hook-form. 
    // Passes initial values dynamically as data loads.
    const form = usePostForm({
        initialValues: post ? { title: post.title, text: post.text } : undefined,
    });

    const handleSubmit = (values: PostFormValues) => {
        updatePost(
            { id: postId, payload: { ...values, timestamp: new Date().toISOString() } },
            {
                onSuccess: () => {
                    toast.success('Post updated successfully');
                    void navigate({ to: `/posts/${postId}` });
                },
                onError: () => {
                    toast.error('Failed to update post. Please try again.');
                }
            }
        );
    };

    const handleCancel = () => {
        void navigate({ to: `/posts/${postId}` });
    };

    if (isLoading) {
        return <PostDetailSkeleton />;
    }

    if (isError || !post) {
        return (
            <div className="max-w-3xl mx-auto mt-12 text-center">
                <ErrorState
                    title="Post not found"
                    message="We couldn't load this post for editing."
                />
                <div className="mt-6 flex justify-center">
                    <Button variant="secondary" onClick={() => void navigate({ to: '/' })}>
                        Back to Home
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <PostForm
            form={form}
            isSubmitting={isPending}
            mode="edit"
            onSubmit={handleSubmit}
            onCancel={handleCancel}
        />
    );
}
