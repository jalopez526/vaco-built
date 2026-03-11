/**
 * Application Providers
 *
 * Centralizes all context providers (React Query, Router) in one place
 * to keep the root `main.tsx` clean.
 */

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from '@tanstack/react-router';
import { router } from '../router';

// Create a client
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            refetchOnWindowFocus: false, // Don't refetch on window switch for blogs
            retry: 1, // Only retry once by default
        },
    },
});

export function AppProvider() {
    return (
        <QueryClientProvider client={queryClient}>
            <RouterProvider router={router} />
        </QueryClientProvider>
    );
}
