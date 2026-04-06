import { apiClient } from './apiClient.js';

/**
 * Product Service - Unified data access for Marketplace.
 */
export const productService = {
    /**
     * Fetch featured units. 
     * Anti-Gravity Fallback: Returns premium placeholder data if API fails.
     */
    async getFeaturedProducts(limit = 3) {
        try {
            const products = await apiClient.get('/products');
            if (Array.isArray(products) && products.length > 0) {
                return products.slice(0, limit);
            }
            throw new Error('API Empty');
        } catch (error) {
            console.warn('📡 Product Service: Reverting to Anti-Gravity featured fallback units.');
            return [
                {
                    id: 'f1',
                    name: 'K-9 Maverick Drone',
                    price: 49999,
                    description: 'Autonomous high-altitude surveillance node with neural tracking.',
                    imageUrl: '/assets/featured/drone.png',
                    brand: 'Quinta',
                    ratingAvg: 4.9,
                    ratingCount: 128,
                    deliveryEtaDays: 1,
                    stock: 5
                },
                {
                    id: 'f2',
                    name: 'Q-Core Neural Engine',
                    price: 154000,
                    description: 'Industrial-grade quantum processor for localized AI training.',
                    imageUrl: '/assets/featured/processor.png',
                    brand: 'Tech Turf',
                    ratingAvg: 5.0,
                    ratingCount: 42,
                    deliveryEtaDays: 3,
                    stock: 2
                },
                {
                    id: 'f3',
                    name: 'Holo-Viz Interface v4',
                    price: 24500,
                    description: 'Next-gen holographic UI module with gesture-responsive haptics.',
                    imageUrl: '/assets/featured/hologram.png',
                    brand: 'Click Sphere',
                    ratingAvg: 4.8,
                    ratingCount: 310,
                    deliveryEtaDays: 2,
                    stock: 12
                }
            ].slice(0, limit);
        }
    },

    /**
     * Fetch all inventory.
     */
    async getProducts() {
        try {
            const products = await apiClient.get('/products');
            return Array.isArray(products) ? products : [];
        } catch (error) {
            console.error('Error fetching all products:', error);
            return [];
        }
    }
};
