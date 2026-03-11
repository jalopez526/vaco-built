/**
 * Skeleton Loaders — Shared Presentational Components
 *
 * Used as loading placeholders that match the shape of the final content.
 * Reduces perceived loading time compared to a simple spinner.
 */

export function PostCardSkeleton() {
    return (
        <div className="animate-pulse bg-white rounded-xl border border-slate-100 p-5">
            <div className="h-5 bg-slate-200 rounded-md w-3/4 mb-3" />
            <div className="h-3 bg-slate-100 rounded w-1/3 mb-4" />
            <div className="space-y-2">
                <div className="h-3 bg-slate-100 rounded w-full" />
                <div className="h-3 bg-slate-100 rounded w-5/6" />
            </div>
        </div>
    );
}

export function PostListSkeleton({ count = 4 }: { count?: number }) {
    return (
        <div className="space-y-4">
            {Array.from({ length: count }).map((_, i) => (
                <PostCardSkeleton key={i} />
            ))}
        </div>
    );
}

export function PostDetailSkeleton() {
    return (
        <div className="animate-pulse max-w-3xl mx-auto">
            <div className="h-8 bg-slate-200 rounded-lg w-2/3 mb-4" />
            <div className="h-4 bg-slate-100 rounded w-1/4 mb-8" />
            <div className="space-y-3">
                <div className="h-4 bg-slate-100 rounded w-full" />
                <div className="h-4 bg-slate-100 rounded w-full" />
                <div className="h-4 bg-slate-100 rounded w-5/6" />
                <div className="h-4 bg-slate-100 rounded w-full" />
                <div className="h-4 bg-slate-100 rounded w-3/4" />
            </div>
        </div>
    );
}
