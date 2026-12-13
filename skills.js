// ===== SKILLS DATA =====
const skillsData = {
    hardSkills: [
        {
            id: 'cs',
            title: 'Customer Service',
            description: 'Mampu berkomunikasi dengan pelanggan secara ramah dan profesional, memberikan informasi, memahami kebutuhan pelanggan, serta membantu menangani keluhan untuk menciptakan pelayanan yang baik.',
            tools: ['Canva', 'Zoom', 'Trello', 'Google Docs', 'Google Sheets', 'Google Slides', 'Google Calendar', 'Google Meet']
        },
        {
            id: 'eo',
            title: 'Event Organizer',
            description: 'Memiliki kemampuan dalam merencanakan kegiatan, menyusun konsep dan rundown acara, mempersiapkan kebutuhan kegiatan, serta melakukan koordinasi dengan tim agar acara berjalan lancar.',
            tools: ['Trello', 'Monday', 'Google Docs', 'Google Sheets', 'Google Slides', 'Google Calendar', 'Google Meet', 'Canva']
        },
        {
            id: 'admin',
            title: 'Administrasi Perkantoran',
            description: 'Mampu mengelola dokumen, menyusun dan menata arsip, melakukan pencatatan administrasi, serta mengatur kebutuhan surat-menyurat dan agenda kegiatan.',
            tools: ['Microsoft Word', 'Microsoft Excel', 'Microsoft PowerPoint', 'Google Docs', 'Google Sheets', 'Google Slides', 'Google Calendar', 'Google Meet']
        },
        {
            id: 'dm',
            title: 'Digital Marketing',
            description: 'Memahami pembuatan konten promosi, pengelolaan media sosial, perencanaan pemasaran digital, serta penggunaan Meta Ads.',
            tools: ['Canva', 'Google Looker Studio']
        },
        {
            id: 'comm',
            title: 'Korespondensi & Komunikasi Bisnis',
            description: 'Memahami pengelolaan surat masuk dan keluar, pencatatan buku agenda, serta tata cara berkomunikasi melalui telepon secara profesional.',
            tools: ['Microsoft Word', 'Microsoft Excel', 'Microsoft PowerPoint', 'Google Docs', 'Google Sheets', 'Google Slides', 'Google Calendar', 'Google Meet']
        },
        {
            id: 'logistics',
            title: 'Manajemen Logistik',
            description: 'Mampu melakukan pendataan persediaan, mencatat barang masuk dan keluar, memantau stok, serta menyusun laporan inventaris.',
            tools: ['Microsoft Excel', 'Google Sheets', 'Trello']
        },
        {
            id: 'office-tech',
            title: 'Teknologi Perkantoran',
            description: 'Mampu mengoperasikan peralatan kantor seperti printer, scanner, dan telepon kantor.',
            tools: ['Microsoft Word', 'Microsoft Excel', 'Microsoft PowerPoint', 'Google Docs', 'Google Sheets', 'Google Slides', 'Google Calendar', 'Google Meet']
        }
    ],
    softwareCategories: {
        'Microsoft Office': ['Microsoft Word', 'Microsoft Excel', 'Microsoft PowerPoint'],
        'Google Workspace': ['Google Docs', 'Google Sheets', 'Google Slides', 'Google Calendar', 'Google Meet'],
        'Aplikasi Digital': ['Canva', 'Trello', 'Zoom', 'Monday', 'Google Looker Studio']
    }
};

// ===== SKILLS LOGIC =====
(function() {
    'use strict';

    const accordionContainer = document.getElementById('skills-accordion');
    const toolsContainer = document.getElementById('skills-tools');
    let activeSkillId = 'cs'; // default: Customer Service

    // Build a flat list of all tools for rendering
    const allTools = [];
    for (const [category, tools] of Object.entries(skillsData.softwareCategories)) {
        tools.forEach(tool => allTools.push({ name: tool, category }));
    }

    // Create tool chip element
    function createToolChip(toolName) {
        const chip = document.createElement('span');
        chip.className = 'tool-chip';
        chip.textContent = toolName;
        chip.dataset.tool = toolName;
        return chip;
    }

    // Render tools panel
    function renderToolsPanel() {
        let html = '';
        for (const [category, tools] of Object.entries(skillsData.softwareCategories)) {
            const chipsHtml = tools.map(tool => 
                `<span class="tool-chip" data-tool="${tool}">${tool}</span>`
            ).join('');
            html += `
                <div class="tools-category">
                    <div class="tools-category-label">${category}</div>
                    <div class="tools-list">${chipsHtml}</div>
                </div>
            `;
        }
        toolsContainer.innerHTML = html;
    }

    // Render accordion items
    function renderAccordion() {
        const html = skillsData.hardSkills.map(skill => `
            <article class="accordion-item ${skill.id === activeSkillId ? 'active' : ''}" data-skill-id="${skill.id}">
                <button class="accordion-header" aria-expanded="${skill.id === activeSkillId}" aria-controls="content-${skill.id}">
                    ${skill.title}
                    <span class="accordion-icon" aria-hidden="true">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>
                    </span>
                </button>
                <div class="accordion-content" id="content-${skill.id}" role="region">
                    <div class="accordion-body">${skill.description}</div>
                </div>
            </article>
        `).join('');
        accordionContainer.innerHTML = html;
    }

    // Update tool highlights based on active skill
    function updateToolHighlights(skillId) {
        const skill = skillsData.hardSkills.find(s => s.id === skillId);
        if (!skill) return;

        const relevantTools = new Set(skill.tools);

        document.querySelectorAll('.tool-chip').forEach(chip => {
            const toolName = chip.dataset.tool;
            chip.classList.remove('highlighted', 'dimmed');
            
            if (relevantTools.has(toolName)) {
                chip.classList.add('highlighted');
            } else {
                chip.classList.add('dimmed');
            }
        });
    }

    // Toggle accordion item
    function toggleAccordion(skillId) {
        const items = accordionContainer.querySelectorAll('.accordion-item');
        
        items.forEach(item => {
            const header = item.querySelector('.accordion-header');
            const content = item.querySelector('.accordion-content');
            const isActive = item.dataset.skillId === skillId;
            
            if (isActive) {
                item.classList.add('active');
                header.setAttribute('aria-expanded', 'true');
                content.style.maxHeight = content.scrollHeight + 'px';
            } else {
                item.classList.remove('active');
                header.setAttribute('aria-expanded', 'false');
                content.style.maxHeight = '0';
            }
        });

        activeSkillId = skillId;
        updateToolHighlights(skillId);
    }

    // Setup event listeners
    function setupEventListeners() {
        // Accordion header clicks
        accordionContainer.addEventListener('click', e => {
            const header = e.target.closest('.accordion-header');
            if (header) {
                const item = header.closest('.accordion-item');
                const skillId = item.dataset.skillId;
                toggleAccordion(skillId);
            }
        });

        // Keyboard navigation
        accordionContainer.addEventListener('keydown', e => {
            const headers = Array.from(accordionContainer.querySelectorAll('.accordion-header'));
            const currentIndex = headers.findIndex(h => h === document.activeElement);
            
            if (currentIndex === -1) return;

            let nextIndex = currentIndex;
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                nextIndex = (currentIndex + 1) % headers.length;
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                nextIndex = (currentIndex - 1 + headers.length) % headers.length;
            } else if (e.key === 'Home') {
                e.preventDefault();
                nextIndex = 0;
            } else if (e.key === 'End') {
                e.preventDefault();
                nextIndex = headers.length - 1;
            } else if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                headers[currentIndex].click();
                return;
            } else if (e.key === 'Escape') {
                // Collapse all - but keep first open per requirement
                headers[0].focus();
                return;
            }

            if (nextIndex !== currentIndex) {
                headers[nextIndex].focus();
            }
        });
    }

    // Init
    function init() {
        renderAccordion();
        renderToolsPanel();
        updateToolHighlights(activeSkillId);
        setupEventListeners();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();