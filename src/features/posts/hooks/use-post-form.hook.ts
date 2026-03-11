/**
 * usePostForm — Form State Hook (React Hook Form + Zod)
 *
 * Encapsulates all form state and validation logic
 * for creating and editing posts using react-hook-form
 * and Zod for strict schema validation.
 */

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useEffect } from 'react';
import type { PostFormValues } from '../types';

export const postFormSchema = z.object({
    title: z
        .string()
        .min(1, 'Title is required')
        .min(3, 'Title must be at least 3 characters'),
    text: z
        .string()
        .min(1, 'Content is required')
        .min(10, 'Content must be at least 10 characters'),
});

interface UsePostFormOptions {
    initialValues?: PostFormValues;
}

const DEFAULT_VALUES: PostFormValues = { title: '', text: '' };

export function usePostForm(options?: UsePostFormOptions) {
    const form = useForm<PostFormValues>({
        resolver: zodResolver(postFormSchema),
        defaultValues: options?.initialValues ?? DEFAULT_VALUES,
    });
    const initialTitle = options?.initialValues?.title;
    const initialText = options?.initialValues?.text;

    // Sync with initial values when they load asynchronously from the API
    useEffect(() => {
        if (initialTitle || initialText) {
            form.reset({
                title: initialTitle ?? '',
                text: initialText ?? '',
            });
        }
    }, [initialTitle, initialText, form]);

    return form;
}
