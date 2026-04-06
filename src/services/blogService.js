import { apiClient } from './apiClient.js';

export const blogService = {
    async getAnnouncements(limit = 3) {
        try {
            const allPosts = await apiClient.get('/blog?category=Announcement');
            if (!Array.isArray(allPosts)) return [];

            return allPosts
                .filter(p => p.category && p.category.trim().toLowerCase() === 'announcement')
                .slice(0, limit);
        } catch (error) {
            console.error('Error fetching announcements:', error);
            return [];
        }
    }
};
