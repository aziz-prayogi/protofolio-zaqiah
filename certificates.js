// ===== CERTIFICATES DATA =====
// Tambah/edit sertifikat di sini saja
const certificates = [
    {
        id: 'cert-001',
        name: 'Excel Skill Achievement – XL-Test',
        image: 'source/File/Sertifikat/sertifikat_2.jpeg',
        description: 'Bidang: Administrasi dan Teknologi <br> Pencapaian: Nilai 100/100. <br> Deskripsi: Berhasil menyelesaikan tes keterampilan Microsoft Excel dengan memperoleh nilai sempurna sebagai bukti kemampuan dalam mengoperasikan spreadsheet dan memahami fitur-fitur Excel'
    },
    {
        id: 'cert-002',
        name: 'Skill Readiness Certificate – Employability Skills Job Ready',
        image: 'source/File/Sertifikat/sertifikat_8.jpg',
        description: 'Bidang: Kesiapan Kerja <br> Penyelenggara: Wadhwani Foundation <br> Tingkat: Advanced Level. <br> Deskripsi: Berhasil menyelesaikan program pengembangan keterampilan kesiapan kerja yang berfokus pada kemampuan profesional untuk memasuki dunia kerja.'
    },
    {
        id: 'cert-003',
        name: 'Microcertificate of Completion – Self-Management',
        image: 'source/File/Sertifikat/sertifikat_7.jpg',
        description: 'Bidang: Pengembangan Diri <br> Penyelenggara: Wadhwani Foundation <br> Tanggal: 18 November 2026. <br> Deskripsi: Berhasil menyelesaikan pembelajaran Self-Management melalui kombinasi pembelajaran daring dan tatap muka, dengan fokus pada pengembangan kemampuan mengelola diri.'
    },
    {
        id: 'cert-004',
        name: 'Personal Branding and LinkedIn Workshop',
        image: 'source/File/Sertifikat/sertifikat_1.jpeg',
        description: 'Bidang: Pengembangan Karier <br> Peran: Peserta. <br> Deskripsi: Mengikuti workshop mengenai personal branding dan pemanfaatan LinkedIn untuk membangun identitas profesional, memperkenalkan kemampuan diri, serta meningkatkan kesiapan memasuki dunia kerja.'
    },
    {
        id: 'cert-005',
        name: 'Ignite Bootcamp – Venture Idea Development',
        image: 'source/File/Sertifikat/sertifikat_6.jpg',
        description: 'Bidang: Kewirausahaan <br> Penyelenggara: Wadhwani Foundation <br> Tanggal: 19 Mei 2026. <br> Deskripsi: Mengikuti program pengembangan ide bisnis yang mencakup identifikasi peluang, pengembangan ide, pembuatan prototipe, model bisnis, dan perencanaan keuangan.'
    },
    {
        id: 'cert-006',
        name: 'Vibe Coding for Beginners: Create Simple Coding Project',
        image: 'source/File/Sertifikat/sertifikat_5.jpg',
        description: 'Bidang: Teknologi Digital <br> Penyelenggara: CV Sentra Bisnis Wikrama <br> Tanggal: 6 Juni 2026. <br> Deskripsi: Mengikuti workshop pengenalan Vibe Coding untuk pemula serta mempelajari proses pembuatan proyek coding sederhana sebagai bentuk pengembangan keterampilan teknologi digital.'
    },
    {
        id: 'cert-007',
        name: 'Certificate of Completion – Codecademy Course A (2021)',
        image: 'source/File/Sertifikat/sertifikat_4.jpg',
        description: 'Bidang: Pembelajaran Digital <br> Penyelenggara: Codecademy <br> Deskripsi: Berhasil menyelesaikan program pembelajaran Course A (2021) sebagai bentuk partisipasi dalam pengembangan pengetahuan dan keterampilan digital.'
    },
    {
        id: 'cert-008',
        name: 'Juara 1 Tanding Kelas B Putri Remaja Prestasi – DISPORA CUP 2025',
        image: 'source/File/Sertifikat/sertifikat_3.jpeg',
        description: 'Bidang: Prestasi Nonakademik <br> Cabang: Pencak Silat <br> Pencapaian: Juara 1. <br> Deskripsi: Meraih juara pertama dalam kategori tanding kelas B putri remaja prestasi pada kejuaraan pencak silat DISPORA CUP 2025. Prestasi ini menunjukkan kedisiplinan, kerja keras, sportivitas, dan kemampuan berkompetisi.'
    }
];

// ===== CAROUSEL LOGIC (JS Transform) =====
(function() {
    'use strict';

    const cardsPerPage = 6;
    let currentPage = 0;
    let totalPages = 0;
    let isAnimating = false;
    let pageWidth = 0;

    const track = document.getElementById('cert-track');
    const trackWrapper = document.querySelector('.cert-track-wrapper');
    const carousel = document.querySelector('.cert-carousel');
    const navPrev = document.getElementById('cert-prev');
    const navNext = document.getElementById('cert-next');
    const modal = document.getElementById('cert-modal');
    const modalTitle = document.getElementById('modal-title');
    const modalDescription = document.getElementById('modal-description');
    const modalClose = document.querySelector('.modal-close');

    // Init
    function init() {
        totalPages = Math.ceil(certificates.length / cardsPerPage);
        renderAllCards();   // render first
        measurePageWidth(); // then measure and apply styles
        goToPage(0, false);
        updateNavVisibility();
        setupEventListeners();
        setupTouchSwipe();
        setupKeyboard();
        
        // Re-measure on resize
        window.addEventListener('resize', debounce(() => {
            measurePageWidth();
            goToPage(currentPage, false);
            updateNavVisibility();
        }, 150));
    }

    function debounce(fn, delay) {
        let t; return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
    }

    // Render SEMUA kartu per halaman (wrapper per page)
    function renderAllCards() {
        const pages = [];
        for (let i = 0; i < certificates.length; i += cardsPerPage) {
            const pageCerts = certificates.slice(i, i + cardsPerPage);
            const cardsHtml = pageCerts.map(cert => `
                <article class="cert-card" role="listitem" data-cert-id="${cert.id}">
                    <img src="${cert.image}" alt="${cert.name}" loading="lazy">
                    <div class="card-overlay">
                        <h3>${cert.name}</h3>
                        <span class="click-hint">Klik untuk detail</span>
                    </div>
                </article>
            `).join('');
            pages.push(`<div class="cert-page">${cardsHtml}</div>`);
        }
        track.innerHTML = pages.join('');
    }

    // Hitung lebar carousel (1 halaman = lebar carousel)
    function measurePageWidth() {
        const carouselEl = document.querySelector('.cert-carousel');
        const wrapperEl = document.querySelector('.cert-track-wrapper');
        if (!carouselEl || !wrapperEl) return;
        // Carousel content width (excludes carousel's own padding)
        const carouselStyle = getComputedStyle(carouselEl);
        const paddingLeft = parseFloat(carouselStyle.paddingLeft) || 0;
        const paddingRight = parseFloat(carouselStyle.paddingRight) || 0;
        pageWidth = carouselEl.clientWidth - paddingLeft - paddingRight;
        
        // Set each page width explicitly via flex-basis
        document.querySelectorAll('.cert-page').forEach(page => {
            page.style.flex = `0 0 ${pageWidth}px`;
            page.style.maxWidth = `${pageWidth}px`;
        });
        // Wrapper width = total pages * pageWidth (allows track to be wider than carousel)
        wrapperEl.style.width = `${totalPages * pageWidth}px`;
        // Track will auto-size to sum of page widths
    }

    // Slide ke halaman tertentu via transform (pada wrapper, bukan track)
    function goToPage(pageIndex, animate = true) {
        if (isAnimating) return;
        if (pageIndex < 0 || pageIndex >= totalPages) return;
        isAnimating = true;

        const translateX = -pageIndex * pageWidth;
        
        trackWrapper.style.transition = animate ? 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)' : 'none';
        trackWrapper.style.transform = `translateX(${translateX}px)`;

        currentPage = pageIndex;
        updateNavVisibility();

        if (animate) {
            setTimeout(() => { isAnimating = false; }, 400);
        } else {
            isAnimating = false;
        }
    }

    // Update nav button visibility
    function updateNavVisibility() {
        navPrev.disabled = currentPage === 0;
        navPrev.setAttribute('aria-disabled', currentPage === 0);
        navNext.disabled = currentPage === totalPages - 1;
        navNext.setAttribute('aria-disabled', currentPage === totalPages - 1);
    }

    // Modal
    function openModal(certId) {
        const cert = certificates.find(c => c.id === certId);
        if (!cert) return;

        const modalViewer = document.getElementById('modal-viewer');
        modalViewer.innerHTML = `<img src="${cert.image}" alt="${cert.name}">`;
        modalTitle.textContent = cert.name;
        modalDescription.innerHTML = cert.description;

        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        modalClose.focus();
        
        modal.addEventListener('click', handleOverlayClick);
        document.addEventListener('keydown', handleKeydown);
    }

    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = '';
        document.getElementById('modal-viewer').innerHTML = '';
        modal.removeEventListener('click', handleOverlayClick);
        document.removeEventListener('keydown', handleKeydown);
    }

    function handleOverlayClick(e) {
        if (e.target === modal) closeModal();
    }

    function handleKeydown(e) {
        if (e.key === 'Escape') closeModal();
        if (e.key === 'Tab') {
            const focusable = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault(); last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault(); first.focus();
            }
        }
    }

    // Touch swipe
    let touchStartX = 0;
    function setupTouchSwipe() {
        carousel.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
        carousel.addEventListener('touchend', e => {
            const diff = touchStartX - e.changedTouches[0].screenX;
            if (Math.abs(diff) > 50) {
                diff > 0 ? goToPage(currentPage + 1) : goToPage(currentPage - 1);
            }
        }, { passive: true });
    }

    // Keyboard
    function setupKeyboard() {
        document.addEventListener('keydown', e => {
            if (!modal.hidden) return;
            
            if (e.key === 'ArrowRight') goToPage(currentPage + 1);
            if (e.key === 'ArrowLeft') goToPage(currentPage - 1);
        });
    }

    // Event listeners
    function setupEventListeners() {
        // Nav buttons
        navPrev.addEventListener('click', () => goToPage(currentPage - 1));
        navNext.addEventListener('click', () => goToPage(currentPage + 1));

        // Card click -> open modal
        track.addEventListener('click', e => {
            const card = e.target.closest('.cert-card');
            if (card) openModal(card.dataset.certId);
        });

        // Modal close
        modalClose.addEventListener('click', closeModal);
    }

    // Init
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();