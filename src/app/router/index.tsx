/**
 * Application Router
 *
 * Combines all feature route trees into the master router instance.
 * Type registration allows for strongly-typed <Link> and navigate().
 */

import { createRouter } from '@tanstack/react-router';
import { rootRoute } from './root';
import { postsRouteTree } from '@/features/posts/routes';

const routeTree = rootRoute.addChildren([postsRouteTree]);

export const router = createRouter({
    routeTree,
    defaultPreload: 'intent', // Preload routes on hover
});

// Register router for full type safety across the app
declare module '@tanstack/react-router' {
    interface Register {
        router: typeof router;
    }
}
