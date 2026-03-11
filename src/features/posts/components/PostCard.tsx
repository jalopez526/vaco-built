/**
 * PostCard — Presentational Component
 *
 * Displays a single post summary in a list.
 * Receives all data and callbacks as props.
 * No data fetching, no business logic.
 */

import { Calendar } from 'lucide-react';
import { createExcerpt, formatPostDate } from '../utils/formatters';
import type { Post } from '../types';

interface PostCardProps {
    post: Post;
    onNavigate: (id: string) => void;
}

export function PostCard({ post, onNavigate }: PostCardProps) {
    return (
        <article
            className="group bg-white rounded-xl border border-slate-100 p-5 transition-all duration-200 hover:border-slate-200 hover:shadow-md cursor-pointer"
            onClick={() => onNavigate(post.id)}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onNavigate(post.id);
                }
            }}
            role="link"
            tabIndex={0}
            aria-label={`Read post: ${post.title}`}
        >
            <h2 className="text-lg font-semibold text-slate-800 group-hover:text-blue-600 transition-colors duration-200 line-clamp-2 mb-2">
                {post.title}
            </h2>
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-3">
                <Calendar className="h-3.5 w-3.5" />
                <time dateTime={post.timestamp}>{formatPostDate(post.timestamp)}</time>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed line-clamp-3">
                {createExcerpt(post.text, 200)}
            </p>
        </article>
    );
}
