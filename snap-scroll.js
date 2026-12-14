// ===== SNAP SCROLL NAVIGATION =====
(function() {
    'use strict';

    const wrapper = document.querySelector('.snap-wrapper');
    const sections = wrapper ? wrapper.querySelectorAll('section') : [];
    const indicatorBtns = document.querySelectorAll('.snap-indicator-btn');
    const THROTTLE_MS = 350;           // increased from 150ms
    const WHEEL_THRESHOLD = 340;        // minimum deltaY to trigger snap
    const TOUCH_THRESHOLD = 95;        // increased from 50px

    let lastWheelTime = 0;
    let accumulatedDelta = 0;          // accumulate small deltas
    let touchStartY = 0;
    let isScrolling = false;

    if (!wrapper || sections.length === 0) return;

    // --- Helpers ---
    function getCurrentSectionIndex() {
        const scrollTop = wrapper.scrollTop;
        const viewportHeight = wrapper.clientHeight;
        let closestIdx = 0;
        let minDist = Infinity;
        sections.forEach((section, idx) => {
            const rect = section.getBoundingClientRect();
            const sectionCenter = rect.top + rect.height / 2;
            const dist = Math.abs(sectionCenter - viewportHeight / 2);
            if (dist < minDist) {
                minDist = dist;
                closestIdx = idx;
            }
        });
        return closestIdx;
    }

    function updateActiveIndicator(index) {
        indicatorBtns.forEach((btn, i) => {
            btn.classList.toggle('active', i === index);
            btn.setAttribute('aria-current', i === index ? 'true' : 'false');
        });
    }

    function scrollToSection(index, smooth = true) {
        if (index < 0 || index >= sections.length) return;
        isScrolling = true;
        accumulatedDelta = 0; // reset accumulation on programmatic scroll
        const target = sections[index];
        wrapper.scrollTo({
            top: target.offsetTop,
            behavior: smooth ? 'smooth' : 'auto'
        });
        updateActiveIndicator(index);
        setTimeout(() => { isScrolling = false; }, 600); // longer settle time
    }

    // --- Wheel Navigation ---
    function onWheel(e) {
        const now = performance.now();
        if (now - lastWheelTime < THROTTLE_MS) return;
        
        // Don't interfere if scrolling inside a carousel horizontally
        if (e.target.closest('.cert-carousel, .doc-carousel')) return;

        // Accumulate delta to filter tiny scrolls
        accumulatedDelta += e.deltaY;
        
        // Only trigger if accumulated delta exceeds threshold
        if (Math.abs(accumulatedDelta) < WHEEL_THRESHOLD) {
            lastWheelTime = now; // still update time to keep throttle
            return;
        }

        lastWheelTime = now;
        const current = getCurrentSectionIndex();
        const delta = accumulatedDelta > 0 ? 1 : -1;
        accumulatedDelta = 0; // reset after trigger

        if (delta > 0 && current < sections.length - 1) {
            e.preventDefault();
            scrollToSection(current + 1);
        } else if (delta < 0 && current > 0) {
            e.preventDefault();
            scrollToSection(current - 1);
        }
    }

    // --- Keyboard Navigation ---
    function onKeyDown(e) {
        const current = getCurrentSectionIndex();
        let target = current;

        switch (e.key) {
            case 'ArrowDown':
            case 'PageDown':
            case ' ':
                e.preventDefault();
                target = Math.min(current + 1, sections.length - 1);
                break;
            case 'ArrowUp':
            case 'PageUp':
                e.preventDefault();
                target = Math.max(current - 1, 0);
                break;
            case 'Home':
                e.preventDefault();
                target = 0;
                break;
            case 'End':
                e.preventDefault();
                target = sections.length - 1;
                break;
            default:
                return;
        }
        scrollToSection(target);
    }

    // --- Touch/Swipe Navigation ---
    function onTouchStart(e) {
        touchStartY = e.touches[0].clientY;
    }

    function onTouchEnd(e) {
        const touchEndY = e.changedTouches[0].clientY;
        const deltaY = touchStartY - touchEndY;
        const current = getCurrentSectionIndex();

        if (Math.abs(deltaY) < TOUCH_THRESHOLD) return;

        // Don't interfere with carousel horizontal swipe
        if (e.target.closest('.cert-carousel, .doc-carousel')) return;

        if (deltaY > 0 && current < sections.length - 1) {
            scrollToSection(current + 1);
        } else if (deltaY < 0 && current > 0) {
            scrollToSection(current - 1);
        }
    }

    // --- Indicator Click ---
    function onIndicatorClick(e) {
        const btn = e.target.closest('.snap-indicator-btn');
        if (!btn) return;
        const index = parseInt(btn.dataset.section, 10);
        scrollToSection(index);
    }

    // --- IntersectionObserver for auto-update indicator on manual scroll ---
    function setupIntersectionObserver() {
        const options = {
            root: wrapper,
            rootMargin: '0px',
            threshold: 0.6 // higher threshold = more of section must be visible
        };

        const observer = new IntersectionObserver((entries) => {
            if (isScrolling) return;
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const index = Array.from(sections).indexOf(entry.target);
                    if (index !== -1) updateActiveIndicator(index);
                }
            });
        }, options);

        sections.forEach(section => observer.observe(section));
    }

    // --- Init ---
    function init() {
        updateActiveIndicator(0);

        wrapper.addEventListener('wheel', onWheel, { passive: false });
        window.addEventListener('keydown', onKeyDown);
        wrapper.addEventListener('touchstart', onTouchStart, { passive: true });
        wrapper.addEventListener('touchend', onTouchEnd, { passive: true });
        document.querySelector('.snap-indicator-list')?.addEventListener('click', onIndicatorClick);

        setupIntersectionObserver();

        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
        function handleReducedMotion(e) {
            wrapper.style.scrollBehavior = 'auto';
        }
        prefersReduced.addEventListener('change', handleReducedMotion);
        handleReducedMotion(prefersReduced);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();