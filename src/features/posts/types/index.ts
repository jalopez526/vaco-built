/**
 * Post Types
 *
 * Strong TypeScript types for all API interactions.
 * Separated from implementation to allow reuse across layers.
 */

/** A single blog post as returned by the API */
export interface Post {
    id: string;
    title: string;
    text: string;
    timestamp: string;
}

/** API response shape when fetching a list of posts */
export interface ApiListResponse {
    response: Post[];
}

/** API response shape when fetching a single post */
export interface ApiSingleResponse {
    response: Post;
}

/** Payload for creating a new post */
export interface CreatePostPayload {
    title: string;
    text: string;
    timestamp?: string;
}

/** Payload for updating an existing post */
export interface UpdatePostPayload {
    title: string;
    text: string;
    timestamp?: string;
}

/** Form values used by the PostForm component */
export interface PostFormValues {
    title: string;
    text: string;
}

/** Validation errors for form fields */
export interface PostFormErrors {
    title?: string;
    text?: string;
}
