/**
 * PostDetails — Presentational Component
 *
 * Displays the full content of a single blog post.
 * Receives all data and action callbacks as props.
 * Delegates HTML rendering to the HtmlContent component.
 */

import { ArrowLeft, Calendar, Edit3, Trash2 } from 'lucide-react';
import { Button } from '@/shared/components';
import { HtmlContent } from './HtmlContent';
import { formatPostDate, formatRelativeTime } from '../utils/formatters';
import type { Post } from '../types';

interface PostDetailsProps {
    post: Post;
    onEdit: () => void;
    onDelete: () => void;
    onBack: () => void;
    isDeleting?: boolean;
}

export function PostDetails({
    post,
    onEdit,
    onDelete,
    onBack,
    isDeleting = false,
}: PostDetailsProps) {
    return (
        <article className="max-w-3xl mx-auto">
            <div className="flex items-center justify-between mb-8">
                <button
                    onClick={onBack}
                    className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-800 transition-colors duration-200 cursor-pointer"
                    aria-label="Go back to all posts"
                >
                    <ArrowLeft className="h-4 w-4" />
                    All Posts
                </button>
                <div className="flex items-center gap-2">
                    <Button
                        variant="ghost"
                        size="sm"
                        icon={<Edit3 className="h-4 w-4" />}
                        onClick={onEdit}
                    >
                        Edit
                    </Button>
                    <Button
                        variant="danger"
                        size="sm"
                        icon={<Trash2 className="h-4 w-4" />}
                        onClick={onDelete}
                        isLoading={isDeleting}
                    >
                        Delete
                    </Button>
                </div>
            </div>

            <header className="mb-8">
                <h1 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight mb-4 font-serif">
                    {post.title}
                </h1>
                <div className="flex items-center gap-4 text-sm text-slate-400">
                    <div className="flex items-center gap-1.5">
                        <Calendar className="h-4 w-4" />
                        <time dateTime={post.timestamp}>
                            {formatPostDate(post.timestamp)}
                        </time>
                    </div>
                    <span className="text-slate-300">·</span>
                    <span>{formatRelativeTime(post.timestamp)}</span>
                </div>
            </header>

            <hr className="border-slate-100 mb-8" />

            <HtmlContent html={post.text} className="mb-12" />
        </article>
    );
}
