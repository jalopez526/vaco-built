/**
 * CreatePostContainer
 *
 * Composes the PostForm and the create mutation.
 */

import { useNavigate } from '@tanstack/react-router';
import { useCreatePost, usePostForm } from '../hooks';
import { PostForm } from '../components/PostForm';
import toast from 'react-hot-toast';
import type { PostFormValues } from '../types';

export function CreatePostContainer() {
    const navigate = useNavigate();
    const { mutate: createPost, isPending } = useCreatePost();

    // Custom hook manages all form state via react-hook-form
    const form = usePostForm();

    const handleSubmit = (values: PostFormValues) => {
        createPost(
            {
                ...values,
                timestamp: new Date().toISOString(),
            },
            {
                onSuccess: () => {
                    toast.success('Post published successfully');
                    void navigate({ to: '/' });
                },
                onError: () => {
                    toast.error('Failed to create post. Please try again.');
                }
            }
        );
    };

    const handleCancel = () => {
        void navigate({ to: '/' });
    };

    return (
        <PostForm
            form={form}
            isSubmitting={isPending}
            mode="create"
            onSubmit={handleSubmit}
            onCancel={handleCancel}
        />
    );
}
