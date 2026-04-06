import { productService } from '../../services/productService.js';
import { blogService } from '../../services/blogService.js';

/**
 * Homepage-specific logic.
 */
export async function initHomePage() {
    console.log('Initializing Tech Turf Homepage...');

    // Load Announcements
    const posts = await blogService.getAnnouncements(3);
    renderAnnouncements(posts);

    // Load Featured Products
    const products = await productService.getFeaturedProducts(4);
    renderProducts(products);
}

function renderAnnouncements(posts) {
    const container = document.getElementById('dynamic-projects-grid');
    if (!container) return;

    if (posts.length === 0) {
        container.innerHTML = '<p class="text-gray-500 col-span-full text-center py-12">New innovations coming soon...</p>';
        return;
    }

    container.innerHTML = posts.map((post, index) => {
        const isLarge = index === 0;
        const imageUrl = post.imageUrl || `https://placehold.co/800x600/1e293b/e5e7eb?text=${encodeURIComponent(post.title)}`;

        if (isLarge) {
            return `
                <div onclick="window.location.href='post-details.html?id=${post._id}'" class="liquid-card spotlight-group p-1 md:col-span-2 h-[500px] relative group overflow-hidden reveal-hidden cursor-pointer">
                    <div class="spotlight-overlay"></div>
                    <div class="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent z-10 transition-opacity group-hover:opacity-80"></div>
                    <img src="${imageUrl}" class="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                    <div class="absolute bottom-0 left-0 p-10 z-20 w-full">
                        <div class="flex justify-between items-end">
                            <div>
                                <span class="text-[10px] font-black text-white/50 mb-4 block tracking-[0.3em] uppercase">${post.tags?.[0] || 'FEATURED'}</span>
                                <h3 class="text-4xl font-black text-white mb-2 uppercase tracking-tighter">${post.title}</h3>
                                <p class="text-gray-400 font-medium max-w-md line-clamp-2 opacity-70">${post.content}</p>
                            </div>
                            <div class="hidden md:flex w-14 h-14 rounded-2xl iphone-glass border border-white/20 items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                                <i data-lucide="arrow-up-right" class="w-6 h-6"></i>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        } else {
            return `
                <div onclick="window.location.href='post-details.html?id=${post._id}'" class="liquid-card spotlight-group p-12 min-h-[350px] relative overflow-hidden reveal-hidden cursor-pointer group">
                    <div class="spotlight-overlay"></div>
                    <div class="absolute inset-0 bg-black/60 z-10"></div>
                    <img src="${imageUrl}" class="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700">
                    <div class="relative z-20 h-full flex flex-col justify-end">
                        <div class="icon-container mb-auto">
                            <div class="w-14 h-14 rounded-2xl iphone-glass flex items-center justify-center border border-white/20">
                                <i data-lucide="zap" class="w-6 h-6 text-white"></i>
                            </div>
                        </div>
                        <h3 class="text-2xl font-black text-white mb-2 uppercase tracking-tighter">${post.title}</h3>
                        <p class="text-gray-400 text-sm font-medium line-clamp-2 opacity-70">${post.content}</p>
                    </div>
                </div>
            `;
        }
    }).join('');
    
    if (window.lucide) window.lucide.createIcons();
    if (window.handleScrollReveal) window.handleScrollReveal();
}

function renderProducts(products) {
    const container = document.getElementById('homepage-products');
    if (!container) return;

    if (products.length === 0) {
        container.innerHTML = '<p class="text-gray-500 col-span-full text-center">No products available at the moment.</p>';
        return;
    }

    container.innerHTML = products.map((product, index) => {
        const imageUrl = product.imageUrl || `https://placehold.co/600x400/1e293b/e5e7eb?text=${encodeURIComponent(product.name)}`;
        return `
            <div class="liquid-card flex flex-col reveal-hidden group overflow-hidden" style="transition-delay: ${index * 0.1}s">
                <div class="relative h-56 overflow-hidden">
                    <img src="${imageUrl}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="${product.name}">
                    <div class="absolute top-4 right-4 px-3 py-1.5 iphone-glass rounded-lg text-[10px] font-black text-white uppercase tracking-widest border border-white/10">
                        ${product.category || 'New'}
                    </div>
                </div>
                <div class="p-8 flex flex-col flex-grow">
                    <h3 class="text-xl font-black text-white mb-2 line-clamp-1 uppercase tracking-tight">${product.name}</h3>
                    <p class="text-gray-400 text-xs font-medium mb-6 line-clamp-2 leading-relaxed opacity-70">${product.description}</p>
                    <div class="mt-auto flex items-center justify-between pt-6 border-t border-white/5">
                        <span class="text-2xl font-black text-white">₹${product.price}</span>
                        <button onclick="window.addToCart(${JSON.stringify(product).replace(/"/g, '&quot;')})" class="w-12 h-12 iphone-glass rounded-2xl flex items-center justify-center text-white hover:bg-white hover:text-black transition-all duration-500 border border-white/10 shadow-lg">
                            <i data-lucide="shopping-cart" class="w-5 h-5"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    if (window.lucide) window.lucide.createIcons();
    if (window.handleScrollReveal) window.handleScrollReveal();
}
