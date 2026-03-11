/**
 * BaseService
 *
 * Abstract HTTP service with common CRUD operations.
 * All feature-specific services extend this class to inherit
 * GET, POST, PUT, PATCH, and DELETE without reimplementing them.
 *
 * Uses the centralized axios instance for consistent config.
 */

import { apiClient } from '@/shared/lib/axios';
import type { AxiosRequestConfig } from 'axios';

export abstract class BaseService {
    protected basePath: string;

    constructor(basePath: string) {
        this.basePath = basePath;
    }

    protected async get<T>(
        path = '',
        config?: AxiosRequestConfig
    ): Promise<T> {
        const { data } = await apiClient.get<T>(
            `${this.basePath}${path}`,
            config
        );
        return data;
    }

    protected async post<T>(
        path = '',
        body?: unknown,
        config?: AxiosRequestConfig
    ): Promise<T> {
        const { data } = await apiClient.post<T>(
            `${this.basePath}${path}`,
            body,
            config
        );
        return data;
    }

    protected async put<T>(
        path = '',
        body?: unknown,
        config?: AxiosRequestConfig
    ): Promise<T> {
        const { data } = await apiClient.put<T>(
            `${this.basePath}${path}`,
            body,
            config
        );
        return data;
    }

    protected async patch<T>(
        path = '',
        body?: unknown,
        config?: AxiosRequestConfig
    ): Promise<T> {
        const { data } = await apiClient.patch<T>(
            `${this.basePath}${path}`,
            body,
            config
        );
        return data;
    }

    protected async delete<T>(
        path = '',
        config?: AxiosRequestConfig
    ): Promise<T> {
        const { data } = await apiClient.delete<T>(
            `${this.basePath}${path}`,
            config
        );
        return data;
    }
}
