import { apiClient } from '../../services/apiClient.js';

/**
 * Estimator page-specific logic.
 * Modernized with Anti-Gravity resilience and ES Modules.
 */
export function initEstimatorPage() {
    const form = document.getElementById('estimator-form');
    const submitButton = document.getElementById('submit-button');
    const totalPriceEl = document.getElementById('total-price');
    const emailGroup = document.getElementById('email-group');
    const emailInput = document.getElementById('email');
    
    if (!form) return;

    const inputs = form.querySelectorAll('input[type="radio"], input[type="checkbox"]');
    let currentTotal = 0;

    // 1. Initial State Check
    const storedUser = JSON.parse(localStorage.getItem('tt_user') || 'null');
    const storedEmail = storedUser?.email || '';

    if (storedEmail && emailInput) {
        emailInput.value = storedEmail;
    }

    // Show email field if not logged in or email is missing
    const isLoggedIn = !!localStorage.getItem('tt_token');
    if ((!isLoggedIn || !storedEmail) && emailGroup) {
        emailGroup.classList.remove('hidden');
    }

    // 2. Calculation Engine
    function calculateTotal() {
        let total = 0;

        const sizeEl = form.querySelector('input[name="projectSize"]:checked');
        if (sizeEl) {
            total += Number(sizeEl.dataset.price || 0);
        }

        const featureEls = form.querySelectorAll('input[name="feature"]:checked');
        featureEls.forEach(el => {
            total += Number(el.dataset.price || 0);
        });

        currentTotal = total;
        if (totalPriceEl) {
            totalPriceEl.textContent = `₹${total.toLocaleString()}`;
        }
    }

    inputs.forEach(input => {
        input.addEventListener('change', calculateTotal);
    });

    // 3. Form Submission
    form.addEventListener('submit', async function (e) {
        e.preventDefault();

        const originalContent = submitButton.innerHTML;
        submitButton.disabled = true;
        submitButton.innerHTML = '<i data-lucide="loader" class="animate-spin w-5 h-5 mx-auto"></i>';
        if (window.lucide) window.lucide.createIcons();

        const projectSize = form.querySelector('input[name="projectSize"]:checked')?.value;
        const features = Array.from(form.querySelectorAll('input[name="feature"]:checked')).map(el => el.value);
        const email = emailInput?.value.trim();

        if (!email) {
            if (window.showMessage) window.showMessage('error', 'Please provide your email address.');
            submitButton.disabled = false;
            submitButton.innerHTML = originalContent;
            return;
        }

        const formData = {
            formType: 'estimator',
            email,
            projectSize,
            features,
            estimatedTotal: currentTotal
        };

        try {
            await apiClient.post('/forms/submit', formData);
            if (window.showMessage) window.showMessage('success', 'Estimate submitted! We will contact you shortly.');
        } catch (err) {
            console.error('Estimator submission error:', err);
        } finally {
            submitButton.disabled = false;
            submitButton.innerHTML = originalContent;
            if (window.lucide) window.lucide.createIcons();
        }
    });

    // Run once on load
    calculateTotal();
}
