// --- START: Main Script Logic ---
document.addEventListener('DOMContentLoaded', function () {

    // ==========================================================
    // --- COMMON LOGIC (สำหรับทุกหน้า) ---
    // ==========================================================

    /**
     * ฟังก์ชันหลักในการเปลี่ยนภาษา (อัปเดตทั้งข้อความและรูปภาพ)
     */
    function translatePage(lang) {
        // 1. จัดการข้อความ (data-lang-key)
        document.querySelectorAll('[data-lang-key]').forEach(el => {
            const key = el.getAttribute('data-lang-key');
            if (typeof translations !== 'undefined' && translations[lang] && translations[lang][key]) {
                el.innerHTML = translations[lang][key];
                // ปรับฟอนต์ตามภาษา
                if (lang === 'th') {
                    el.classList.add('font-thai');
                } else {
                    el.classList.remove('font-thai');
                }
            }
        });

        // 2. จัดการรูปภาพ (data-lang-img) - ส่วนที่คุณต้องการเพิ่ม
        document.querySelectorAll('[data-lang-img]').forEach(img => {
            const key = img.getAttribute('data-lang-img');
            if (typeof translations !== 'undefined' && translations[lang] && translations[lang][key]) {
                img.src = translations[lang][key];
            }
        });

        // 3. จัดการสถานะปุ่มภาษา (Active state)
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
    
    // โหลดภาษาที่บันทึกไว้ (เริ่มต้นที่ 'en')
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

    // ==========================================================
    // --- START: Floating Action Button (FAB) Menu ---
    // ==========================================================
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
            if(fabIcon) fabIcon.style.transform = 'rotate(0deg)'; 
            hideItems(level1Container);
            hideItems(aboutUsSubmenuContainer);
            hideItems(experienceSubmenuContainer);
            hideItems(reservationSubmenuContainer);
            hideItems(serviceSubmenuContainer); 
            hideItems(venueSubmenuContainer);
            activeSubmenu = null; 
        };

        if(fabBtn) {
            fabBtn.addEventListener('click', function () {
                if (!fabActive) {
                    fabActive = true;
                    if(fabIcon) fabIcon.style.transform = 'rotate(45deg)'; 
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
        }
        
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
                if(fabContainer) fabContainer.style.transform = 'translateX(100px)';
            } else {
                if(fabContainer) fabContainer.style.transform = 'translateX(0)';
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

    // ==========================================================
    // --- PAGE-SPECIFIC LOGIC ---
    // ==========================================================

    const bookingForm = document.querySelector('form');
    if (bookingForm) {
        const customSelects = bookingForm.querySelectorAll('.custom-select-container');
        customSelects.forEach(container => {
            const toggleButton = container.querySelector('.custom-select-toggle');
            const displaySpan = toggleButton.querySelector('span');
            const dropdownMenu = container.querySelector('.custom-select-menu');
            const menuItems = dropdownMenu.querySelectorAll('a');
            
            menuItems.forEach(item => {
                item.addEventListener('click', function(e) {
                    e.preventDefault();
                    e.stopPropagation(); 
                    displaySpan.textContent = this.textContent;
                    displaySpan.removeAttribute('data-lang-key'); 
                    dropdownMenu.classList.remove('open');
                });
            });
        });
    }

    const bookingSummaryCard = document.querySelector('.booking-summary-card');
    if (bookingSummaryCard) {
        const savedDataJSON = localStorage.getItem('khantokeBookingDetails');
        if (savedDataJSON) {
            const savedData = JSON.parse(savedDataJSON);
            const summaryDateEl = document.querySelector('[data-lang-key="summary_date"] + span');
            const summaryGuestEl = document.querySelector('[data-lang-key="summary_guest"] + span');
            const summaryTotalEl = document.querySelector('[data-lang-key="summary_total_amount"] + span');
            const summaryTypeEl = document.querySelector('[data-lang-key="summary_type"] + span');

            if (summaryDateEl) summaryDateEl.textContent = savedData.date;
            if (summaryGuestEl) summaryGuestEl.textContent = `${savedData.adults} Adult, ${savedData.children} Child`;
            if (summaryTotalEl) summaryTotalEl.textContent = savedData.totalPrice;

            const foodPreferenceToggle = document.querySelector('[data-lang-key="form_food_preference"] + .custom-select-container');
            if (foodPreferenceToggle) {
                const foodPreferenceDisplay = foodPreferenceToggle.querySelector('span');
                const foodPreferenceLink = foodPreferenceToggle.querySelector(`.custom-select-menu a[data-value="${savedData.mealOption}"]`);
                
                if (foodPreferenceDisplay && foodPreferenceLink) {
                    foodPreferenceDisplay.textContent = foodPreferenceLink.textContent;
                    if (summaryTypeEl) summaryTypeEl.textContent = `Legacy ${foodPreferenceLink.textContent}`;
                }
            }
            localStorage.removeItem('khantokeBookingDetails'); 
        }

        const fullNameInput = document.getElementById('full_name');
        const summaryGuestNameEl = document.querySelector('[data-lang-key="summary_guest_name"] + span');
        const summarySeatEl = document.querySelector('[data-lang-key="summary_seat"] + span');
        const summaryAllergyEl = document.querySelector('[data-lang-key="summary_allergy"] + span');
        
        if (fullNameInput) {
            fullNameInput.addEventListener('input', function() {
                if (summaryGuestNameEl) summaryGuestNameEl.textContent = this.value || '';
            });
        }

        const seatDropdown = document.querySelector('[data-lang-key="form_seat_type"] + .custom-select-container');
        if (seatDropdown) {
            seatDropdown.querySelectorAll('.custom-select-menu a').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    if (summarySeatEl) summarySeatEl.textContent = this.textContent;
                    seatDropdown.querySelector('.custom-select-toggle span').textContent = this.textContent;
                });
            });
        }

        const allergyDropdown = document.querySelector('[data-lang-key="form_food_allergy"] + .custom-select-container');
        if (allergyDropdown) {
            allergyDropdown.querySelectorAll('.custom-select-menu a').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    if (summaryAllergyEl) summaryAllergyEl.textContent = this.textContent;
                    allergyDropdown.querySelector('.custom-select-toggle span').textContent = this.textContent;
                });
            });
        }
    }

    // --- Adjust content for fixed header ---
    function adjustForFixedHeader() {
        const header = document.querySelector('header');
        const mainContent = document.getElementById('main-content-wrapper');
        if (header && mainContent) { 
            const headerHeight = header.offsetHeight;
            mainContent.style.paddingTop = `${headerHeight}px`;
        }
    }
    adjustForFixedHeader();
    window.addEventListener('resize', adjustForFixedHeader);
    window.addEventListener('load', adjustForFixedHeader);

});
// --- END: Main Script Logic ---