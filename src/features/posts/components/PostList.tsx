/**
 * PostList — Presentational Component
 *
 * Renders a list of PostCard components.
 * No data fetching — receives the array of posts as a prop.
 */

import { PostCard } from './PostCard';
import type { Post } from '../types';

interface PostListProps {
    posts: Post[];
    onNavigateToPost: (id: string) => void;
}

export function PostList({ posts, onNavigateToPost }: PostListProps) {
    return (
        <div className="grid gap-4">
            {posts.map((post) => (
                <PostCard
                    key={post.id}
                    post={post}
                    onNavigate={onNavigateToPost}
                />
            ))}
        </div>
    );
}
