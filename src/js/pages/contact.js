import { apiClient } from '../../services/apiClient.js';

/**
 * Contact page-specific logic.
 * Modernized with Anti-Gravity resilience and ES Modules.
 */
export function initContactPage() {
    const form = document.getElementById('contact-form');
    const submitButton = document.getElementById('submit-button');
    const modal = document.getElementById('confirmation-modal');
    const modalContent = modal?.querySelector('.iphone-glass');
    const closeModalBtn = document.getElementById('close-modal');

    if (!form) return;

    form.addEventListener('submit', async function (e) {
        e.preventDefault();

        // 1. Loading state
        const originalContent = submitButton.innerHTML;
        submitButton.disabled = true;
        submitButton.innerHTML = '<i data-lucide="loader" class="animate-spin w-5 h-5 mx-auto"></i>';
        if (window.lucide) window.lucide.createIcons();

        // 2. Data collection
        const formData = {
            formType: 'contact',
            firstName: document.getElementById('first-name').value,
            lastName: document.getElementById('last-name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };

        try {
            // 3. Resilient API call via apiClient
            const data = await apiClient.post('/forms/submit', formData);

            // 4. Success UI
            if (modal) {
                modal.classList.remove('hidden');
                setTimeout(() => {
                    if (modalContent) {
                        modalContent.style.transform = 'scale(1)';
                        modalContent.style.opacity = '1';
                    }
                }, 10);
            }

            form.reset();

        } catch (err) {
            console.error('Form submission failure:', err);
            // Error handling is managed by apiClient.post (showMessage)
        } finally {
            submitButton.disabled = false;
            submitButton.innerHTML = originalContent;
            if (window.lucide) window.lucide.createIcons();
        }
    });

    function closeModal() {
        if (!modal) return;
        if (modalContent) {
            modalContent.style.transform = 'scale(0.95)';
            modalContent.style.opacity = '0';
        }
        setTimeout(() => {
            modal.classList.add('hidden');
        }, 300);
    }

    closeModalBtn?.addEventListener('click', closeModal);
    modal?.addEventListener('click', function (e) {
        if (e.target === modal) {
            closeModal();
        }
    });
}
