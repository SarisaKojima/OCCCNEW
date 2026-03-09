// --- START: Main Script Logic ---
document.addEventListener('DOMContentLoaded', function () {

    // ==========================================================
    // --- COMMON LOGIC (สำหรับทุกหน้า) ---
    // ==========================================================

    // --- Common Function: Language Translation ---
    function translatePage(lang) {
        document.querySelectorAll('[data-lang-key]').forEach(el => {
            const key = el.getAttribute('data-lang-key');
            // Assuming 'translations' is defined in translations.js
            const translationSection = translations[lang];
            if (translationSection && translationSection[key]) {
                el.innerHTML = translationSection[key];
                if (lang === 'th') {
                    el.classList.add('font-thai');
                } else {
                    el.classList.remove('font-thai');
                }
            }
        });
        const allEnBtns = document.querySelectorAll('#lang-en, #lang-en-mobile');
        const allThBtns = document.querySelectorAll('#lang-th, #lang-th-mobile');
        if (lang === 'th') {
            allThBtns.forEach(btn => btn.classList.add('lang-btn-active'));
            allEnBtns.forEach(btn => btn.classList.remove('lang-btn-active'));
        } else {
            allEnBtns.forEach(btn => btn.classList.add('lang-btn-active'));
            allThBtns.forEach(btn => btn.classList.remove('lang-btn-active'));
        }
    }
    
    // --- Common Logic: Language Switcher ---
    const langEnBtn = document.getElementById('lang-en');
    const langThBtn = document.getElementById('lang-th');
    const langEnMobileBtn = document.getElementById('lang-en-mobile');
    const langThMobileBtn = document.getElementById('lang-th-mobile');
    if(langEnBtn) langEnBtn.addEventListener('click', () => { localStorage.setItem('language', 'en'); translatePage('en'); });
    if(langThBtn) langThBtn.addEventListener('click', () => { localStorage.setItem('language', 'th'); translatePage('th'); });
    if(langEnMobileBtn) langEnMobileBtn.addEventListener('click', () => { localStorage.setItem('language', 'en'); translatePage('en'); });
    if(langThMobileBtn) langThMobileBtn.addEventListener('click', () => { localStorage.setItem('language', 'th'); translatePage('th'); });
    
    const savedLang = localStorage.getItem('language') || 'en';
    translatePage(savedLang);

    // --- Common Logic: Desktop Dropdown Menu ---
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function (event) {
            event.preventDefault();
            event.stopPropagation();
            const dropdownMenu = this.nextElementSibling;
            const isAlreadyOpen = dropdownMenu.classList.contains('open');
            document.querySelectorAll('.dropdown-menu').forEach(menu => menu.classList.remove('open'));
            if (!isAlreadyOpen) {
                dropdownMenu.classList.add('open');
            }
        });
    });
    window.addEventListener('click', function (event) {
        if (!event.target.closest('.dropdown')) {
            document.querySelectorAll('.dropdown-menu').forEach(menu => menu.classList.remove('open'));
        }
    });

    // --- Common Logic: Mobile Hamburger Menu ---
    const hamburgerButton = document.getElementById('hamburger-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    const closeMenuButton = document.getElementById('close-menu-button');
    const mobileBookingTrigger = document.getElementById('mobile-booking-trigger');

    function openMenu() {
        if(mobileMenuOverlay) mobileMenuOverlay.classList.remove('opacity-0', 'pointer-events-none');
        if(mobileMenu) mobileMenu.classList.remove('translate-x-full');
        const fabContainer = document.getElementById('fab-container');
        if (fabContainer) fabContainer.classList.add('hidden');
        if (mobileBookingTrigger) mobileBookingTrigger.classList.add('hidden');
        const header = document.querySelector('header');
        if (header) header.classList.add('header-menu-open');
    }

    function closeMenu() {
        if(mobileMenuOverlay) mobileMenuOverlay.classList.add('opacity-0', 'pointer-events-none');
        if(mobileMenu) mobileMenu.classList.add('translate-x-full');
        const fabContainer = document.getElementById('fab-container');
        if (fabContainer) fabContainer.classList.remove('hidden');
        if (mobileBookingTrigger) mobileBookingTrigger.classList.remove('hidden');
          const header = document.querySelector('header');
    if (header) header.classList.remove('header-menu-open');
    }

    if (hamburgerButton) hamburgerButton.addEventListener('click', openMenu);
    if (closeMenuButton) closeMenuButton.addEventListener('click', closeMenu);
    if (mobileMenuOverlay) mobileMenuOverlay.addEventListener('click', closeMenu);

    if (mobileMenu) {
        mobileMenu.querySelectorAll('a').forEach(link => {
            if (!link.classList.contains('accordion-toggle-button')) {
                if (!link.classList.contains('service-header-nav') && !link.classList.contains('venue-header-nav')) { 
                    link.addEventListener('click', closeMenu);
                }
            }
        });
    }

    // --- Common Logic: Mobile Menu Accordion ---
    const accordionToggles = [
        { button: document.getElementById('mobile-about-us-toggle'), submenu: document.getElementById('mobile-about-us-submenu'), arrow: document.getElementById('mobile-about-us-arrow') },
        { button: document.getElementById('mobile-experience-toggle'), submenu: document.getElementById('mobile-experience-submenu'), arrow: document.getElementById('mobile-experience-arrow') },
        { button: document.getElementById('mobile-reservation-toggle'), submenu: document.getElementById('mobile-reservation-submenu'), arrow: document.getElementById('mobile-reservation-arrow') },
        { button: document.getElementById('mobile-service-toggle'), submenu: document.getElementById('mobile-service-submenu'), arrow: document.getElementById('mobile-service-arrow') },
        { button: document.getElementById('mobile-venue-toggle'), submenu: document.getElementById('mobile-venue-submenu'), arrow: document.getElementById('mobile-venue-arrow') }
    ];
    accordionToggles.forEach(accordion => {
        if (accordion.button && accordion.submenu) {
            accordion.button.addEventListener('click', (e) => {
                e.preventDefault();
                const isCurrentlyOpen = accordion.submenu.classList.contains('open');
                accordionToggles.forEach(otherAccordion => {
                    if (otherAccordion !== accordion && otherAccordion.submenu) {
                        otherAccordion.submenu.classList.remove('open');
                        if (otherAccordion.arrow) otherAccordion.arrow.classList.remove('rotate-180');
                    }
                });
                if(isCurrentlyOpen) {
                    accordion.submenu.classList.remove('open');
                    if (accordion.arrow) accordion.arrow.classList.remove('rotate-180');
                } else {
                    accordion.submenu.classList.add('open');
                    if (accordion.arrow) accordion.arrow.classList.add('rotate-180');
                }
            });
        }
    });

    // --- Common Logic: Floating Action Button (FAB) Menu ---
    const fabContainer = document.getElementById('fab-container');
    if (fabContainer) {
        const fabBtn = document.getElementById('fab-btn');
        const fabIcon = document.getElementById('fab-icon');
        
        const level1Container = document.getElementById('fab-items-container');
        const aboutUsSubmenuContainer = document.getElementById('fab-about-us-submenu-container');
        const experienceSubmenuContainer = document.getElementById('fab-experience-submenu-container'); 
        const reservationSubmenuContainer = document.getElementById('fab-reservation-submenu-container');
        const serviceSubmenuContainer = document.getElementById('fab-service-submenu-container'); 
        const venueSubmenuContainer = document.getElementById('fab-venue-submenu-container');

        const aboutUsTrigger = document.getElementById('fab-about-us-trigger');
        const experienceTrigger = document.getElementById('fab-experience-trigger');
        const reservationTrigger = document.getElementById('fab-reservation-trigger');
        const serviceTrigger = document.getElementById('fab-service-trigger');
        const venueTrigger = document.getElementById('fab-venue-trigger');

        let fabActive = false;
        let activeSubmenu = null; 

        const hideItems = (container) => {
            if (!container) return;
            container.classList.add('opacity-0', 'pointer-events-none'); 
            container.querySelectorAll('.fab-item-wrapper').forEach((wrapper) => {
                wrapper.style.transitionDelay = '0ms';
                wrapper.classList.add('fab-item-hidden', 'pointer-events-none');
            });
        };

        const showItems = (container) => {
            if (!container) return;
            const wrappers = Array.from(container.querySelectorAll('.fab-item-wrapper'));
            container.classList.remove('opacity-0', 'pointer-events-none');
            wrappers.slice().reverse().forEach((wrapper, i) => {
                wrapper.style.transitionDelay = (i * 60) + 'ms'; 
                wrapper.classList.remove('fab-item-hidden', 'pointer-events-none');
            });
        };
        
        const openSubmenu = (submenuContainer) => {
            hideItems(level1Container);
            setTimeout(() => {
                showItems(submenuContainer);
                activeSubmenu = submenuContainer;
            }, 100);
        };
        
        const closeAllMenus = () => {
            fabActive = false;
            fabIcon.style.transform = 'rotate(0deg)';
            hideItems(level1Container);
            hideItems(aboutUsSubmenuContainer);
            hideItems(experienceSubmenuContainer);
            hideItems(reservationSubmenuContainer);
            hideItems(serviceSubmenuContainer); 
            hideItems(venueSubmenuContainer);
            activeSubmenu = null;
        };

        fabBtn.addEventListener('click', function () {
            if (!fabActive) {
                fabActive = true;
                fabIcon.style.transform = 'rotate(45deg)';
                showItems(level1Container);
            } else {
                if (activeSubmenu) {
                    hideItems(activeSubmenu);
                    showItems(level1Container);
                    activeSubmenu = null;
                } else {
                    closeAllMenus();
                }
            }
        });
        // Event Listeners for triggers
        if (aboutUsTrigger) { aboutUsTrigger.addEventListener('click', (e) => { e.stopPropagation(); openSubmenu(aboutUsSubmenuContainer); }); }
        if (experienceTrigger) { experienceTrigger.addEventListener('click', (e) => { e.stopPropagation(); openSubmenu(experienceSubmenuContainer); }); }
        if (reservationTrigger) { reservationTrigger.addEventListener('click', (e) => { e.stopPropagation(); openSubmenu(reservationSubmenuContainer); }); }
        if (serviceTrigger) { serviceTrigger.addEventListener('click', (e) => { e.stopPropagation(); openSubmenu(serviceSubmenuContainer); }); }
        if (venueTrigger) { venueTrigger.addEventListener('click', (e) => { e.stopPropagation(); openSubmenu(venueSubmenuContainer); }); }
        
        window.addEventListener('scroll', function () {
            const scrollY = window.scrollY || window.pageYOffset;
            const windowHeight = window.innerHeight;
            const bodyHeight = document.documentElement.scrollHeight;
            if (scrollY + windowHeight >= bodyHeight - 5) {
                fabContainer.style.transform = 'translateX(100px)';
            } else {
                fabContainer.style.transform = 'translateX(0)';
            }
        });
    }

    // --- Common Logic: Sound Effects ---
    const menuPaperSound = document.getElementById('menu-paper-sound');
    const dropdownSound = document.getElementById('dropdown-sound');
    if (menuPaperSound) {
        document.querySelectorAll('.dropdown-toggle, nav > a[data-lang-key], .accordion-toggle-button, a[data-lang-key="nav_home"]').forEach(el => {
            el.addEventListener('mousedown', () => menuPaperSound.play().catch(() => {}));
        });
    }
    if (dropdownSound) {
        document.querySelectorAll('.dropdown-menu a, .submenu-content a').forEach(el => {
            el.addEventListener('mousedown', () => dropdownSound.play().catch(() => {}));
        });
    }
    
    // --- Common Logic: Exit Animation ---
    const navLinks = document.querySelectorAll('header a, #mobile-menu a, #fab-container a');
    navLinks.forEach(link => {
        link.addEventListener('click', function (event) {
            const destinationUrl = this.href;
            if (this.target === '_blank' || !destinationUrl || destinationUrl.includes('#')) {
                return;
            }
            const isServiceNav = this.classList.contains('service-header-nav') && window.location.pathname.includes('service.html');
            const isVenueNav = this.classList.contains('venue-header-nav') && window.location.pathname.includes('venue.html');
            if (isServiceNav || isVenueNav) {
                return;
            }

            event.preventDefault();
            const mainContent = document.querySelector('main');
            if (mainContent) {
                mainContent.classList.add('page-exit-animation');
            }
            setTimeout(() => {
                window.location.href = destinationUrl;
            }, 500); 
        });
    });

    // --- Common Logic: Image Zoom Modal ---
    const modal = document.getElementById('image-modal');
    if (modal) {
        const modalImg = document.getElementById('modal-image');
        const closeModalBtn = document.getElementById('modal-close');
        document.body.addEventListener('click', function(event) {
            if (event.target.classList.contains('zoomable-image')) {
                modal.classList.remove('hidden');
                modalImg.src = event.target.src;
            }
        });
        const hideModal = () => modal.classList.add('hidden');
        if(closeModalBtn) closeModalBtn.addEventListener('click', hideModal);
        modal.addEventListener('click', (e) => { if (e.target === modal) hideModal(); });
    }

    // --- Common Logic: Fade-in Animation on Scroll ---
    const fadeInSections = document.querySelectorAll('.fade-in-section');
    if (fadeInSections.length > 0) {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });
        fadeInSections.forEach(section => observer.observe(section));
    }

    // ==========================================================
    // --- GALLERY PAGE-SPECIFIC LOGIC ---
    // ==========================================================
    
    const galleryContentArea = document.getElementById('gallery-content-area');
    if (galleryContentArea) {
        const galleryDropdownLabel = document.getElementById('gallery-dropdown-label');

        // --- START: NEW LOGIC TO COMBINE IMAGES ---
        const combinedGrid = document.getElementById('combined-grid');
        const allIndividualContent = galleryContentArea.querySelectorAll('.service-content:not(#all-galleries-combined)');

        if (combinedGrid) {
            allIndividualContent.forEach(contentDiv => {
                const imageWrappers = contentDiv.querySelectorAll('.grid > div');
                imageWrappers.forEach(wrapper => {
                    const clonedWrapper = wrapper.cloneNode(true);
                    combinedGrid.appendChild(clonedWrapper);
                });
            });
        }
        // --- END: NEW LOGIC TO COMBINE IMAGES ---
        
        const selectGallery = (selectedValue) => {
            const allContent = galleryContentArea.querySelectorAll('.service-content');

            allContent.forEach(content => {
                let isTarget = false;
                if (selectedValue === 'all') {
                    // ถ้าเลือก 'all' ให้แสดง container ที่รวมรูปไว้
                    isTarget = (content.id === 'all-galleries-combined');
                } else {
                    // ถ้าเลือกหมวดหมู่อื่น ให้แสดง container ของหมวดหมู่นั้นๆ
                    isTarget = (content.id === `${selectedValue}-content`);
                }

                content.classList.toggle('active', isTarget);
                setTimeout(() => {
                    content.classList.toggle('visible', isTarget);
                }, 10); // หน่วงเวลาเล็กน้อยเพื่อให้ transition ทำงานสวยงาม
            });

            const url = new URL(window.location);
            url.searchParams.set('gallery', selectedValue);
            window.history.pushState({}, '', url);
        };

        const dropdownContainer = document.getElementById('gallery-dropdown-container');
        if (dropdownContainer) {
            const dropdownButton = document.getElementById('gallery-dropdown-button');
            const dropdownMenu = document.getElementById('gallery-dropdown-menu');
            const dropdownArrow = document.getElementById('gallery-dropdown-arrow');
            const menuItems = dropdownMenu.querySelectorAll('a');
            const toggleMenu = () => {
                dropdownMenu.classList.toggle('open');
                dropdownArrow.classList.toggle('rotate-180');
            };
            dropdownButton.addEventListener('click', (e) => { e.stopPropagation(); toggleMenu(); });
            menuItems.forEach(item => {
                item.addEventListener('click', function(e) {
                    e.preventDefault();
                    const value = this.getAttribute('data-value');
                    galleryDropdownLabel.textContent = this.textContent;
                    selectGallery(value);
                    // อัปเดต pill button บน PC ให้ตรงกัน
                    document.querySelectorAll('#gallery-pills-pc .gallery-nav-btn').forEach(btn => {
                        btn.classList.toggle('active', btn.getAttribute('data-value') === value);
                    });
                    toggleMenu();
                });
            });
             window.addEventListener('click', (e) => {
                if (!dropdownContainer.contains(e.target) && dropdownMenu.classList.contains('open')) {
                    toggleMenu();
                }
            });
        }
        
        const pillButtonsPC = document.getElementById('gallery-pills-pc');
        if (pillButtonsPC) {
            const galleryButtons = pillButtonsPC.querySelectorAll('.gallery-nav-btn');

            galleryButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const value = this.getAttribute('data-value');
                    selectGallery(value);
                    if (galleryDropdownLabel) galleryDropdownLabel.textContent = this.textContent;
                    galleryButtons.forEach(btn => btn.classList.remove('active'));
                    this.classList.add('active');
                });
            });
        }
        
        const urlParams = new URLSearchParams(window.location.search);
        // เปลี่ยนค่าเริ่มต้นเป็น 'all' เพื่อให้แสดงทุกอย่างเมื่อเข้าหน้าครั้งแรก
        const galleryFromUrl = urlParams.get('gallery') || 'all'; 
        const galleries = [ { value: 'all', label: 'ALL' }, { value: 'khantoke', label: 'KHANTOKE DINNER' }, { value: 'wedding', label: 'WEDDING' }, { value: 'meeting', label: 'MEETING' }, { value: 'workshop', label: 'WORKSHOP' }, { value: 'market', label: 'MARKET' }, { value: 'other', label: 'OTHER' } ];
        
        // เรียกใช้ฟังก์ชันและอัปเดต UI ตามค่าเริ่มต้น
        selectGallery(galleryFromUrl);
        document.querySelector(`.gallery-nav-btn[data-value="${galleryFromUrl}"]`)?.classList.add('active');
        const initialLabelData = galleries.find(g => g.value === galleryFromUrl);
        if(initialLabelData && galleryDropdownLabel) {
            const langKey = document.querySelector(`a[data-value="${galleryFromUrl}"]`)?.getAttribute('data-lang-key');
            if (langKey && translations[savedLang][langKey]) {
                galleryDropdownLabel.textContent = translations[savedLang][langKey];
            } else {
                galleryDropdownLabel.textContent = initialLabelData.label;
            }
        }
    }
    // --- Common Logic: Adjust content for fixed header ---
    // This code calculates the header's height and adds padding to the top
    // of the main content wrapper, so the content is not hidden behind the header.
    function adjustForFixedHeader() {
        const header = document.querySelector('header');
        // --- START: EDIT ---
        // เลือกกล่องเนื้อหาทั้งสองอัน
        const mainContent = document.getElementById('main-content-wrapper');
        const aboutContent = document.getElementById('about-content-wrapper'); 
        
        if (header) {
            const headerHeight = header.offsetHeight;
            
            // สั่งให้เพิ่ม padding ที่ mainContent (ถ้ามี)
            if (mainContent) {
                mainContent.style.paddingTop = `${headerHeight}px`;
            }
            // และสั่งให้เพิ่ม padding ที่ aboutContent ด้วย (ถ้ามี)
            if (aboutContent) {
                aboutContent.style.paddingTop = `${headerHeight}px`;
            }
        }
        // --- END: EDIT ---
    }
    
    // Run on load (DOM ready)
    adjustForFixedHeader();
    // Re-run on resize (in case header height changes on different breakpoints)
    window.addEventListener('resize', adjustForFixedHeader);
    // Re-run on window load (after images, fonts, etc. are fully loaded)
    window.addEventListener('load', adjustForFixedHeader);
});