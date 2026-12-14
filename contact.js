// ===== CONTACT DATA =====
const contactData = [
    {
        key: 'address',
        label: 'Alamat',
        value: 'Kp. Dayeuh Padjajaran Babakan, RT 004/RW 004, Desa Ciherang Pondok, Kecamatan Caringin, Kabupaten Bogor, Jawa Barat.',
        icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
        copyable: true
    },
    {
        key: 'phone',
        label: 'No. Telp',
        value: '+62 857-7044-8990',
        icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
        copyable: true
    },
    {
        key: 'email',
        label: 'Email',
        value: 'zaqiahtunnisaazzahra@gmail.com',
        icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
        copyable: true
    },
    {
        key: 'linkedin',
        label: 'LinkedIn',
        value: 'linkedin.com/in/zaqiahtunnisa-azzahra',
        url: 'https://www.linkedin.com/in/zaqiahtunnisa-azzahra-a73184426?utm_source=share_via&utm_content=profile&utm_medium=member_android',
        icon: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`,
        copyable: false
    }
];

// ===== CONTACT LOGIC =====
(function() {
    'use strict';

    const grid = document.getElementById('contact-grid');
    const COPY_FEEDBACK_DURATION = 2000; // 2 detik

    // SVG Icons
    const copyIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
    const checkIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;

    // Render contact cards
    function render() {
        grid.innerHTML = contactData.map(item => {
            const isLink = item.key === 'linkedin';
            const valueHtml = isLink
                ? `<a href="${item.url}" target="_blank" rel="noopener noreferrer" class="contact-value-link contact-value">${item.value}</a>`
                : `<span class="contact-value">${item.value}</span>`;

            const copyBtnHtml = item.copyable
                ? `
                    <button class="contact-copy-btn" data-copy-value="${item.value}" aria-label="Salin ${item.label}" type="button">
                        ${copyIcon}
                    </button>
                `
                : '';

            return `
                <article class="contact-card">
                    <div class="contact-card-header">
                        <span class="contact-icon" aria-hidden="true">${item.icon}</span>
                        <span class="contact-label">${item.label}</span>
                    </div>
                    <div class="contact-value-wrapper">
                        ${valueHtml}
                        ${copyBtnHtml}
                    </div>
                </article>
            `;
        }).join('');
    }

    // Copy to clipboard with feedback
    async function handleCopy(btn, value) {
        if (btn.classList.contains('copied') || btn.disabled) return;

        try {
            await navigator.clipboard.writeText(value);
            showCopiedFeedback(btn);
        } catch (err) {
            // Fallback for older browsers / non-secure contexts
            fallbackCopy(value, btn);
        }
    }

    // Fallback copy method
    function fallbackCopy(text, btn) {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        try {
            document.execCommand('copy');
            showCopiedFeedback(btn);
        } catch (e) {
            console.error('Copy failed:', e);
        }
        document.body.removeChild(textarea);
    }

    // Show "Tersalin" feedback
    function showCopiedFeedback(btn) {
        btn.classList.add('copied');
        btn.disabled = true;
        btn.innerHTML = checkIcon;
        btn.setAttribute('aria-label', 'Tersalin');

        setTimeout(() => {
            btn.classList.remove('copied');
            btn.disabled = false;
            btn.innerHTML = copyIcon;
            btn.setAttribute('aria-label', `Salin ${btn.closest('.contact-card').querySelector('.contact-label').textContent}`);
        }, COPY_FEEDBACK_DURATION);
    }

    // Event delegation for copy buttons
    function setupEventListeners() {
        grid.addEventListener('click', e => {
            const btn = e.target.closest('.contact-copy-btn');
            if (btn) {
                const value = btn.dataset.copyValue;
                handleCopy(btn, value);
            }
        });
    }

    // Init
    function init() {
        render();
        setupEventListeners();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();