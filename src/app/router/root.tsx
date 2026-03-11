/* eslint-disable react-refresh/only-export-components */
/**
 * Root Route Definition
 *
 * Provides the base layout and outlet for all child routes.
 * Includes a clean, modern header and main content area.
 */

import { createRootRoute, Outlet, Link } from '@tanstack/react-router';
import { Toaster } from 'react-hot-toast';

export const rootRoute = createRootRoute({
    component: RootLayout,
});

function RootLayout() {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900">
            <Toaster position="top-right" />

            {/* Global Header */}
            <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/80 backdrop-blur-[12px]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 items-center justify-between">
                        <Link to="/" className="flex items-center gap-2 outline-none">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white font-bold font-serif shadow-sm">
                                V
                            </div>
                            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent font-serif">
                                Vaco
                            </span>
                        </Link>
                    </div>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                <Outlet />
            </main>
        </div>
    );
}
