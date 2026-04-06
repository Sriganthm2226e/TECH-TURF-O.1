/**
 * Generic API client with retry and fallback logic.
 */

import { retryWithBackoff } from '../utils/retry.js';

export class ApiClient {
    constructor() {
        this.baseURL = import.meta.env.VITE_API_BASE_URL || '/api';
        this.activeRequests = new Map();
        this.queue = [];
        this.isProcessingQueue = false;
    }

    async get(endpoint, options = {}) {
        return this.request(endpoint, { ...options, method: 'GET' });
    }

    async post(endpoint, data, options = {}) {
        return this.request(endpoint, {
            ...options,
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    async put(endpoint, data, options = {}) {
        return this.request(endpoint, {
            ...options,
            method: 'PUT',
            body: JSON.stringify(data),
        });
    }

    async request(endpoint, options = {}) {
        const url = `${this.baseURL}${endpoint}`;
        
        // Debounce: prevent identical rapid requests
        const cacheKey = `${options.method || 'GET'}:${url}:${JSON.stringify(options.body)}`;
        if (this.activeRequests.has(cacheKey)) {
            return this.activeRequests.get(cacheKey);
        }

        const requestPromise = retryWithBackoff(async () => {
            const fetchOptions = {
                ...options,
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers,
                },
            };

            const response = await fetch(url, fetchOptions);

            if (!response.ok) {
                // Special handling for 503 (Service Unavailable)
                if (response.status === 503) {
                    const retryAfter = response.headers.get('Retry-After');
                    const error = new Error('Server is busy. Retrying...');
                    error.status = 503;
                    error.retryAfter = retryAfter ? parseInt(retryAfter, 10) : null;
                    throw error;
                }
                
                const errorData = await response.json().catch(() => ({}));
                const error = new Error(errorData.message || `API Error: ${response.status}`);
                error.status = response.status;
                throw error;
            }
            
            return await response.json();
        });

        // Store active request to avoid duplicates
        this.activeRequests.set(cacheKey, requestPromise);
        
        try {
            const result = await requestPromise;
            return result;
        } finally {
            this.activeRequests.delete(cacheKey);
        }
    }
}

export const apiClient = new ApiClient();
