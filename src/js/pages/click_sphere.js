import { apiClient } from '../../services/apiClient.js';
import '../../css/pages/click-sphere-styles.css';

/**
 * Click Sphere page-specific logic.
 */
export async function initClickSpherePage() {
    console.log('Initializing Click Sphere innovation node...');

    // Load News
    const news = await loadClickSphereNews();
    renderClickSphereNews(news);

    // Load Gallery
    const gallery = await loadClickSphereGallery();
    renderClickSphereGallery(gallery);
}

async function loadClickSphereNews() {
    try {
        const response = await apiClient.get('/blog?category=Click Sphere');
        if (!Array.isArray(response)) return [];
        return response.filter(p => p.category === 'Click Sphere').slice(0, 3);
    } catch (err) {
        console.error('Error loading news:', err);
        return [];
    }
}

async function loadClickSphereGallery() {
    try {
        const response = await apiClient.get('/blog?category=Click Sphere Gallery');
        if (!Array.isArray(response)) return [];
        return response.filter(p => p.category === 'Click Sphere Gallery');
    } catch (err) {
        console.error('Error loading gallery:', err);
        return [];
    }
}

function renderClickSphereNews(posts) {
    const container = document.getElementById('clicksphere-news-container');
    if (!container) return;

    if (posts.length === 0) {
        container.innerHTML = '<p class="text-gray-500 col-span-full text-center py-12">No recent innovations to show.</p>';
        return;
    }

    container.innerHTML = posts.map((post, index) => {
        const imageUrl = post.imageUrl || `https://placehold.co/600x400/1e293b/e5e7eb?text=${encodeURIComponent(post.title)}`;
        return `
            <div onclick="window.location.href='post-details.html?id=${post._id}'" class="liquid-card spotlight-group flex flex-col group cursor-pointer reveal-hidden overflow-hidden" style="transition-delay: ${index * 0.1}s">
                <div class="spotlight-overlay"></div>
                <div class="relative z-10 w-full h-full">
                    <div class="relative h-56 overflow-hidden">
                        <img src="${imageUrl}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="${post.title}">
                        <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                        <div class="absolute top-6 right-6 px-3 py-1.5 liquid-card rounded-xl text-[8px] font-black text-white uppercase tracking-widest border border-white/10">
                            Release ${index + 1}
                        </div>
                    </div>
                    <div class="p-8">
                        <h3 class="text-xl font-black text-white mb-3 line-clamp-1 uppercase tracking-tighter leading-tight">${post.title}</h3>
                        <p class="text-white/40 text-xs font-medium line-clamp-2 leading-relaxed">${post.content}</p>
                        <div class="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
                            <span class="text-[8px] font-black text-white/30 uppercase tracking-[0.2em]">${new Date(post.createdAt).toLocaleDateString()}</span>
                            <i data-lucide="arrow-up-right" class="w-4 h-4 text-white/30 group-hover:text-white transition-colors"></i>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    if (window.lucide) window.lucide.createIcons();
    if (window.handleScrollReveal) window.handleScrollReveal();
}

function renderClickSphereGallery(photos) {
    const container = document.getElementById('clicksphere-gallery-container');
    if (!container) return;

    if (photos.length === 0) {
        container.innerHTML = '<p class="text-gray-500 col-span-full text-center py-12">New innovations coming soon.</p>';
        return;
    }

    container.innerHTML = photos.map((photo, index) => {
        const isLarge = index === 0 || index === 5;
        const imageUrl = photo.imageUrl || `https://placehold.co/800x600/1e293b/e5e7eb?text=${encodeURIComponent(photo.title)}`;
        return `
            <div onclick="window.location.href='post-details.html?id=${photo._id}'" 
                 class="liquid-card spotlight-group rounded-xl overflow-hidden border border-white/5 relative group cursor-pointer reveal-hidden ${isLarge ? 'md:col-span-2 md:row-span-2' : ''}" 
                 style="transition-delay: ${index * 0.05}s">
                <div class="spotlight-overlay"></div>
                <img src="${imageUrl}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="${photo.title}">
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 z-10">
                    <h4 class="text-white font-bold text-sm translate-y-2 group-hover:translate-y-0 transition-transform uppercase tracking-tighter">${photo.title}</h4>
                </div>
            </div>
        `;
    }).join('');

    if (window.handleScrollReveal) window.handleScrollReveal();
}
