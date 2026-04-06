import { cartService } from '../features/shop-logic.js';
import { productService } from '../../services/productService.js';
import '../../css/pages/shop-styles.css';

/**
 * Shopping page-specific logic.
 * Modernized with Anti-Gravity resilience and ES Modules.
 */
export async function initShoppingPage() {
    console.log('Initializing Tech Turf Marketplace...');

    const productsGrid = document.getElementById('products-grid');
    const featuredGrid = document.getElementById('featured-grid');
    const productCount = document.getElementById('product-count');
    const searchInput = document.getElementById('search-input');
    const sortSelect = document.getElementById('sort-select');
    const priceMinInput = document.getElementById('price-min');
    const priceMaxInput = document.getElementById('price-max');
    const brandSelect = document.getElementById('brand-select');
    const ratingMinSelect = document.getElementById('rating-min');
    const deliveryMaxSelect = document.getElementById('delivery-max');
    const inStockOnlyInput = document.getElementById('in-stock-only');
    const wishlistOnlyInput = document.getElementById('wishlist-only');
    const clearFiltersBtn = document.getElementById('clear-filters');
    const pagination = document.getElementById('pagination');
    const compareBar = document.getElementById('compare-bar');
    const compareCountElement = document.getElementById('compare-count');
    const compareGo = document.getElementById('compare-go');
    const recentSection = document.getElementById('recent-section');
    const recentGrid = document.getElementById('recent-grid');

    if (productCount) productCount.textContent = 'Loading Inventory...';

    // Fetch featured and all products
    const [featuredProducts, allProducts] = await Promise.all([
        productService.getFeaturedProducts(3),
        productService.getProducts()
    ]);

    if (productCount) {
        productCount.textContent = `${allProducts.length || featuredProducts.length} Units Available`;
    }

    const state = {
        products: allProducts,
        filtered: allProducts,
        currentPage: 1,
        itemsPerPage: 12,
        search: '',
        sort: 'featured',
        priceMin: null,
        priceMax: null,
        category: 'all',
        brand: 'all',
        ratingMin: 0,
        deliveryMax: 0,
        inStockOnly: false,
        wishlistOnly: false,
        wishlist: new Set(JSON.parse(localStorage.getItem('tt_wishlist') || '[]')),
        compare: new Set(JSON.parse(localStorage.getItem('tt_compare') || '[]')),
    };

    const productMap = new Map();
    allProducts.forEach((product) => {
        const productId = product._id || product.id;
        if (productId) productMap.set(String(productId), product);
    });

    const getStock = (product) => Number(product.stock || product.countInStock || 0);

    const renderStars = (rating) => {
        const rounded = Math.round(Number(rating || 0));
        const stars = [];
        for (let i = 1; i <= 5; i += 1) {
            stars.push(`<span class="${i <= rounded ? 'text-yellow-400' : 'text-white/20'}">★</span>`);
        }
        return stars.join('');
    };

    const renderProduct = (product) => {
        const stockCount = getStock(product);
        const productId = product._id || product.id;
        const isWishlisted = productId ? state.wishlist.has(String(productId)) : false;
        const isCompared = productId ? state.compare.has(String(productId)) : false;
        const wishlistClass = isWishlisted ? 'text-red-400 border-red-400/40' : 'text-white/50 border-white/10';
        const compareClass = isCompared ? 'text-blue-400 border-blue-400/40' : 'text-white/50 border-white/10';

        return `
        <div class="product-card group relative bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-[#d2670e]/50 transition-all duration-300" data-category="${product.branch || product.category || 'Tech Turf'}" data-product-id="${productId || ''}">
            <div class="absolute top-3 right-3 flex gap-2">
                <button class="compare-btn w-10 h-10 rounded-full border ${compareClass} bg-black/40 backdrop-blur flex items-center justify-center transition-all" data-product-id="${productId || ''}" aria-label="Toggle compare">
                    <i data-lucide="columns" class="w-4 h-4"></i>
                </button>
                <button class="wishlist-btn w-10 h-10 rounded-full border ${wishlistClass} bg-black/40 backdrop-blur flex items-center justify-center transition-all" data-product-id="${productId || ''}" aria-label="Toggle wishlist">
                    <i data-lucide="heart" class="w-4 h-4"></i>
                </button>
            </div>
            <div class="aspect-square bg-black/20 relative overflow-hidden">
                <img src="${product.imageUrl || (product.images && product.images[0]) || 'https://via.placeholder.com/300'}" alt="${product.name}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500">
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6">
                    <button
                        ${stockCount > 0 ? '' : 'disabled'}
                        class="add-to-cart-btn ${stockCount > 0 ? 'bg-[#d2670e] hover:bg-[#b0550b] cursor-pointer' : 'bg-white/10 text-white/40 cursor-not-allowed'} text-white px-6 py-3 rounded-full font-bold uppercase text-xs tracking-widest transition-colors w-full"
                        data-product-id="${productId || ''}">
                        ${stockCount > 0 ? 'Add To Cart' : 'Out Of Stock'}
                    </button>
                </div>
            </div>
            <div class="p-6">
                <div class="flex justify-between items-start mb-2">
                    <h3 class="text-white font-bold text-lg leading-tight group-hover:text-[#d2670e] transition-colors">${product.name}</h3>
                    <span class="text-[#d2670e] font-mono font-bold">₹${product.price}</span>
                </div>
                <p class="text-gray-400 text-sm line-clamp-2 mb-4">${product.description}</p>
                <div class="flex items-center gap-2 text-xs text-gray-500 font-mono mb-2">
                    <span class="w-2 h-2 rounded-full ${stockCount > 0 ? 'bg-green-500' : 'bg-red-500'}"></span>
                    ${stockCount > 0 ? `In Stock (${stockCount})` : 'Out of Stock'}
                </div>
                <div class="flex items-center justify-between text-xs text-white/50 uppercase tracking-widest mb-3">
                    <span>ETA ${Number(product.deliveryEtaDays || 3)}d</span>
                    <span>${product.brand || 'Tech Turf'}</span>
                </div>
                <div class="flex items-center justify-between text-xs mb-4">
                    <span class="text-yellow-400">${renderStars(product.ratingAvg || 0)}</span>
                    <span class="text-white/40">${Number(product.ratingCount || 0)} reviews</span>
                </div>
                <div class="flex items-center gap-3">
                    <input type="number" min="1" value="1" ${stockCount > 0 ? '' : 'disabled'}
                        class="qty-input w-20 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-white text-xs focus:bg-white/10 outline-none"
                        data-product-id="${productId || ''}">
                    <button class="quick-add-btn flex-1 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest ${stockCount > 0 ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-white/5 text-white/30 cursor-not-allowed'}"
                        ${stockCount > 0 ? '' : 'disabled'} data-product-id="${productId || ''}">
                        Quick Add
                    </button>
                </div>
            </div>
        </div>
        `;
    };

    const renderPagination = () => {
        if (!pagination) return;
        const totalPages = Math.max(1, Math.ceil(state.filtered.length / state.itemsPerPage));
        if (state.currentPage > totalPages) state.currentPage = totalPages;

        const pageLabel = `Page ${state.currentPage} of ${totalPages}`;
        const canPrev = state.currentPage > 1;
        const canNext = state.currentPage < totalPages;

        pagination.innerHTML = `
            <button id="page-prev" class="px-4 py-2 rounded-xl border border-white/10 ${canPrev ? 'text-white hover:bg-white/10' : 'text-white/30 cursor-not-allowed'}" ${canPrev ? '' : 'disabled'}>
                Previous
            </button>
            <span>${pageLabel}</span>
            <button id="page-next" class="px-4 py-2 rounded-xl border border-white/10 ${canNext ? 'text-white hover:bg-white/10' : 'text-white/30 cursor-not-allowed'}" ${canNext ? '' : 'disabled'}>
                Next
            </button>
        `;

        const prevBtn = document.getElementById('page-prev');
        const nextBtn = document.getElementById('page-next');
        if (prevBtn) prevBtn.addEventListener('click', () => { state.currentPage -= 1; render(); });
        if (nextBtn) nextBtn.addEventListener('click', () => { state.currentPage += 1; render(); });
    };

    const updateCompareBar = () => {
        if (!compareBar) return;
        const count = state.compare.size;
        if (count === 0) {
            compareBar.classList.add('hidden');
        } else {
            compareBar.classList.remove('hidden');
        }
        if (compareCountElement) compareCountElement.textContent = `Compare (${count})`;
        if (compareGo) {
            compareGo.disabled = count < 2;
            compareGo.classList.toggle('cursor-not-allowed', count < 2);
        }
    };

    const applyFilters = () => {
        const search = state.search.trim().toLowerCase();

        state.filtered = state.products.filter((product) => {
            const name = (product.name || '').toLowerCase();
            const desc = (product.description || '').toLowerCase();
            const matchesSearch = !search || name.includes(search) || desc.includes(search);

            const category = product.branch || product.category || 'Tech Turf';
            const matchesCategory = state.category === 'all' || category === state.category;

            const price = Number(product.price || 0);
            const minOk = state.priceMin === null || price >= state.priceMin;
            const maxOk = state.priceMax === null || price <= state.priceMax;

            const productId = String(product._id || product.id);
            const matchesWishlist = !state.wishlistOnly || (productId && state.wishlist.has(productId));

            const brand = product.brand || 'Tech Turf';
            const matchesBrand = state.brand === 'all' || brand === state.brand;

            const rating = Number(product.ratingAvg || 0);
            const matchesRating = rating >= state.ratingMin;

            const deliveryDays = Number(product.deliveryEtaDays || 3);
            const matchesDelivery = state.deliveryMax === 0 || deliveryDays <= state.deliveryMax;

            const matchesStock = !state.inStockOnly || getStock(product) > 0;

            return matchesSearch && matchesCategory && minOk && maxOk && matchesWishlist && matchesBrand && matchesRating && matchesDelivery && matchesStock;
        });

        if (state.sort === 'price-asc') {
            state.filtered.sort((a, b) => Number(a.price || 0) - Number(b.price || 0));
        } else if (state.sort === 'price-desc') {
            state.filtered.sort((a, b) => Number(b.price || 0) - Number(a.price || 0));
        } else if (state.sort === 'newest') {
            state.filtered.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
        } else if (state.sort === 'name-asc') {
            state.filtered.sort((a, b) => String(a.name || '').localeCompare(String(b.name || '')));
        }
    };

    const renderRecent = () => {
        if (!recentSection || !recentGrid) return;
        const recentIds = JSON.parse(localStorage.getItem('tt_recent') || '[]');
        const recentProducts = recentIds
            .map((id) => productMap.get(String(id)))
            .filter(Boolean)
            .slice(0, 6);

        if (recentProducts.length === 0) {
            recentSection.classList.add('hidden');
            return;
        }

        recentSection.classList.remove('hidden');
        recentGrid.innerHTML = recentProducts.map(renderProduct).join('');
    };

    const render = () => {
        applyFilters();

        const total = state.filtered.length;
        if (productCount) productCount.textContent = `${total} Units Available`;

        if (productsGrid) {
            const start = (state.currentPage - 1) * state.itemsPerPage;
            const end = start + state.itemsPerPage;
            const pageItems = state.filtered.slice(start, end);

            productsGrid.innerHTML = pageItems.length
                ? pageItems.map(renderProduct).join('')
                : '<p class="text-white text-center col-span-full py-20 bg-white/5 rounded-3xl border border-white/10 uppercase tracking-widest text-xs">No assets found matching deployment criteria.</p>';
        }

        if (featuredGrid) {
            featuredGrid.innerHTML = featuredProducts.length
                ? featuredProducts.map(renderProduct).join('')
                : '<div class="alert col-span-full">Manifest scanner failed. System error.</div>';
        }

        renderPagination();
        renderRecent();
        updateCompareBar();

        if (window.lucide) window.lucide.createIcons();
    };

    const addProductToCart = (productId, qty) => {
        const product = productMap.get(String(productId));
        if (!product) return;
        const quantity = Math.max(1, Number(qty || 1));
        for (let i = 0; i < quantity; i += 1) {
            cartService.addToCart(product);
        }
    };

    // --- Interaction Hub ---
    const productsGridEl = document.getElementById('products-grid');
    if (productsGridEl) {
        productsGridEl.addEventListener('click', (event) => {
            const target = event.target.closest('button');
            if (!target) return;

            const productId = target.dataset.productId;
            if (!productId) return;

            if (target.classList.contains('add-to-cart-btn')) {
                addProductToCart(productId, 1);
            }

            if (target.classList.contains('quick-add-btn')) {
                const qtyInput = productsGridEl.querySelector(`.qty-input[data-product-id="${productId}"]`);
                addProductToCart(productId, qtyInput ? qtyInput.value : 1);
            }

            if (target.classList.contains('wishlist-btn')) {
                const key = String(productId);
                if (state.wishlist.has(key)) {
                    state.wishlist.delete(key);
                } else {
                    state.wishlist.add(key);
                }
                localStorage.setItem('tt_wishlist', JSON.stringify(Array.from(state.wishlist)));
                render();
            }

            if (target.classList.contains('compare-btn')) {
                const key = String(productId);
                if (state.compare.has(key)) {
                    state.compare.delete(key);
                } else {
                    state.compare.add(key);
                }
                localStorage.setItem('tt_compare', JSON.stringify(Array.from(state.compare)));
                render();
            }
        });
    }

    const handleFilterChange = () => {
        state.search = searchInput?.value || '';
        state.sort = sortSelect?.value || 'featured';
        state.priceMin = priceMinInput?.value ? Number(priceMinInput.value) : null;
        state.priceMax = priceMaxInput?.value ? Number(priceMaxInput.value) : null;
        state.brand = brandSelect?.value || 'all';
        state.ratingMin = Number(ratingMinSelect?.value || 0);
        state.deliveryMax = Number(deliveryMaxSelect?.value || 0);
        state.inStockOnly = inStockOnlyInput?.checked || false;
        state.wishlistOnly = wishlistOnlyInput?.checked || false;
        state.currentPage = 1;
        render();
    };

    // Event Listeners
    [searchInput, sortSelect, priceMinInput, priceMaxInput, brandSelect, ratingMinSelect, deliveryMaxSelect, inStockOnlyInput, wishlistOnlyInput].forEach(el => {
        el?.addEventListener('change', handleFilterChange);
        if (el === searchInput || el === priceMinInput || el === priceMaxInput) {
            el?.addEventListener('input', handleFilterChange);
        }
    });

    clearFiltersBtn?.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        if (sortSelect) sortSelect.value = 'featured';
        if (priceMinInput) priceMinInput.value = '';
        if (priceMaxInput) priceMaxInput.value = '';
        if (brandSelect) brandSelect.value = 'all';
        if (ratingMinSelect) ratingMinSelect.value = '0';
        if (deliveryMaxSelect) deliveryMaxSelect.value = '0';
        if (inStockOnlyInput) inStockOnlyInput.checked = false;
        if (wishlistOnlyInput) wishlistOnlyInput.checked = false;
        state.category = 'all';
        document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
        document.querySelector('.category-btn[data-category="all"]')?.classList.add('active');
        handleFilterChange();
    });

    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.category = btn.dataset.category;
            state.currentPage = 1;
            render();
        });
    });

    compareGo?.addEventListener('click', () => {
        const ids = Array.from(state.compare);
        if (ids.length < 2) {
            if (window.showMessage) window.showMessage('info', 'Select at least two products to compare.');
            return;
        }
        window.location.href = `/pages/compare.html?ids=${ids.join(',')}`;
    });

    // Populate Brands
    const brands = Array.from(new Set(allProducts.map(p => p.brand || 'Tech Turf'))).sort();
    brands.forEach((brand) => {
        const option = document.createElement('option');
        option.value = brand;
        option.textContent = brand;
        brandSelect?.appendChild(option);
    });

    render();
}
