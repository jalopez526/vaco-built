/**
 * PostForm — Presentational Component
 *
 * A reusable form used for both creating and editing posts.
 * Receives the heavily-typed react-hook-form object as a prop
 * while remaining purely presentational.
 */

import { ArrowLeft, Save } from 'lucide-react';
import { Button, RichTextEditor } from '@/shared/components';
import { Controller } from 'react-hook-form';
import type { UseFormReturn } from 'react-hook-form';
import type { PostFormValues } from '../types';

interface PostFormProps {
    form: UseFormReturn<PostFormValues>;
    isSubmitting: boolean;
    mode: 'create' | 'edit';
    onSubmit: (values: PostFormValues) => void;
    onCancel: () => void;
}

export function PostForm({
    form,
    isSubmitting,
    mode,
    onSubmit,
    onCancel,
}: PostFormProps) {
    const {
        register,
        handleSubmit,
        control,
        formState: { errors, isValid },
    } = form;

    return (
        <div className="max-w-3xl mx-auto">
            {/* Header */}
            <div className="flex items-center gap-4 mb-8">
                <button
                    type="button"
                    onClick={onCancel}
                    className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 transition-colors duration-200 cursor-pointer"
                    aria-label="Go back"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back
                </button>
                <h1 className="text-2xl font-bold text-slate-900 font-serif">
                    {mode === 'create' ? 'New Post' : 'Edit Post'}
                </h1>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                {/* Title Field */}
                <div className="mb-6">
                    <label
                        htmlFor="post-title"
                        className="block text-sm font-medium text-slate-700 mb-2"
                    >
                        Title <span className="text-red-500">*</span>
                    </label>
                    <input
                        id="post-title"
                        type="text"
                        placeholder="Enter your post title"
                        className={`w-full px-4 py-3 rounded-xl border text-slate-800 bg-white placeholder-slate-400
              transition-colors duration-200 outline-none
              focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500
              ${errors.title
                                ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500'
                                : 'border-slate-200 hover:border-slate-300'
                            }`}
                        autoComplete="off"
                        {...register('title')}
                    />
                    {errors.title && (
                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                            {errors.title.message}
                        </p>
                    )}
                </div>

                {/* Content Field (Rich Text) */}
                <div className="mb-8">
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                        Content <span className="text-red-500">*</span>
                    </label>

                    <Controller
                        control={control}
                        name="text"
                        render={({ field }) => (
                            <RichTextEditor
                                value={field.value}
                                onChange={field.onChange}
                                onBlur={field.onBlur}
                                error={!!errors.text}
                            />
                        )}
                    />

                    {errors.text && (
                        <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                            {errors.text.message}
                        </p>
                    )}
                    <p className="mt-2 text-xs text-slate-400">
                        Select text to apply formatting using the toolbar.
                    </p>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
                    <Button
                        type="button"
                        variant="secondary"
                        onClick={onCancel}
                        disabled={isSubmitting}
                    >
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        variant="primary"
                        icon={<Save className="h-4 w-4" />}
                        isLoading={isSubmitting}
                        disabled={!isValid}
                    >
                        {mode === 'create' ? 'Publish Post' : 'Save Changes'}
                    </Button>
                </div>
            </form>
        </div>
    );
}
