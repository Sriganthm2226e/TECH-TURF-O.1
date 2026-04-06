import { blogService } from '../../services/blogService.js';
import { apiClient } from '../../services/apiClient.js';
import '../../css/pages/quinta-styles.css';

/**
 * Quinta page-specific logic.
 */
export async function initQuintaPage() {
    console.log('Initializing Quinta Division node...');

    // Load Quinta News
    const news = await blogService.getAnnouncements(3); // Assuming category 'Quinta' is handled by blogService filter
    renderQuintaNews(news);

    // Load Rockbreaker Photos
    const rockbreakerPhotos = await loadRockbreakerPhotos();
    renderRockbreakerPhotos(rockbreakerPhotos);

    // Load Gallery
    const gallery = await loadQuintaGallery();
    renderQuintaGallery(gallery);
}

async function loadRockbreakerPhotos() {
    try {
        const allPhotos = await apiClient.get('/blog?category=Quinta Gallery');
        if (!Array.isArray(allPhotos)) return [];
        return allPhotos.filter(p => 
            p.title.toLowerCase().includes('rockbreaker') || 
            (p.tags && p.tags.some(t => t.toLowerCase().includes('rockbreaker')))
        ).slice(0, 4);
    } catch (err) {
        console.error('Error loading Rockbreaker photos:', err);
        return [];
    }
}

async function loadQuintaGallery() {
    try {
        const allPosts = await apiClient.get('/blog?category=Quinta Gallery');
        if (!Array.isArray(allPosts)) return [];
        return allPosts.filter(p => p.category === 'Quinta Gallery');
    } catch (err) {
        console.error('Error loading gallery:', err);
        return [];
    }
}

function renderQuintaNews(posts) {
    const container = document.getElementById('quinta-news-container');
    if (!container) return;

    if (posts.length === 0) {
        container.innerHTML = '<p class="text-gray-500 col-span-full text-center py-12">No recent flight logs available.</p>';
        return;
    }

    container.innerHTML = posts.map((post, index) => {
        const imageUrl = post.imageUrl || `https://placehold.co/600x400/1e293b/e5e7eb?text=${encodeURIComponent(post.title)}`;
        return `
            <div onclick="window.location.href='post-details.html?id=${post._id}'" class="iphone-glass flex flex-col group cursor-pointer reveal-hidden rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl" style="transition-delay: ${index * 0.1}s">
                <div class="relative h-56 overflow-hidden">
                    <img src="${imageUrl}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" alt="${post.title}">
                    <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div class="absolute top-6 right-6 px-3 py-1.5 iphone-glass rounded-xl text-[8px] font-black text-white uppercase tracking-widest border border-white/10">
                        Log ${index + 1}
                    </div>
                </div>
                <div class="p-8">
                    <h3 class="text-xl font-black text-white mb-3 line-clamp-1 uppercase tracking-tighter leading-tight">${post.title}</h3>
                    <p class="text-gray-400 text-xs font-medium line-clamp-2 leading-relaxed opacity-70">${post.content}</p>
                    <div class="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
                        <span class="text-[8px] font-black text-white/30 uppercase tracking-[0.2em]">${new Date(post.createdAt).toLocaleDateString()}</span>
                        <i data-lucide="arrow-up-right" class="w-4 h-4 text-white/30 group-hover:text-white transition-colors"></i>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    if (window.lucide) window.lucide.createIcons();
    if (window.handleScrollReveal) window.handleScrollReveal();
}

function renderRockbreakerPhotos(photos) {
    const container = document.getElementById('rockbreaker-gallery-grid');
    if (!container) return;

    if (photos.length > 0) {
        container.innerHTML = photos.map((photo, index) => `
            <div onclick="window.location.href='post-details.html?id=${photo._id}'" class="relative group cursor-pointer overflow-hidden rounded-xl border border-white/5 reveal-hidden" style="transition-delay: ${index * 0.1}s">
                <img src="${photo.imageUrl}" class="w-full h-full object-cover group-hover:scale-120 transition-transform duration-700">
                <div class="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
        `).join('');

        if (photos.length === 1) {
            container.querySelector('div').classList.add('col-span-2', 'row-span-2');
        } else if (photos.length === 2) {
            container.querySelectorAll('div').forEach(d => d.classList.add('row-span-2'));
        } else if (photos.length === 3) {
            container.querySelector('div').classList.add('col-span-2');
        }
    }
}

function renderQuintaGallery(photos) {
    const container = document.getElementById('quinta-gallery-container');
    if (!container) return;

    if (photos.length === 0) {
        container.innerHTML = '<p class="text-gray-500 col-span-full text-center py-12">New mission photos coming soon.</p>';
        return;
    }

    container.innerHTML = photos.map((photo, index) => {
        const isLarge = index === 0 || index === 5;
        const imageUrl = photo.imageUrl || `https://placehold.co/800x600/1e293b/e5e7eb?text=${encodeURIComponent(photo.title)}`;
        return `
            <div onclick="window.location.href='post-details.html?id=${photo._id}'" 
                 class="iphone-glass rounded-[1.5rem] overflow-hidden relative group cursor-pointer reveal-hidden ${isLarge ? 'md:col-span-2 md:row-span-2' : ''}" 
                 style="transition-delay: ${index * 0.05}s">
                <img src="${imageUrl}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt="${photo.title}">
                <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                    <h4 class="text-white font-bold text-sm translate-y-2 group-hover:translate-y-0 transition-transform">${photo.title}</h4>
                </div>
            </div>
        `;
    }).join('');

    if (window.handleScrollReveal) window.handleScrollReveal();
}
