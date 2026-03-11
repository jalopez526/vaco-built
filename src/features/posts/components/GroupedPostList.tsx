/**
 * GroupedPostList — Presentational Component
 *
 * Renders a list of posts grouped by a specific key (like Month/Year).
 * Provides a collapsible accordion UI for each group.
 */

import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { PostCard } from './PostCard';
import type { Post } from '../types';

interface GroupedPostListProps {
    groupedPosts: Array<[string, Post[]]>;
    onNavigateToPost: (id: string) => void;
}

export function GroupedPostList({ groupedPosts, onNavigateToPost }: GroupedPostListProps) {
    if (groupedPosts.length === 0) return null;

    return (
        <div className="flex flex-col gap-6">
            {groupedPosts.map(([groupName, posts]) => (
                <PostGroup
                    key={groupName}
                    title={groupName}
                    posts={posts}
                    onNavigateToPost={onNavigateToPost}
                />
            ))}
        </div>
    );
}

interface PostGroupProps {
    title: string;
    posts: Post[];
    onNavigateToPost: (id: string) => void;
}

function PostGroup({ title, posts, onNavigateToPost }: PostGroupProps) {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden transition-all duration-200 hover:shadow-md hover:border-blue-100">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-blue-50/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/20"
                aria-expanded={isOpen}
            >
                <div className="flex items-center gap-2">
                    <div className="text-slate-400 bg-white p-1 rounded-md shadow-sm border border-slate-100">
                        {isOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                    </div>
                    <h2 className="font-semibold text-slate-800 font-serif text-lg tracking-tight">
                        {title}
                    </h2>
                    <span className="bg-slate-200 text-slate-700 text-xs font-semibold px-2 py-0.5 rounded-full ml-1">
                        {posts.length}
                    </span>
                </div>
            </button>

            {isOpen && (
                <div className="p-4 grid gap-4 border-t border-slate-100/80 bg-slate-50/30">
                    {posts.map((post) => (
                        <PostCard key={post.id} post={post} onNavigate={onNavigateToPost} />
                    ))}
                </div>
            )}
        </div>
    );
}
