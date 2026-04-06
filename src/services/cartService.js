/**
 * Cart management service.
 */

export const cartService = {
    getCart() {
        try {
            const cartJson = localStorage.getItem('tt_cart');
            return cartJson ? JSON.parse(cartJson) : [];
        } catch (error) {
            console.error("Error reading cart:", error);
            return [];
        }
    },

    saveCart(cart) {
        localStorage.setItem('tt_cart', JSON.stringify(cart));
        this.updateCartDisplay();
    },

    updateCartDisplay() {
        const cart = this.getCart();
        const cartCountElements = document.querySelectorAll('.cart-count');
        const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
        
        cartCountElements.forEach(el => {
            el.textContent = totalItems > 9 ? '9+' : totalItems.toString();
            el.classList.toggle('hidden', totalItems === 0);
        });
    },

    addToCart(product) {
        const cart = this.getCart();
        const existingItem = cart.find(item => 
            (product.id && item.id === product.id) || item.name === product.name
        );
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }
        
        this.saveCart(cart);
        if (window.showMessage) window.showMessage('success', `${product.name} added to cart!`);
    }
};

// Global exports for backward compatibility if needed during migration
window.getCart = cartService.getCart;
window.addToCart = cartService.addToCart;
window.updateCartDisplay = cartService.updateCartDisplay;
