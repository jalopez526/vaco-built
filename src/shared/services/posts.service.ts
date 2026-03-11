/**
 * PostsService
 *
 * Extends BaseService with all post-specific API calls.
 * Consumed exclusively by React Query hooks, never by UI components.
 *
 * Exported as a singleton to avoid re-instantiation.
 */

import { BaseService } from './base.service';
import type {
    ApiListResponse,
    ApiSingleResponse,
    CreatePostPayload,
    Post,
    UpdatePostPayload,
} from '@/features/posts/types';

class PostsService extends BaseService {
    constructor() {
        super('/posts/jlopez');
    }

    /** Fetch all posts */
    async getAll(): Promise<Post[]> {
        const data = await this.get<ApiListResponse>();
        return data.response;
    }

    /** Fetch a single post by ID */
    async getById(id: string): Promise<Post> {
        const data = await this.get<ApiSingleResponse>(`/${id}`);
        return data.response;
    }

    /** Create a new post */
    async create(payload: CreatePostPayload): Promise<Post> {
        const data = await this.post<ApiSingleResponse>('/', payload);
        return data.response;
    }

    /** Update an existing post */
    async update(id: string, payload: UpdatePostPayload): Promise<Post> {
        const data = await this.put<ApiSingleResponse>(`/${id}`, payload);
        return data.response;
    }

    /** Delete a single post */
    async remove(id: string): Promise<void> {
        await this.delete(`/${id}`);
    }

    /** Delete all posts */
    async removeAll(): Promise<void> {
        await this.delete();
    }

    /** Generate sample blog posts */
    async generateSampleData(): Promise<Post[]> {
        const data = await this.get<ApiListResponse>('/generateSampleData');
        return data.response;
    }
}

export const postsService = new PostsService();
