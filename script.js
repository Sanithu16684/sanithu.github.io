/* ==========================================================================
   SANITHU.DEV — INTERACTIVE ENGINEERING PORTFOLIO ENGINE
   Vanilla ES6+, Zero External JS Dependencies
   ========================================================================== */

(() => {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ----------------------------------------------------------------------
       UTILITIES
       ---------------------------------------------------------------------- */
    function escapeHtml(str) {
        if (typeof str !== 'string') return '';
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function sleep(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }

    /* ----------------------------------------------------------------------
       1. INTERACTIVE DEVELOPER TERMINAL
       ---------------------------------------------------------------------- */
    const TERMINAL_PROFILES = {
        profile: [
            { cmd: 'whoami', type: 'text', output: 'Sanithu Ruwanpathirana' },
            { cmd: 'role', type: 'text', output: 'Software Engineer' },
            {
                cmd: 'focus',
                type: 'list',
                output: [
                    'Full-Stack Development',
                    'Enterprise Applications',
                    'Backend Engineering',
                    'System Architecture',
                    'Cloud & DevOps',
                ],
            },
            { cmd: 'status', type: 'status', output: 'Building. Debugging. Improving.' },
        ],
        stack: [
            { cmd: 'cat stack/backend.txt', type: 'text', output: 'ASP.NET Core, C#, Entity Framework, Node.js, Express, Hibernate' },
            { cmd: 'cat stack/frontend.txt', type: 'text', output: 'React, TypeScript, JavaScript, Tailwind CSS, Bootstrap, Flutter' },
            { cmd: 'cat stack/data.txt', type: 'text', output: 'SQL Server, MySQL, MongoDB, Firebase' },
            { cmd: 'cat stack/infra.txt', type: 'status', output: 'AWS, Google Cloud Console, Networking, Hardware Diagnostics' },
        ],
        contact: [
            { cmd: 'echo $LOCATION', type: 'text', output: 'Piliyandala, Sri Lanka' },
            { cmd: 'echo $EMAIL', type: 'text', output: 'sanithuruwanpathirana0@gmail.com' },
            { cmd: 'echo $GITHUB', type: 'text', output: 'github.com/Sanithu16684' },
            { cmd: 'connect --status', type: 'status', output: 'Open for engineering roles & freelance collaborations.' },
        ],
    };

    const terminalOutput = document.getElementById('terminal-output');
    const terminalReplayBtn = document.getElementById('terminal-replay');
    const terminalTabBtns = document.querySelectorAll('.term-quick-cmd');
    let activeTerminalProfile = 'profile';
    let terminalRunToken = 0;

    function renderTerminalInstant(entries) {
        if (!terminalOutput) return;
        terminalOutput.innerHTML = '';

        entries.forEach((entry) => {
            const cmdRow = document.createElement('div');
            cmdRow.className = 'term-cmd-row';
            cmdRow.innerHTML = `<span class="term-prompt">$</span><span class="term-cmd">${escapeHtml(entry.cmd)}</span>`;
            terminalOutput.appendChild(cmdRow);

            appendTerminalOutput(entry);
        });

        appendIdlePrompt();
    }

    function appendTerminalOutput(entry) {
        if (entry.type === 'list' && Array.isArray(entry.output)) {
            const ul = document.createElement('ul');
            ul.className = 'term-output-list';
            entry.output.forEach((item) => {
                const li = document.createElement('li');
                li.textContent = item;
                ul.appendChild(li);
            });
            terminalOutput.appendChild(ul);
        } else {
            const div = document.createElement('div');
            div.className = entry.type === 'status' ? 'term-status-text' : 'term-output';
            div.textContent = entry.output;
            terminalOutput.appendChild(div);
        }
    }

    function appendIdlePrompt() {
        const idleRow = document.createElement('div');
        idleRow.className = 'term-cmd-row';
        idleRow.innerHTML = `<span class="term-prompt">$</span><span class="term-cursor" aria-hidden="true"></span>`;
        terminalOutput.appendChild(idleRow);
    }

    async function runTerminalSequence(profileKey) {
        if (!terminalOutput) return;
        const entries = TERMINAL_PROFILES[profileKey] || TERMINAL_PROFILES.profile;
        activeTerminalProfile = profileKey;

        if (prefersReducedMotion) {
            renderTerminalInstant(entries);
            return;
        }

        const currentToken = ++terminalRunToken;
        terminalOutput.innerHTML = '';

        for (const entry of entries) {
            if (currentToken !== terminalRunToken) return;

            const cmdRow = document.createElement('div');
            cmdRow.className = 'term-cmd-row';
            const promptSpan = document.createElement('span');
            promptSpan.className = 'term-prompt';
            promptSpan.textContent = '$';

            const cmdSpan = document.createElement('span');
            cmdSpan.className = 'term-cmd';

            const cursorSpan = document.createElement('span');
            cursorSpan.className = 'term-cursor';
            cursorSpan.setAttribute('aria-hidden', 'true');

            cmdRow.append(promptSpan, cmdSpan, cursorSpan);
            terminalOutput.appendChild(cmdRow);

            for (let i = 0; i < entry.cmd.length; i++) {
                if (currentToken !== terminalRunToken) return;
                cmdSpan.textContent += entry.cmd[i];
                await sleep(28);
            }

            await sleep(140);
            if (currentToken !== terminalRunToken) return;
            cursorSpan.remove();

            appendTerminalOutput(entry);
            await sleep(180);
        }

        if (currentToken !== terminalRunToken) return;
        appendIdlePrompt();
    }

    function initTerminal() {
        if (!terminalOutput) return;

        runTerminalSequence('profile');

        if (terminalReplayBtn) {
            terminalReplayBtn.addEventListener('click', () => {
                runTerminalSequence(activeTerminalProfile);
            });
        }

        terminalTabBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const key = btn.getAttribute('data-term-cmd');
                if (!key || !TERMINAL_PROFILES[key]) return;
                terminalTabBtns.forEach((b) => b.classList.remove('active'));
                btn.classList.add('active');
                runTerminalSequence(key);
            });
        });
    }

    /* ----------------------------------------------------------------------
       2. PROJECTS — STRUCTURED ENGINEERING CASE STUDIES
       (Strictly derived from existing portfolio content; zero fabricated claims)
       ---------------------------------------------------------------------- */
    const PROJECTS = [
        {
            id: 'medical-rep-system',
            title: 'Medical Representative Management System',
            organization: 'CIC Holdings PLC',
            category: 'Enterprise ASP.NET',
            filter: 'enterprise',
            award: null,
            image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            imageAlt: 'Medical Representative Management System at CIC Holdings PLC',
            excerpt: 'Web-based enterprise management platform built in ASP.NET and C# to streamline medical representatives’ field operations, event tracking, and daily activity reporting.',
            overview: 'A web-based enterprise management system developed at CIC Holdings PLC in ASP.NET and C# to organize and streamline field operations for medical representatives.',
            problem: 'Medical representatives needed a centralized digital workflow to coordinate daily field tasks, doctor visits, promotional events, sample distributions, and daily reporting without fragmented manual tracking.',
            solution: 'Built structured web modules in ASP.NET and C# backed by SQL Server, integrating an interactive event calendar and workflow screens for daily field operations and reporting.',
            contributions: [
                'Contributed to daily task creation workflows for field representatives.',
                'Implemented promotion event tracking integrated with an interactive event calendar.',
                'Built modules supporting doctor visit workflows, sample distribution tracking, and daily activity reporting.',
            ],
            functionality: [
                'Daily field task creation and management',
                'Interactive calendar for promotional events',
                'Doctor visit and sample distribution tracking',
                'Daily activity reporting backed by SQL Server',
            ],
            tech: ['ASP.NET', 'C#', 'SQL Server', 'Calendar API', 'Field Ops'],
        },
        {
            id: 'regulatory-management-system',
            title: 'Regulatory Management System',
            organization: 'CIC Holdings PLC',
            category: 'Compliance & Security',
            filter: 'enterprise',
            award: null,
            image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            imageAlt: 'Regulatory Management System at CIC Holdings PLC',
            excerpt: 'Enterprise regulatory management platform built with ASP.NET and C#, featuring role-based access control (RBAC) dashboards, user management, and real-time toast alerts.',
            overview: 'A web-based regulatory management platform developed at CIC Holdings PLC using ASP.NET and C# to support structured compliance access and administrative workflows.',
            problem: 'Regulatory data required strict role-specific visibility, clear user administration, and timely feedback inside the interface so different user groups only accessed authorized information.',
            solution: 'Engineered role-based access control (RBAC) dashboards alongside user management workflows and real-time JavaScript toast notification alerts.',
            contributions: [
                'Engineered role-based access control (RBAC) dashboards for role-specific information access.',
                'Implemented real-time JavaScript toast notification alerts for clear user feedback.',
                'Contributed to user management functionality and overall system usability enhancements.',
            ],
            functionality: [
                'Role-based access control (RBAC) dashboards',
                'User management administration module',
                'Real-time JavaScript toast notification alerts',
                'SQL-backed regulatory data management',
            ],
            tech: ['ASP.NET', 'C#', 'RBAC', 'JavaScript', 'SQL'],
        },
        {
            id: 'smart-retail-pos',
            title: 'Smart Retail POS',
            organization: 'Retail & Inventory',
            category: 'Full-Stack Application',
            filter: 'fullstack',
            award: null,
            image: 'https://images.unsplash.com/photo-1556742049-0a67c5574f73?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            imageAlt: 'Smart Retail POS Full-Stack Application',
            excerpt: 'Modern web-based retail management solution engineered with React, Tailwind CSS, and a Node.js/Express REST API for rapid checkout, live inventory updates, and sales reporting.',
            overview: 'A full-stack web-based Point of Sale and retail management application designed to streamline checkout workflows, inventory synchronization, and sales visibility.',
            problem: 'Retail checkout operations require a fast, uncluttered interface that keeps inventory counts accurate in real time while handling authentication and sales reporting.',
            solution: 'Engineered a React and Tailwind CSS frontend connected to a Node.js and Express REST backend to coordinate transactions, authentication, live inventory updates, and reporting.',
            contributions: [
                'Built the React frontend styled with Tailwind CSS for rapid checkout workflows.',
                'Developed the Node.js and Express REST API backend for live inventory updates, authentication, and sales reporting.',
                'Connected client checkout states seamlessly with backend inventory records.',
            ],
            functionality: [
                'Rapid checkout and transaction processing UI',
                'Live inventory updates via REST APIs',
                'User authentication',
                'Sales reporting module',
            ],
            tech: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'REST APIs'],
        },
        {
            id: 'warehouse-distance-tracker',
            title: 'Warehouse Distance Tracker',
            organization: 'Logistics Optimization',
            category: 'Logistics & Mapping',
            filter: 'fullstack',
            award: null,
            image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            imageAlt: 'Warehouse Distance Tracker Logistics System',
            excerpt: 'Logistics optimization system calculating precise distances between customer locations and Rocell warehouses using Google Maps API, Mapbox, React, Node.js, and MySQL.',
            overview: 'A web-based logistics optimization tool built to calculate accurate distances between customer delivery locations and Rocell warehouses to assist with routing and delivery cost estimation.',
            problem: 'Estimating delivery routes and transport costs between customer addresses and multiple warehouse locations required accurate, real-time distance calculation.',
            solution: 'Integrated Google Maps API and Mapbox into a React and Node.js application backed by MySQL to compute real-time warehouse-to-customer distance metrics.',
            contributions: [
                'Integrated Google Maps API and Mapbox for location mapping and distance calculation.',
                'Built the full-stack React, Node.js, and MySQL workflow to deliver real-time distance metrics.',
                'Structured output metrics to support delivery routing and cost estimation.',
            ],
            functionality: [
                'Real-time distance calculation between customer locations and Rocell warehouses',
                'Google Maps API and Mapbox integration',
                'MySQL-backed location and logistics records',
                'Delivery routing and cost estimation support',
            ],
            tech: ['React', 'Node.js', 'MySQL', 'Google Maps API', 'Mapbox'],
        },
        {
            id: 'gamevault',
            title: 'GameVault — Online Game Store',
            organization: 'Digital Distribution',
            category: 'E-Commerce Platform',
            filter: 'fullstack',
            award: null,
            image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            imageAlt: 'GameVault Online Game Store Platform',
            excerpt: 'End-to-end digital game distribution platform engineered with Java, Hibernate ORM, MySQL, and PayHere payment gateway integration.',
            overview: 'An interactive digital game distribution and e-commerce web platform developed end-to-end with Java, Hibernate, and MySQL.',
            problem: 'Building a reliable digital storefront requires structured software specifications, clean relational data persistence, and secure online checkout integration.',
            solution: 'Implemented an MVC backend architecture in Java with Hibernate ORM and MySQL, integrated with the PayHere payment gateway for secure digital purchases.',
            contributions: [
                'Handled complete end-to-end development starting from detailed software specifications.',
                'Implemented backend architecture using Java, Hibernate ORM, and MySQL.',
                'Integrated the PayHere payment gateway to support secure online transactions.',
            ],
            functionality: [
                'Digital game catalog and storefront',
                'Java MVC architecture with Hibernate ORM persistence',
                'PayHere payment gateway integration',
                'MySQL relational database layer',
            ],
            tech: ['Java', 'Hibernate', 'PayHere Gateway', 'MySQL', 'MVC'],
        },
        {
            id: 'locallink',
            title: 'LocalLink — Service Management',
            organization: 'Sona PHP Web Hackathon (2023)',
            category: 'Hackathon Solution',
            filter: 'hackathon',
            award: '1st Place',
            image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            imageAlt: 'LocalLink Service Management Platform — 1st Place Sona PHP Web Hackathon',
            excerpt: 'First-place award-winning distance-based service management platform built with PHP, MySQL, and JavaScript to connect customers with nearby service providers.',
            overview: 'An award-winning distance service management web platform built during the Java Institute Sona PHP Web Hackathon (2023), winning 1st Place.',
            problem: 'Customers needed a quick, dependable way to locate and dispatch nearby service providers based on proximity.',
            solution: 'Engineered a PHP, MySQL, and JavaScript platform with distance calculation and automated dispatching to match customers with proximate providers.',
            contributions: [
                'Engineered core PHP and MySQL backend handling under hackathon time constraints.',
                'Implemented proximity-based distance calculation and automated dispatching workflows.',
                'Led technical problem-solving and delivery to secure 1st Place.',
            ],
            functionality: [
                'Distance-based matching between customers and service providers',
                'Automated service dispatching workflow',
                'PHP and MySQL relational backend',
            ],
            tech: ['PHP', 'MySQL', 'JavaScript', 'Web Dev', '1st Place'],
        },
        {
            id: 'spider-wick',
            title: 'Spider Wick — Spider Robot',
            organization: 'IoT Hackathon (2025)',
            category: 'IoT & Robotics',
            filter: 'hackathon',
            award: '2nd Place',
            image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            imageAlt: 'Spider Wick Biomimetic Spider Robot — 2nd Place IoT Hackathon',
            excerpt: 'Second-place award-winning biomimetic spider robot blending embedded microcontrollers, sensor networking, wireless telemetry, and multi-legged robotics coordination.',
            overview: 'A biomimetic multi-legged spider robot engineered at the Java Institute IoT Hackathon (2025), earning 2nd Place.',
            problem: 'Coordinating multi-legged robotic movement alongside wireless telemetry and sensor feedback requires tight integration between hardware electronics and embedded control logic.',
            solution: 'Combined embedded microcontrollers, sensor networking, and wireless telemetry to achieve real-time multi-legged robotics coordination.',
            contributions: [
                'Engineered embedded microcontroller control and hardware integration.',
                'Implemented sensor networking and wireless telemetry communication.',
                'Coordinated multi-legged movement and hardware troubleshooting to win 2nd Place.',
            ],
            functionality: [
                'Multi-legged biomimetic robotic locomotion',
                'Embedded microcontroller coordination',
                'Sensor networking and wireless telemetry',
            ],
            tech: ['IoT', 'Robotics', 'Microcontrollers', 'Hardware', '2nd Place'],
        },
    ];

    const projectsGrid = document.getElementById('projects-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectModal = document.getElementById('project-modal');
    const modalTitle = document.getElementById('modal-project-title');
    const modalKicker = document.getElementById('modal-project-kicker');
    const modalBody = document.getElementById('modal-project-body');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    let lastFocusedTrigger = null;

    function renderProjects() {
        if (!projectsGrid) return;
        projectsGrid.innerHTML = '';

        PROJECTS.forEach((project) => {
            const card = document.createElement('article');
            card.className = 'project-card reveal is-visible';
            card.setAttribute('data-category', project.filter);

            const awardBadge = project.award
                ? `<span class="project-award-pill"><i class="fas fa-trophy" aria-hidden="true"></i> ${escapeHtml(project.award)}</span>`
                : '';

            const techTags = project.tech
                .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
                .join('');

            card.innerHTML = `
                <div class="project-media">
                    <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt)}" loading="lazy">
                    <div class="project-media-badges">
                        <span class="project-category-pill">${escapeHtml(project.category)}</span>
                        ${awardBadge}
                    </div>
                </div>
                <div class="project-body">
                    <div class="project-org">
                        <i class="fas fa-terminal" aria-hidden="true"></i>
                        <span>${escapeHtml(project.organization)}</span>
                    </div>
                    <h3 class="project-title">${escapeHtml(project.title)}</h3>
                    <p class="project-excerpt">${escapeHtml(project.excerpt)}</p>
                    <div class="project-stack">${techTags}</div>
                    <div class="project-footer">
                        <button type="button" class="project-details-btn" data-project-id="${escapeHtml(project.id)}">
                            <span>View Case Study</span>
                            <i class="fas fa-arrow-right" aria-hidden="true"></i>
                        </button>
                    </div>
                </div>
            `;

            projectsGrid.appendChild(card);
        });

        projectsGrid.addEventListener('click', (event) => {
            const trigger = event.target.closest('.project-details-btn');
            if (!trigger) return;
            const id = trigger.getAttribute('data-project-id');
            const selected = PROJECTS.find((p) => p.id === id);
            if (selected) {
                lastFocusedTrigger = trigger;
                openProjectModal(selected);
            }
        });
    }

    function initProjectFilters() {
        if (!filterButtons.length || !projectsGrid) return;

        filterButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                const filter = btn.getAttribute('data-filter');

                filterButtons.forEach((b) => {
                    b.classList.remove('active');
                    b.setAttribute('aria-selected', 'false');
                });
                btn.classList.add('active');
                btn.setAttribute('aria-selected', 'true');

                const cards = projectsGrid.querySelectorAll('.project-card');
                cards.forEach((card) => {
                    const cat = card.getAttribute('data-category');
                    const match = filter === 'all' || cat === filter;
                    card.classList.toggle('is-hidden', !match);
                });
            });
        });
    }

    function openProjectModal(project) {
        if (!projectModal || !modalTitle || !modalKicker || !modalBody) return;

        modalKicker.textContent = `${project.category} · ${project.organization}${project.award ? ` · ${project.award}` : ''}`;
        modalTitle.textContent = project.title;

        const contributionsHtml = project.contributions
            .map((item) => `<li>${escapeHtml(item)}</li>`)
            .join('');

        const functionalityHtml = project.functionality
            .map((item) => `<li>${escapeHtml(item)}</li>`)
            .join('');

        const techHtml = project.tech
            .map((t) => `<span class="tag tag-accent">${escapeHtml(t)}</span>`)
            .join('');

        modalBody.innerHTML = `
            <div class="modal-banner">
                <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt)}">
            </div>

            <div class="modal-panel">
                <div class="modal-panel-title">Project Overview</div>
                <p>${escapeHtml(project.overview)}</p>
            </div>

            <div class="modal-grid">
                <div class="modal-panel">
                    <div class="modal-panel-title">Problem Context</div>
                    <p>${escapeHtml(project.problem)}</p>
                </div>
                <div class="modal-panel">
                    <div class="modal-panel-title">Solution Implemented</div>
                    <p>${escapeHtml(project.solution)}</p>
                </div>
            </div>

            <div class="modal-grid">
                <div class="modal-panel">
                    <div class="modal-panel-title">Engineering Contributions</div>
                    <ul class="modal-list">${contributionsHtml}</ul>
                </div>
                <div class="modal-panel">
                    <div class="modal-panel-title">Key Functionality</div>
                    <ul class="modal-list">${functionalityHtml}</ul>
                </div>
            </div>

            <div class="modal-panel">
                <div class="modal-panel-title">Technologies Used</div>
                <div class="project-stack" style="margin-bottom: 0;">${techHtml}</div>
            </div>
        `;

        projectModal.classList.add('is-open');
        projectModal.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');

        if (modalCloseBtn) {
            modalCloseBtn.focus();
        }
    }

    function closeProjectModal() {
        if (!projectModal || !projectModal.classList.contains('is-open')) return;
        projectModal.classList.remove('is-open');
        projectModal.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');

        if (lastFocusedTrigger) {
            lastFocusedTrigger.focus();
            lastFocusedTrigger = null;
        }
    }

    function initModalEvents() {
        if (!projectModal) return;

        if (modalCloseBtn) {
            modalCloseBtn.addEventListener('click', closeProjectModal);
        }

        projectModal.addEventListener('click', (event) => {
            if (event.target === projectModal) {
                closeProjectModal();
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') {
                closeProjectModal();
                closeMobileMenu();
            }
        });
    }

    /* ----------------------------------------------------------------------
       3. NAVIGATION, ACTIVE SECTION & SCROLL PROGRESS
       ---------------------------------------------------------------------- */
    const siteHeader = document.getElementById('site-header');
    const progressBar = document.getElementById('scroll-progress');
    const menuToggle = document.getElementById('mobile-menu');
    const navMenu = document.getElementById('primary-nav');
    const navLinks = document.querySelectorAll('.nav-link');

    function closeMobileMenu() {
        if (!menuToggle || !navMenu) return;
        menuToggle.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('is-open');
        document.body.classList.remove('menu-open');
    }

    function initNavigation() {
        if (menuToggle && navMenu) {
            menuToggle.addEventListener('click', () => {
                const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
                menuToggle.setAttribute('aria-expanded', String(!isOpen));
                navMenu.classList.toggle('is-open', !isOpen);
                document.body.classList.toggle('menu-open', !isOpen);
            });
        }

        navLinks.forEach((link) => {
            link.addEventListener('click', () => {
                closeMobileMenu();
            });
        });

        // Scroll progress & sticky header shadow
        let scrollTicking = false;
        function onScroll() {
            if (scrollTicking) return;
            scrollTicking = true;
            window.requestAnimationFrame(() => {
                const scrollTop = window.scrollY;
                const docHeight = document.documentElement.scrollHeight - window.innerHeight;
                const progress = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

                if (progressBar) {
                    progressBar.style.width = `${progress}%`;
                }
                if (siteHeader) {
                    siteHeader.classList.toggle('scrolled', scrollTop > 20);
                }
                scrollTicking = false;
            });
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        // Active section tracking
        const trackedSections = document.querySelectorAll('main section[id]');
        if ('IntersectionObserver' in window && trackedSections.length) {
            const sectionObserver = new IntersectionObserver(
                (entries) => {
                    entries.forEach((entry) => {
                        if (!entry.isIntersecting) return;
                        const id = entry.target.getAttribute('id');
                        navLinks.forEach((link) => {
                            const href = link.getAttribute('href');
                            link.classList.toggle('active', href === `#${id}`);
                        });
                    });
                },
                { rootMargin: '-30% 0px -55% 0px', threshold: 0.01 }
            );

            trackedSections.forEach((section) => sectionObserver.observe(section));
        }
    }

    /* ----------------------------------------------------------------------
       4. SUBTLE SECTION REVEAL ANIMATIONS
       ---------------------------------------------------------------------- */
    function initRevealAnimations() {
        const revealElements = document.querySelectorAll('.reveal');
        if (!revealElements.length) return;

        if (prefersReducedMotion || !('IntersectionObserver' in window)) {
            revealElements.forEach((el) => el.classList.add('is-visible'));
            return;
        }

        const revealObserver = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { rootMargin: '0px 0px -60px 0px', threshold: 0.08 }
        );

        revealElements.forEach((el) => revealObserver.observe(el));
    }

    /* ----------------------------------------------------------------------
       5. OPTIONAL SUBTLE DESKTOP CURSOR GLOW
       ---------------------------------------------------------------------- */
    function initDesktopCursorGlow() {
        const cursorGlow = document.getElementById('cursor-glow');
        if (!cursorGlow || prefersReducedMotion) return;
        if (!window.matchMedia('(pointer: fine)').matches) return;

        let rafId = null;
        let mouseX = 0;
        let mouseY = 0;

        document.addEventListener(
            'mousemove',
            (e) => {
                mouseX = e.clientX;
                mouseY = e.clientY;
                cursorGlow.style.opacity = '1';

                if (!rafId) {
                    rafId = window.requestAnimationFrame(() => {
                        cursorGlow.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
                        rafId = null;
                    });
                }
            },
            { passive: true }
        );

        document.addEventListener('mouseleave', () => {
            cursorGlow.style.opacity = '0';
        });
    }

    /* ----------------------------------------------------------------------
       6. DYNAMIC AMBIENT NETWORK CANVAS (LIGHTWEIGHT 2D, 60FPS)
       ---------------------------------------------------------------------- */
    function initAmbientCanvas() {
        const canvas = document.getElementById('ambient-canvas');
        if (!canvas || prefersReducedMotion) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let nodes = [];
        let animId = null;
        const pointer = { x: -9999, y: -9999, active: false };

        function resize() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const count = width < 768 ? 26 : 52;
            nodes = Array.from({ length: count }, (_, idx) => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.42,
                vy: (Math.random() - 0.5) * 0.42,
                r: Math.random() * 1.6 + 1.1,
                cyan: idx % 4 === 0,
            }));
        }

        function draw() {
            if (document.hidden) {
                animId = window.requestAnimationFrame(draw);
                return;
            }

            ctx.clearRect(0, 0, width, height);
            const maxDist = width < 768 ? 110 : 145;

            for (let i = 0; i < nodes.length; i++) {
                const n = nodes[i];
                n.x += n.vx;
                n.y += n.vy;

                if (n.x < 0 || n.x > width) n.vx *= -1;
                if (n.y < 0 || n.y > height) n.vy *= -1;

                if (pointer.active) {
                    const dx = pointer.x - n.x;
                    const dy = pointer.y - n.y;
                    const dist = Math.hypot(dx, dy);
                    if (dist > 0 && dist < 170) {
                        const force = (1 - dist / 170) * 0.018;
                        n.x -= dx * force;
                        n.y -= dy * force;
                    }
                }

                ctx.beginPath();
                ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
                ctx.fillStyle = n.cyan ? 'rgba(54, 197, 240, 0.55)' : 'rgba(72, 217, 154, 0.55)';
                ctx.fill();

                for (let j = i + 1; j < nodes.length; j++) {
                    const m = nodes[j];
                    const d = Math.hypot(n.x - m.x, n.y - m.y);
                    if (d < maxDist) {
                        const alpha = (1 - d / maxDist) * 0.18;
                        ctx.beginPath();
                        ctx.moveTo(n.x, n.y);
                        ctx.lineTo(m.x, m.y);
                        ctx.strokeStyle = n.cyan || m.cyan
                            ? `rgba(54, 197, 240, ${alpha.toFixed(3)})`
                            : `rgba(72, 217, 154, ${alpha.toFixed(3)})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }

                if (pointer.active) {
                    const dp = Math.hypot(n.x - pointer.x, n.y - pointer.y);
                    if (dp < 165) {
                        const alpha = (1 - dp / 165) * 0.28;
                        ctx.beginPath();
                        ctx.moveTo(n.x, n.y);
                        ctx.lineTo(pointer.x, pointer.y);
                        ctx.strokeStyle = `rgba(72, 217, 154, ${alpha.toFixed(3)})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }
            }

            animId = window.requestAnimationFrame(draw);
        }

        resize();
        draw();

        let resizeTimer = null;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimer);
            resizeTimer = setTimeout(resize, 150);
        });

        if (window.matchMedia('(pointer: fine)').matches) {
            window.addEventListener(
                'mousemove',
                (e) => {
                    pointer.x = e.clientX;
                    pointer.y = e.clientY;
                    pointer.active = true;
                },
                { passive: true }
            );
            document.addEventListener('mouseleave', () => {
                pointer.active = false;
            });
        }

        window.addEventListener('beforeunload', () => {
            if (animId) cancelAnimationFrame(animId);
        });
    }

    /* ----------------------------------------------------------------------
       7. INTERACTIVE HOVER PHYSICS: SPOTLIGHT, 3D TILT & MAGNETIC CTAS
       ---------------------------------------------------------------------- */
    function initInteractivePhysics() {
        if (prefersReducedMotion || !window.matchMedia('(pointer: fine)').matches) return;

        // Cursor-tracking spotlight on cards
        const spotlightSelector =
            '.exp-card, .principle-card, .project-card, .lab-panel, .skill-card, .award-card, .edu-card, .contact-card, .about-profile-card';

        document.addEventListener(
            'mousemove',
            (e) => {
                const card = e.target.closest(spotlightSelector);
                if (!card) return;
                const rect = card.getBoundingClientRect();
                card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
                card.style.setProperty('--my', `${e.clientY - rect.top}px`);
            },
            { passive: true }
        );

        // Subtle 3D tilt on hero terminal
        document.querySelectorAll('.tilt-card').forEach((el) => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                const rotateX = (-y * 6).toFixed(2);
                const rotateY = (x * 7).toFixed(2);
                el.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
            });

            el.addEventListener('mouseleave', () => {
                el.style.transform = 'rotateX(0deg) rotateY(0deg) translateZ(0)';
            });
        });

        // Magnetic CTA buttons
        document.querySelectorAll('.magnetic').forEach((btn) => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const dx = (e.clientX - rect.left - rect.width / 2) * 0.16;
                const dy = (e.clientY - rect.top - rect.height / 2) * 0.2;
                btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = '';
            });
        });
    }

    /* ----------------------------------------------------------------------
       8. GITHUB PUBLIC ACTIVITY INTEGRATION (REAL API, GRACEFUL FALLBACK)
       ---------------------------------------------------------------------- */
    async function initGitHubActivity() {
        const username = 'Sanithu16684';
        const statsEl = document.getElementById('gh-stats');
        const reposContainer = document.getElementById('gh-repos-container');
        const bioEl = document.getElementById('gh-bio');

        if (!statsEl || !reposContainer) return;

        function renderFallback() {
            statsEl.innerHTML = '';
            reposContainer.innerHTML = `
                <div class="gh-fallback-box">
                    <span>Explore public repositories, commits, and code directly on GitHub.</span>
                    <a href="https://github.com/${username}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
                        <span>Open github.com/${username}</span>
                        <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
                    </a>
                </div>
            `;
        }

        try {
            const [profileRes, reposRes] = await Promise.all([
                fetch(`https://api.github.com/users/${username}`, {
                    headers: { Accept: 'application/vnd.github+json' },
                }),
                fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`, {
                    headers: { Accept: 'application/vnd.github+json' },
                }),
            ]);

            if (!profileRes.ok || !reposRes.ok) {
                renderFallback();
                return;
            }

            const profile = await profileRes.json();
            const repos = await reposRes.json();

            if (bioEl && profile.bio) {
                bioEl.textContent = profile.bio;
            }

            const statItems = [];
            if (typeof profile.public_repos === 'number') {
                statItems.push(`<span class="gh-stat-pill">Public Repos: <strong>${profile.public_repos}</strong></span>`);
            }
            if (typeof profile.followers === 'number') {
                statItems.push(`<span class="gh-stat-pill">Followers: <strong>${profile.followers}</strong></span>`);
            }
            if (typeof profile.following === 'number') {
                statItems.push(`<span class="gh-stat-pill">Following: <strong>${profile.following}</strong></span>`);
            }
            statsEl.innerHTML = statItems.join('');

            if (!Array.isArray(repos) || repos.length === 0) {
                renderFallback();
                return;
            }

            const grid = document.createElement('div');
            grid.className = 'github-repos-grid';

            repos.forEach((repo) => {
                const updatedDate = repo.updated_at
                    ? new Date(repo.updated_at).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
                    : '';

                const card = document.createElement('a');
                card.className = 'gh-repo-card';
                card.href = repo.html_url;
                card.target = '_blank';
                card.rel = 'noopener noreferrer';

                const languageHtml = repo.language
                    ? `<span><i class="fas fa-code" aria-hidden="true"></i> ${escapeHtml(repo.language)}</span>`
                    : '';

                const starsHtml = typeof repo.stargazers_count === 'number'
                    ? `<span><i class="far fa-star" aria-hidden="true"></i> ${repo.stargazers_count}</span>`
                    : '';

                const updatedHtml = updatedDate
                    ? `<span>Updated ${escapeHtml(updatedDate)}</span>`
                    : '';

                card.innerHTML = `
                    <div class="gh-repo-name">
                        <span>${escapeHtml(repo.name)}</span>
                        <i class="fas fa-arrow-up-right-from-square" aria-hidden="true"></i>
                    </div>
                    <p class="gh-repo-desc">${escapeHtml(repo.description || 'Public repository on GitHub.')}</p>
                    <div class="gh-repo-meta">
                        ${languageHtml}
                        ${starsHtml}
                        ${updatedHtml}
                    </div>
                `;

                grid.appendChild(card);
            });

            reposContainer.innerHTML = '';
            reposContainer.appendChild(grid);
        } catch (_err) {
            renderFallback();
        }
    }

    /* ----------------------------------------------------------------------
       BOOTSTRAP
       ---------------------------------------------------------------------- */
    document.addEventListener('DOMContentLoaded', () => {
        renderProjects();
        initProjectFilters();
        initModalEvents();
        initNavigation();
        initRevealAnimations();
        initTerminal();
        initDesktopCursorGlow();
        initAmbientCanvas();
        initInteractivePhysics();
        initGitHubActivity();
    });
})();
