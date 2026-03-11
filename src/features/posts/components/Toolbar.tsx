/**
 * Toolbar — Presentational Component
 *
 * The action bar at the top of the posts list page.
 * Receives all action callbacks and loading states as props.
 */

import { Plus, Database, Trash2, List, CalendarDays } from 'lucide-react';
import { Button } from '@/shared/components';

interface ToolbarProps {
    postCount: number;
    viewMode: 'list' | 'grouped';
    onViewModeChange: (mode: 'list' | 'grouped') => void;
    onCreatePost: () => void;
    onGenerateSampleData: () => void;
    onDeleteAllPosts: () => void;
    isGenerating?: boolean;
    isDeletingAll?: boolean;
    isAdmin?: boolean;
}

export function Toolbar({
    postCount,
    viewMode,
    onViewModeChange,
    onCreatePost,
    onGenerateSampleData,
    onDeleteAllPosts,
    isGenerating = false,
    isDeletingAll = false,
    isAdmin = false,
}: ToolbarProps) {
    return (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div className="flex-1">
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 font-serif">
                    Posts
                </h1>
                <p className="text-sm text-slate-500 mt-1">
                    {postCount === 0
                        ? 'No posts yet'
                        : `${postCount} post${postCount !== 1 ? 's' : ''}`}
                </p>
            </div>

            {postCount > 0 && (
                <div className="flex items-center bg-slate-100/80 p-1.5 rounded-lg border border-slate-200">
                    <button
                        onClick={() => onViewModeChange('list')}
                        className={`p-1.5 rounded-md transition-all duration-200 flex items-center justify-center ${viewMode === 'list'
                            ? 'bg-white shadow-sm text-blue-600'
                            : 'text-slate-500 hover:text-slate-800'
                            }`}
                        title="List View"
                        aria-pressed={viewMode === 'list'}
                    >
                        <List className="h-4 w-4" />
                    </button>
                    <button
                        onClick={() => onViewModeChange('grouped')}
                        className={`p-1.5 rounded-md transition-all duration-200 flex items-center justify-center ${viewMode === 'grouped'
                            ? 'bg-white shadow-sm text-blue-600'
                            : 'text-slate-500 hover:text-slate-800'
                            }`}
                        title="Group by Date"
                        aria-pressed={viewMode === 'grouped'}
                    >
                        <CalendarDays className="h-4 w-4" />
                    </button>
                </div>
            )}

            <div className="flex items-center gap-2 flex-wrap">
                {isAdmin && (
                    <>
                        <Button
                            variant="ghost"
                            size="sm"
                            icon={<Database className="h-4 w-4" />}
                            onClick={onGenerateSampleData}
                            isLoading={isGenerating}
                        >
                            Load Samples
                        </Button>

                        {postCount > 0 && (
                            <Button
                                variant="ghost"
                                size="sm"
                                icon={<Trash2 className="h-4 w-4" />}
                                onClick={onDeleteAllPosts}
                                isLoading={isDeletingAll}
                                className="text-red-500 hover:text-red-700 hover:bg-red-50"
                            >
                                Delete All
                            </Button>
                        )}
                    </>
                )}

                <Button
                    variant="primary"
                    size="sm"
                    icon={<Plus className="h-4 w-4" />}
                    onClick={onCreatePost}
                >
                    New Post
                </Button>
            </div>
        </div>
    );
}
