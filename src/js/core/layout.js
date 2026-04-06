/* ========================================================================
   Tech Turf Layout Logic - Exportable ES Module
   Phase 8: Modular Migration (Vite Compatible)
   ======================================================================== */

// --- Real-time Order Updates (Socket.io) ---
export function initOrderSocket() {
    if (!window.io) return;

    const apiBase = window.API_BASE_URL || '/api';
    const socketBaseUrl = apiBase.replace(/\/api$/, '');
    const socket = window.io(socketBaseUrl, {
        transports: ['websocket', 'polling']
    });

    socket.on('order_updated', (payload) => {
        window.dispatchEvent(new CustomEvent('orderUpdated', { detail: payload }));
    });
}

export function ensureSocketIo() {
    if (window.io) {
        initOrderSocket();
        return;
    }

    const script = document.createElement('script');
    script.src = 'https://cdn.socket.io/4.7.5/socket.io.min.js';
    script.onload = initOrderSocket;
    document.head.appendChild(script);
}

// --- 1. Global Message Handler (Toast) ---
export function showMessage(type, message) {
    let container = document.getElementById('message-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'message-container';
        container.className = 'fixed top-4 right-4 z-[9999] space-y-3 pointer-events-none w-full max-w-sm';
        document.body.appendChild(container);
    }

    const id = 'msg-' + Date.now();
    let icon = '';
    let color = '';

    switch (type) {
        case 'success': icon = 'check-circle'; color = 'bg-green-600'; break;
        case 'error': icon = 'x-octagon'; color = 'bg-red-600'; break;
        case 'info': icon = 'info'; color = 'bg-blue-600'; break;
        default: icon = 'message-square'; color = 'bg-gray-600';
    }

    const msgHTML = `
           <div id="${id}" class="flex items-center p-4 rounded-xl shadow-lg ${color} text-white transition-all duration-300 transform translate-x-full opacity-0 pointer-events-auto">
               <i data-lucide="${icon}" class="w-5 h-5 mr-3 flex-shrink-0"></i>
               <span>${message}</span>
               <button onclick="document.getElementById('${id}').remove()" class="ml-auto text-white/70 hover:text-white">
                    <i data-lucide="x" class="w-4 h-4"></i>
               </button>
           </div>
       `;

    container.insertAdjacentHTML('beforeend', msgHTML);
    const msgElement = document.getElementById(id);

    if (window.lucide) lucide.createIcons();

    setTimeout(() => {
        if (!msgElement) return;
        msgElement.classList.remove('translate-x-full', 'opacity-0');
        msgElement.classList.add('translate-x-0', 'opacity-100');
    }, 50);

    setTimeout(() => {
        if (msgElement) {
            msgElement.classList.add('translate-x-full', 'opacity-0');
            msgElement.classList.remove('translate-x-0', 'opacity-100');
            setTimeout(() => msgElement.remove(), 300);
        }
    }, 5000);
}

// --- 2. Cart Logic (Shopping) ---
export function getCart() {
    try {
        const cartJson = localStorage.getItem('tt_cart');
        return cartJson ? JSON.parse(cartJson) : [];
    } catch (error) {
        console.error("Error reading cart:", error);
        return [];
    }
}

export function saveCart(cart) {
    localStorage.setItem('tt_cart', JSON.stringify(cart));
    updateCartDisplay();
}

export function updateCartDisplay() {
    const cart = getCart();
    const cartCountElements = document.querySelectorAll('.cart-count');
    const totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    cartCountElements.forEach(el => {
        el.textContent = totalItems > 9 ? '9+' : totalItems.toString();
        el.classList.toggle('hidden', totalItems === 0);
    });
}

export function getWishlistIds() {
    try {
        const wishlistJson = localStorage.getItem('tt_wishlist');
        return wishlistJson ? JSON.parse(wishlistJson) : [];
    } catch (error) {
        console.error('Error reading wishlist:', error);
        return [];
    }
}

export function updateWishlistDisplay() {
    const wishlist = getWishlistIds();
    const wishlistCountElements = document.querySelectorAll('.wishlist-count');
    const totalItems = wishlist.length;
    wishlistCountElements.forEach(el => {
        el.textContent = totalItems > 9 ? '9+' : totalItems.toString();
        el.classList.toggle('hidden', totalItems === 0);
    });
}

export function addToCart(product) {
    const cart = getCart();
    const existingItem = cart.find(item =>
        (product._id && item._id === product._id) || item.name === product.name
    );
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    saveCart(cart);
    showMessage('success', `${product.name} added to cart!`);
}

// --- 3. Auth State Management ---
export function getAuthToken() { return localStorage.getItem('tt_token'); }
export function isLoggedIn() { return !!getAuthToken(); }

export function handleLogout() {
    localStorage.removeItem('tt_token');
    localStorage.removeItem('tt_cart');
    showMessage('info', 'Logged out successfully.');
    updateCartDisplay();
    setTimeout(() => window.location.href = '/index.html', 1000);
}

// --- 4. Header & Footer Generation ---
export function generateHeader() {
    const currentPageFile = window.location.pathname.split('/').pop() || 'index.html';
    const divisions = [
        { name: 'Tech Turf', href: 'index.html' },
        { name: 'Quinta', href: 'pages/quinta.html' },
        { name: 'Trend Hive', href: 'pages/trend_hive.html' },
        { name: 'Click Sphere', href: 'pages/click_sphere.html' },
        { name: 'Shop', href: 'pages/shopping.html' }
    ];
    renderNavHTML(isLoggedIn(), divisions, currentPageFile);
}

export function renderNavHTML(isUserLoggedIn, divisions, currentPageFile) {
    const authLinks = isUserLoggedIn ?
        `<a href="/pages/account.html" class="transition-link text-white/70 hover:text-white px-3 py-2 rounded-lg transition-colors font-medium text-sm">
                <i data-lucide="user" class="w-5 h-5 inline-block mr-1 align-sub"></i> Account
            </a>
            <button id="logout-btn" class="magnetic-btn px-4 py-2 bg-red-600/70 text-white font-semibold rounded-lg hover:bg-red-500 transition-all text-sm">
                Sign Out
            </button>` :
        `<a href="/pages/login.html" class="transition-link text-white/70 hover:text-white px-3 py-2 rounded-lg transition-colors font-medium text-sm">Sign In</a>
            <a href="/pages/register.html" class="magnetic-btn px-4 py-2 bg-orange-600/70 text-white font-semibold rounded-lg hover:bg-orange-500 transition-all text-sm">
                Register
            </a>`;

    const navHTML = `
       <nav class="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-5xl z-50 transition-all duration-500 liquid-glass" id="site-header">
           <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div class="flex justify-between items-center h-16">
                   <a href="/index.html" class="flex-shrink-0 flex items-center transition-link">
                       <i data-lucide="rocket" class="w-7 h-7 text-orange-500 mr-2"></i>
                       <span class="text-xl font-bold tracking-wider text-white hidden sm:block">TECH TURF</span>
                       <span class="text-xl font-bold tracking-wider text-white sm:hidden">TT</span>
                   </a>
   
                   <div class="hidden md:flex md:items-center space-x-1">
                       ${divisions.map(d => `
                           <a href="/${d.href}" class="transition-link text-white/70 hover:text-white px-3 py-2 rounded-lg transition-colors font-medium text-sm
                           ${currentPageFile === d.href.split('/').pop() ? 'bg-orange-600/20 text-white' : ''}">
                               ${d.name}
                           </a>
                       `).join('')}
                   </div>
                   
                   <div class="hidden md:flex items-center space-x-3">
                        <a href="/pages/wishlist.html" class="relative text-white/80 hover:text-white p-2">
                             <i data-lucide="heart" class="w-5 h-5"></i>
                             <span class="wishlist-count absolute top-0 right-0 px-1.5 py-0.5 text-[9px] font-bold text-white bg-red-600 rounded-full hidden">0</span>
                        </a>
                        <a href="/pages/cart.html" class="relative text-white/80 hover:text-white p-2">
                             <i data-lucide="shopping-bag" class="w-5 h-5"></i>
                             <span class="cart-count absolute top-0 right-0 px-1.5 py-0.5 text-[9px] font-bold text-white bg-orange-600 rounded-full hidden">0</span>
                        </a>
                        <div class="flex items-center space-x-3 ml-2" id="desktop-auth-container">
                             ${authLinks}
                        </div>
                   </div>
   
                   <div class="md:hidden flex items-center gap-4">
                       <button id="mobile-menu-btn" class="p-2 text-gray-400 hover:text-white">
                           <i data-lucide="menu" class="w-6 h-6"></i>
                       </button>
                   </div>
               </div>
           </div>
           
           <div class="md:hidden absolute w-full bg-[#05080f]/95 border-b border-white/5 shadow-2xl" id="mobile-menu" style="display: none;">
                <div class="px-2 pt-2 pb-3 space-y-1">
                    ${divisions.map(d => `
                        <a href="/${d.href}" class="block text-white/70 hover:text-white px-3 py-2 rounded-md font-medium">
                            ${d.name}
                        </a>
                    `).join('')}
                    <div class="pt-4 border-t border-white/10 space-y-2" id="mobile-auth-container">
                        ${authLinks}
                    </div>
                </div>
           </div>
       </nav>`;

    const container = document.getElementById('header-container');
    if (container) {
        container.innerHTML = navHTML;
        if (window.lucide) lucide.createIcons();
        updateCartDisplay();
        updateWishlistDisplay();

        // Attach Logout Event
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) logoutBtn.onclick = handleLogout;

        // Mobile setup
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.onclick = () => {
                const isExpanded = mobileMenu.style.display === 'block';
                mobileMenu.style.display = isExpanded ? 'none' : 'block';
                mobileMenuBtn.querySelector('i').setAttribute('data-lucide', isExpanded ? 'menu' : 'x');
                if (window.lucide) lucide.createIcons();
            };
        }
    }
}

export function generateFooter() {
    const footerHTML = `
       <footer class="relative z-10 border-t border-white/5 pt-12 pb-8 bg-[#05080f]/90">
           <div class="max-w-7xl mx-auto px-4 text-center">
               <div class="flex justify-center items-center mb-6">
                    <i data-lucide="rocket" class="w-6 h-6 text-orange-500 mr-2"></i>
                    <span class="text-xl font-bold tracking-wider text-white uppercase">Tech Turf</span>
               </div>
               <p class="text-gray-500 text-sm mb-8">Innovate • Inspire • Ignite. ${new Date().getFullYear()} Tech Turf.</p>
               <div class="flex justify-center gap-6 text-xs font-bold uppercase tracking-widest text-white/30">
                    <a href="/pages/terms_of_service.html" class="hover:text-white transition-colors">Terms</a>
                    <a href="/pages/privacy_policy.html" class="hover:text-white transition-colors">Privacy</a>
                    <a href="/pages/contact.html" class="hover:text-white transition-colors">Contact</a>
               </div>
           </div>
       </footer>`;
    const container = document.getElementById('footer-container');
    if (container) {
        container.innerHTML = footerHTML;
        if (window.lucide) lucide.createIcons();
    }
}

export function initNexusWidget() {
    if (document.getElementById('nexus-widget')) return;

    const widget = document.createElement('div');
    widget.id = 'nexus-widget';
    widget.innerHTML = `
        <div id="nexus-panel" class="fixed bottom-24 right-6 w-[360px] h-[520px] bg-[#0b1537]/95 border border-white/10 rounded-3xl shadow-3xl overflow-hidden hidden z-50">
            <div class="flex items-center justify-between px-4 py-3 border-b border-white/10 text-white">
                <span class="text-xs font-black uppercase tracking-widest">Nexus AI</span>
                <button id="nexus-close"><i data-lucide="x" class="w-4 h-4"></i></button>
            </div>
            <iframe src="/pages/nexus_ai.html" class="w-full h-full border-0"></iframe>
        </div>
        <button id="nexus-toggle" class="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-orange-600 text-white shadow-2xl flex items-center justify-center hover:bg-orange-500 transition-all z-50">
            <i data-lucide="message-circle" class="w-6 h-6"></i>
        </button>`;

    document.body.appendChild(widget);
    if (window.lucide) lucide.createIcons();

    const panel = document.getElementById('nexus-panel');
    const toggle = document.getElementById('nexus-toggle');
    const close = document.getElementById('nexus-close');

    toggle.onclick = () => panel.classList.toggle('hidden');
    close.onclick = () => panel.classList.add('hidden');
}

// --- 5. ADVANCED UI EFFECTS ---
export function handleScrollReveal() {
    const reveals = document.querySelectorAll('.reveal-hidden');
    const windowHeight = window.innerHeight;
    reveals.forEach((reveal) => {
        const rect = reveal.getBoundingClientRect();
        if (rect.top < windowHeight - 50) reveal.classList.add('reveal-active');
    });
}

export function handle3DTilt() {
    const tiltElements = document.querySelectorAll('.tilt-3d');
    document.addEventListener('mousemove', (e) => {
        tiltElements.forEach(el => {
            const rect = el.getBoundingClientRect();
            const x = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
            const y = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
            el.style.transform = `perspective(1000px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
        });
    });
}

export function handleMagneticButtons() {
    document.querySelectorAll('.magnetic-btn').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = ((e.clientX - rect.left) - rect.width / 2) * 0.2;
            const y = ((e.clientY - rect.top) - rect.height / 2) * 0.2;
            btn.style.transform = `translate(${x}px, ${y}px)`;
        });
        btn.addEventListener('mouseleave', () => btn.style.transform = '');
    });
}

export function handleSpotlight() {
    document.querySelectorAll('.spotlight-group').forEach(group => {
        group.addEventListener('mousemove', (e) => {
            const rect = group.getBoundingClientRect();
            group.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
            group.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
        });
    });
}

export function initLayout() {
    generateHeader();
    generateFooter();
    handleScrollReveal();
    window.addEventListener('scroll', handleScrollReveal);
    handle3DTilt();
    handleSpotlight();
    handleMagneticButtons();
    initNexusWidget();
    initOrderSocket();
    if (window.lucide) lucide.createIcons();
}