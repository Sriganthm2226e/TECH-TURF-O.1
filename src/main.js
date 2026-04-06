/**
 * Tech Turf Anti-Gravity
 * Core Entry Point (ES Module)
 */

// 1. Import Styles
import './css/pages/style.css';
import './css/pages/homepage-styles.css';

// 2. Import Core Services & Modules
import { initLayout } from './js/core/layout.js';
import { initHomepageParticles } from './js/effects/homepage-particles.js';
import { initQuintaOrbital } from './js/effects/quinta-orbital.js';
import { initClickSphere3D } from './js/effects/click-sphere-3d.js';
import { initHomePage } from './js/pages/home.js';
import { initQuintaPage } from './js/pages/quinta.js';
import { initTrendHivePage } from './js/pages/trend_hive.js';
import { initClickSpherePage } from './js/pages/click_sphere.js';
import { initShoppingPage } from './js/pages/shopping.js';
import { initContactPage } from './js/pages/contact.js';
import { initEstimatorPage } from './js/pages/estimator.js';
import { initNexusChat } from './components/NexusChat.js';

/**
 * --- Anti-Gravity Initialization ---
 * Robust orchestrator for all systems
 */
async function initializeApp() {
    console.log('🚀 Initializing Anti-Gravity Systems...');

    try {
        // A. Layout & Global UI
        initLayout();
        
        // B. Components
        initNexusChat();

        // C. Page-Specific Logic Dispatch
        const body = document.body;
        const page = body.dataset.page;
        
        console.log(`📡 Current Node: ${page || 'Unknown'}`);

        // Home Page
        if (page === 'Home' || body.classList.contains('homepage-branding')) {
            initHomePage();
            initHomepageParticles();
        } 
        
        // Quinta Page
        if (page === 'quinta.html' || body.classList.contains('quinta-branding')) {
            initQuintaPage();
            initQuintaOrbital();
        } 
        
        // Trend Hive Page
        if (page === 'trend_hive.html' || body.classList.contains('trend-hive-branding')) {
            initTrendHivePage();
        } 
        
        // Click Sphere Page
        if (page === 'click_sphere.html' || body.classList.contains('click-sphere-branding')) {
            initClickSpherePage();
            initClickSphere3D();
        }

        // Shop Page
        if (page === 'Shop' || body.classList.contains('shop-branding')) {
            initShoppingPage();
        }

        // Contact Page
        if (page === 'Contact' || body.id === 'contact-page') {
            initContactPage();
        }

        // Estimator Page
        if (page === 'Estimator' || body.id === 'estimator-page') {
            initEstimatorPage();
        }

        console.log('✅ Systems Fully Operational.');

    } catch (error) {
        console.error('⚠️ System Failure detected during initialization:', error);
        
        // Anti-Gravity Fallback: Ensure basic UI still works
        const header = document.getElementById('header-container');
        if (header && !header.innerHTML) {
            header.innerHTML = '<div class="p-4 text-center text-red-500 bg-black/80 font-mono text-[10px] uppercase tracking-widest border-b border-red-500/20">Systems Recovering... Please refresh.</div>';
        }
    }
}

// Fire when module loads
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}
