// ===== HERO TYPEWRITER ANIMATION =====
(function() {
    'use strict';

    const words = [
        'receptionist',
        'event organizer',
        'customer service',
        'administrasi perkantoran',
        'digital marketing',
        'Korespondensi dan Komunikasi Bisnis',
        'Manajemen Logistik',
        'Teknologi Perkantoran'
    ];

    const textEl = document.querySelector('.typewriter-text');
    const cursorEl = document.querySelector('.typewriter-cursor');

    if (!textEl || !cursorEl) return;

    // Respect prefers-reduced-motion: show first word static, no animation
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (prefersReduced.matches) {
        textEl.textContent = words[0];
        cursorEl.style.display = 'none';
        return;
    }

    // Timing constants (ms)
    const TYPE_SPEED = 60;      // ms per character typing
    const DELETE_SPEED = 30;    // ms per character deleting
    const PAUSE_AFTER_TYPE = 1500;  // pause after full word typed
    const PAUSE_AFTER_DELETE = 400; // pause after word deleted before next

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let rafId = null;

    function type() {
        const currentWord = words[wordIndex];

        if (isDeleting) {
            // Deleting: remove one character
            textEl.textContent = currentWord.slice(0, charIndex - 1);
            charIndex--;

            if (charIndex === 0) {
                // Word fully deleted, move to next word
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                rafId = setTimeout(type, PAUSE_AFTER_DELETE);
                return;
            }
            rafId = setTimeout(type, DELETE_SPEED);
        } else {
            // Typing: add one character
            textEl.textContent = currentWord.slice(0, charIndex + 1);
            charIndex++;

            if (charIndex === currentWord.length) {
                // Word fully typed, pause then start deleting
                isDeleting = true;
                rafId = setTimeout(type, PAUSE_AFTER_TYPE);
                return;
            }
            rafId = setTimeout(type, TYPE_SPEED);
        }
    }

    // Start animation
    type();

    // Cleanup on page unload (optional, good practice)
    window.addEventListener('beforeunload', () => {
        if (rafId) clearTimeout(rafId);
    });

    // Handle reduced motion change dynamically
    prefersReduced.addEventListener('change', (e) => {
        if (e.matches) {
            if (rafId) clearTimeout(rafId);
            textEl.textContent = words[0];
            cursorEl.style.display = 'none';
        } else {
            cursorEl.style.display = 'inline-block';
            wordIndex = 0;
            charIndex = 0;
            isDeleting = false;
            type();
        }
    });
})();