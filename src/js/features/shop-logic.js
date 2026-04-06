import { apiClient } from '../../services/apiClient.js';

/**
 * Cart Service - Centralized state management for shopping.
 * Modernized for ES Modules and Anti-Gravity resilience.
 */
class CartService {
    constructor() {
        // Migration of legacy keys
        if (!localStorage.getItem('tt_cart') && localStorage.getItem('techTurfCart')) {
            localStorage.setItem('tt_cart', localStorage.getItem('techTurfCart'));
            localStorage.removeItem('techTurfCart');
        }

        this.cart = JSON.parse(localStorage.getItem('tt_cart')) || [];
        this.listeners = [];
    }

    // --- State Access ---
    getCart() {
        return this.cart;
    }

    getCartTotal() {
        return this.cart.reduce((acc, item) => acc + (item.price || 0) * (item.qty || item.quantity || 1), 0);
    }

    getCount() {
        return this.cart.reduce((acc, item) => acc + (item.qty || item.quantity || 0), 0);
    }

    // --- Actions ---
    addToCart(product) {
        const productId = product._id || product.id;
        const existingItem = this.cart.find(item => (item._id || item.id) === productId);

        if (existingItem) {
            existingItem.qty = (existingItem.qty || existingItem.quantity || 0) + 1;
            existingItem.quantity = existingItem.qty;
        } else {
            this.cart.push({
                ...product,
                _id: productId,
                id: productId,
                qty: 1,
                quantity: 1,
                image: product.image || product.imageUrl || (product.images && product.images[0])
            });
        }
        
        this.saveCart();
        if (window.showMessage) window.showMessage('success', `${product.name} added to cart!`);
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => (item._id || item.id) !== productId);
        this.saveCart();
    }

    updateQuantity(productId, quantity) {
        const item = this.cart.find(item => (item._id || item.id) === productId);
        if (item) {
            const qty = parseInt(quantity, 10);
            item.qty = qty;
            item.quantity = qty;
            if (qty <= 0) {
                this.removeFromCart(productId);
            } else {
                this.saveCart();
            }
        }
    }

    clearCart() {
        this.cart = [];
        this.saveCart();
    }

    saveCart() {
        localStorage.setItem('tt_cart', JSON.stringify(this.cart));
        this.notify();
        this.syncWithServer();
    }

    // --- Persistence & Sync ---
    async syncWithServer() {
        if (!this.isLoggedIn()) return;
        try {
            await apiClient.put('/users/cart', { cart: this.cart });
        } catch (error) {
            console.error('Cart sync failure:', error);
        }
    }

    async pullFromServer() {
        if (!this.isLoggedIn()) return;
        try {
            const data = await apiClient.get('/users/cart');
            if (data && Array.isArray(data.cart) && data.cart.length > 0) {
                this.cart = data.cart;
                localStorage.setItem('tt_cart', JSON.stringify(this.cart));
                this.notify();
            }
        } catch (error) {
            console.error('Failed to pull cart from server:', error);
        }
    }

    // --- Observers ---
    subscribe(callback) {
        this.listeners.push(callback);
    }

    notify() {
        this.listeners.forEach(callback => callback(this.cart));
        window.dispatchEvent(new Event('cartUpdated'));
    }

    // --- Auth Helpers ---
    isLoggedIn() {
        return !!localStorage.getItem('tt_token');
    }

    // --- Helpers ---
    formatPrice(price) {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR'
        }).format(price);
    }
}

// Export singleton instance
export const cartService = new CartService();
