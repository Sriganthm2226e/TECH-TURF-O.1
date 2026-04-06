/**
 * Magnetic, Tilt, and Spotlight effects.
 */

export const uiEffects = {
    init() {
        this.handleMagneticButtons();
        this.handle3DTilt();
        this.handleSpotlight();
        this.handleScrollReveal();
        this.initCustomCursor();
        
        window.addEventListener('scroll', () => this.handleScrollReveal());
    },

    handleMagneticButtons() {
        const magneticButtons = document.querySelectorAll('.magnetic-btn');
        magneticButtons.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const middleX = rect.width / 2;
                const middleY = rect.height / 2;
                const offsetX = ((x - middleX) / middleX) * 15;
                const offsetY = ((y - middleY) / middleY) * 15;

                btn.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = `translate(0, 0)`;
            });
        });
    },

    handle3DTilt() {
        const tiltElements = document.querySelectorAll('.tilt-3d');
        document.addEventListener('mousemove', (e) => {
            tiltElements.forEach(el => {
                const rect = el.getBoundingClientRect();
                const centerX = rect.left + rect.width / 2;
                const centerY = rect.top + rect.height / 2;
                const maxTilt = 5;
                const x = (e.clientX - centerX) / (rect.width / 2);
                const y = (e.clientY - centerY) / (rect.height / 2);

                const rotateX = -y * maxTilt;
                const rotateY = x * maxTilt;

                el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            });
        });

        tiltElements.forEach(el => {
            el.addEventListener('mouseleave', () => {
                el.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
            });
        });
    },

    handleSpotlight() {
        const groups = document.querySelectorAll('.spotlight-group');
        groups.forEach(group => {
            group.addEventListener('mousemove', (e) => {
                const rect = group.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                group.style.setProperty('--mouse-x', `${x}px`);
                group.style.setProperty('--mouse-y', `${y}px`);
            });
        });
    },

    handleScrollReveal() {
        const reveals = document.querySelectorAll('.reveal-hidden');
        const windowHeight = window.innerHeight;
        const elementVisible = 50;

        reveals.forEach((reveal) => {
            const rect = reveal.getBoundingClientRect();
            const elementTop = rect.top;
            if (elementTop < windowHeight - elementVisible) {
                reveal.classList.add('reveal-active');
            }
        });
    },

    initCustomCursor() {
        let cursor = document.getElementById('custom-cursor');
        if (!cursor) {
            cursor = document.createElement('div');
            cursor.id = 'custom-cursor';
            document.body.appendChild(cursor);
        }

        document.addEventListener('mousemove', (e) => {
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
        });

        const hoverElements = document.querySelectorAll('a, button, .cursor-hover');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hovered'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hovered'));
        });
    }
};
