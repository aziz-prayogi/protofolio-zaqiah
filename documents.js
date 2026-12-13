// ===== DOCUMENTS DATA =====
// Tambah/edit dokumen di sini saja
const documents = [
    {
        id: 'doc-001',
        name: 'Surat Digital Zaqiahtunnisa Azzahra',
        file: 'dokumen-1.pdf',
        type: 'pdf',
        description: 'Surat digital resmi Zaqiahtunnisa Azzahra',
        date: '2024-12-11',
        size: '299 KB'
    },
    {
        id: 'doc-002',
        name: 'Surat Jalan PT Sinar Sejahtera',
        file: 'dokumen-2.pdf',
        type: 'pdf',
        description: 'Surat jalan untuk PT Sinar Sejahtera',
        date: '2024-09-22',
        size: '456 KB'
    },
    {
        id: 'doc-003',
        name: 'Miss Zulfha Practice Letter',
        file: 'dokumen-3.pdf',
        type: 'pdf',
        description: 'Surat praktik untuk Miss Zulfha',
        date: '2024-12-10',
        size: '69 KB'
    },
    {
        id: 'doc-004',
        name: 'Format Jurnal Umum Kas Kecil',
        file: 'dokumen-4.pdf',
        type: 'pdf',
        description: 'Format jurnal umum untuk kas kecil',
        date: '2024-10-06',
        size: '93 KB'
    },
    {
        id: 'doc-005',
        name: 'Purchase Order Office Stationery',
        file: 'dokumen-5.pdf',
        type: 'pdf',
        description: 'Purchase order untuk alat tulis kantor',
        date: '2024-06-11',
        size: '119 KB'
    },
    {
        id: 'doc-006',
        name: 'Appscript Membuat Tiket Bantuan',
        file: 'dokumen-6.pdf',
        type: 'pdf',
        description: 'Dokumentasi Appscript untuk sistem tiket bantuan',
        date: '2024-12-10',
        size: '64 KB'
    },
    {
        id: 'doc-007',
        name: 'Daftar Agenda Pimpinan',
        file: 'dokumen-7.pdf',
        type: 'pdf',
        description: 'Daftar agenda pimpinan Zaqiahtunnisa Azzahra',
        date: '2024-12-10',
        size: '78 KB'
    },
    {
        id: 'doc-008',
        name: 'Jadwal Agenda Pimpinan',
        file: 'dokumen-8.pdf',
        type: 'pdf',
        description: 'Jadwal agenda pimpinan',
        date: '2024-10-14',
        size: '132 KB'
    },
    {
        id: 'doc-009',
        name: 'Jobsheet Engagement Rate',
        file: 'dokumen-9.pdf',
        type: 'pdf',
        description: 'Jobsheet engagement rate sudah diisi',
        date: '2024-12-08',
        size: '375 KB'
    },
    {
        id: 'doc-010',
        name: 'Surat Jalan Supplier',
        file: 'dokumen-10.pdf',
        type: 'pdf',
        description: 'Surat jalan dari supplier',
        date: '2024-12-10',
        size: '456 KB'
    },
    {
        id: 'doc-011',
        name: 'Surat Penawaran Supplier A',
        file: 'dokumen-11.pdf',
        type: 'pdf',
        description: 'Surat penawaran dari supplier A',
        date: '2024-12-10',
        size: '119 KB'
    },
    {
        id: 'doc-012',
        name: 'Looker Studio Dashboard Konservasi Energi',
        file: 'dokumen-12.pdf',
        type: 'pdf',
        description: 'Dashboard Looker Studio untuk konservasi energi',
        date: '2024-12-10',
        size: '651 KB'
    }
];

const DRIVE_FOLDER_URL = 'https://drive.google.com/drive/folders/1B4rprHXOx8tSsuxJ6v-vMTdwL_5Vk1O6?usp=sharing';

// ===== DOCUMENTS CAROUSEL LOGIC =====
(function() {
    'use strict';

    const cardsPerPage = 3; // 3x1 grid
    let currentPage = 0;
    let totalPages = 0;
    let isAnimating = false;
    let pageWidth = 0;

    const track = document.getElementById('doc-track');
    const trackWrapper = document.querySelector('.doc-track-wrapper');
    const carousel = document.querySelector('.doc-carousel');
    const navPrev = document.getElementById('doc-prev');
    const navNext = document.getElementById('doc-next');
    const modal = document.getElementById('doc-modal');
    const modalViewer = document.getElementById('doc-modal-viewer');
    const modalTitle = document.getElementById('doc-modal-title');
    const modalDescription = document.getElementById('doc-modal-description');
    const modalDownload = document.getElementById('doc-modal-download');
    const modalClose = document.querySelector('.doc-modal-close');

    // Init
    function init() {
        renderAllCards();
        totalPages = document.querySelectorAll('.doc-page').length;
        measurePageWidth();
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
        const allItems = [...documents];
        
        const pages = [];
        for (let i = 0; i < allItems.length; i += cardsPerPage) {
            const pageItems = allItems.slice(i, i + cardsPerPage);
            const cardsHtml = pageItems.map(doc => `
                <article class="doc-card" role="listitem" data-doc-id="${doc.id}">
                    <div class="doc-card-preview">
                        <div class="doc-card-icon">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                                <polyline points="14 2 14 8 20 8"/>
                                <line x1="16" y1="13" x2="8" y2="13"/>
                                <line x1="16" y1="17" x2="8" y2="17"/>
                                <polyline points="10 9 9 9 8 9"/>
                            </svg>
                        </div>
                    </div>
                    <div class="doc-card-content">
                        <span class="doc-card-type">Dokumen PDF</span>
                        <h3 class="doc-card-name">${doc.name}</h3>
                        <div class="doc-card-meta">
                            <span>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
                                ${doc.date}
                            </span>
                            <span>
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>
                                ${doc.size}
                            </span>
                        </div>
                    </div>
                </article>
            `).join('');
            pages.push(`<div class="doc-page">${cardsHtml}</div>`);
        }
        
        // Add load more card on its OWN separate page (always 3x1)
        const loadMoreHtml = `
            <article class="doc-card load-more-card" role="listitem" data-load-more="true">
                <div class="load-more-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M12 5v14M19 12H5"/>
                    </svg>
                </div>
                <h3>Lebih banyak dokumen</h3>
                <p>Klik di sini untuk membuka lebih lanjut</p>
            </article>
        `;
        pages.push(`<div class="doc-page">${loadMoreHtml}</div>`);
        
        track.innerHTML = pages.join('');
    }

    // Hitung lebar carousel (1 halaman = lebar carousel)
    function measurePageWidth() {
        const carouselEl = document.querySelector('.doc-carousel');
        const wrapperEl = document.querySelector('.doc-track-wrapper');
        if (!carouselEl || !wrapperEl) return;
        // Carousel content width (excludes carousel's own padding)
        const carouselStyle = getComputedStyle(carouselEl);
        const paddingLeft = parseFloat(carouselStyle.paddingLeft) || 0;
        const paddingRight = parseFloat(carouselStyle.paddingRight) || 0;
        pageWidth = carouselEl.clientWidth - paddingLeft - paddingRight;
        
        // Set each page width explicitly via flex-basis
        document.querySelectorAll('.doc-page').forEach(page => {
            page.style.flex = `0 0 ${pageWidth}px`;
            page.style.maxWidth = `${pageWidth}px`;
        });
        // Wrapper width = total pages * pageWidth (allows track to be wider than carousel)
        wrapperEl.style.width = `${totalPages * pageWidth}px`;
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
        navPrev.hidden = currentPage === 0;
        navNext.hidden = currentPage === totalPages - 1;
    }

    // Modal
    function openModal(docId) {
        const doc = documents.find(d => d.id === docId);
        if (!doc) return;

        const pdfUrl = `source/File/Dokumen/${doc.file}`;
        
        modalViewer.innerHTML = `<iframe src="${pdfUrl}" title="${doc.name}" allowfullscreen></iframe>`;
        modalTitle.textContent = doc.name;
        modalDescription.textContent = doc.description;
        modalDownload.href = pdfUrl;
        modalDownload.download = doc.file;

        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        modalClose.focus();
        
        modal.addEventListener('click', handleOverlayClick);
        document.addEventListener('keydown', handleKeydown);
    }

    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = '';
        modalViewer.innerHTML = '';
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

    // Handle load more card click
    function handleLoadMoreClick() {
        window.open(DRIVE_FOLDER_URL, '_blank', 'noopener,noreferrer');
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
            if (modal.style.display === 'flex') return;
            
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
            const card = e.target.closest('.doc-card');
            if (card) {
                if (card.dataset.loadMore === 'true') {
                    handleLoadMoreClick();
                } else {
                    openModal(card.dataset.docId);
                }
            }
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