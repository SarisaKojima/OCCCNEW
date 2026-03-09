// --- START: Main Script Logic ---
document.addEventListener('DOMContentLoaded', function () {

    // ==========================================================
    // --- COMMON LOGIC (สำหรับทุกหน้า) ---
    // ==========================================================

    // --- Common Function: Language Translation ---
    function translatePage(lang) {
        document.querySelectorAll('[data-lang-key]').forEach(el => {
            const key = el.getAttribute('data-lang-key');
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
        // ... (โค้ดส่วน FAB ทั้งหมด)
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

    // --- Logic for Khantoke DINNER ReseRvation.html ---
    const bookingSummaryCard = document.querySelector('.booking-summary-card');
    if (bookingSummaryCard) {

        // ===== ส่วนที่ 1: รับข้อมูลจากหน้า Legacy เมื่อเปิดหน้านี้ =====
        const savedDataJSON = localStorage.getItem('khantokeBookingDetails');
        if (savedDataJSON) {
            const savedData = JSON.parse(savedDataJSON);

            // อัปเดตข้อมูลใน Booking Summary จากข้อมูลที่ส่งมา
            const summaryDateEl = document.querySelector('[data-lang-key="summary_date"] + span');
            const summaryGuestEl = document.querySelector('[data-lang-key="summary_guest"] + span');
            const summaryPriceEl = document.querySelector('[data-lang-key="summary_price"] + span');
            const summaryTotalEl = document.querySelector('[data-lang-key="summary_total_amount"] + span');
            const summaryTypeEl = document.querySelector('[data-lang-key="summary_type"] + span');

            if (summaryDateEl) summaryDateEl.textContent = savedData.date;
            if (summaryGuestEl) summaryGuestEl.textContent = `${savedData.adults} Adult`; // ปรับตามต้องการ
            if (summaryTotalEl) summaryTotalEl.textContent = savedData.totalPrice;

            // เลือก Dropdown ประเภทอาหาร (Food Preference) ให้ตรงกับที่ส่งมา
            const foodPreferenceToggle = document.querySelector('[data-lang-key="form_food_preference"] + .custom-select-container');
            if (foodPreferenceToggle) {
                const foodPreferenceDisplay = foodPreferenceToggle.querySelector('span');
                const foodPreferenceLink = foodPreferenceToggle.querySelector(`.custom-select-menu a[data-value="${savedData.mealOption}"]`);
                
                if (foodPreferenceDisplay && foodPreferenceLink) {
                    foodPreferenceDisplay.textContent = foodPreferenceLink.textContent;
                    if (summaryTypeEl) summaryTypeEl.textContent = `Legacy ${foodPreferenceLink.textContent}`;
                }
            }
            
            localStorage.removeItem('khantokeBookingDetails'); // ลบข้อมูลทิ้งเมื่อใช้เสร็จ
        }

        // ===== ส่วนที่ 2: อัปเดต Summary แบบ Real-time =====
        const fullNameInput = document.getElementById('full_name');
        const summaryGuestNameEl = document.querySelector('[data-lang-key="summary_guest_name"] + span');
        const summarySeatEl = document.querySelector('[data-lang-key="summary_seat"] + span');
        const summaryAllergyEl = document.querySelector('[data-lang-key="summary_allergy"] + span');
        
        // 1. อัปเดตชื่อแขก
        if (fullNameInput) {
            fullNameInput.addEventListener('input', function() {
                if (summaryGuestNameEl) {
                    summaryGuestNameEl.textContent = this.value || '';
                }
            });
        }

        // 2. อัปเดตที่นั่ง
        const seatDropdown = document.querySelector('[data-lang-key="form_seat_type"] + .custom-select-container');
        if (seatDropdown) {
            seatDropdown.querySelectorAll('.custom-select-menu a').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    if (summarySeatEl) {
                        summarySeatEl.textContent = this.textContent;
                    }
                    // อัปเดตข้อความในปุ่ม dropdown ด้วย
                    seatDropdown.querySelector('.custom-select-toggle span').textContent = this.textContent;
                });
            });
        }

        // 3. อัปเดตการแพ้อาหาร
        const allergyDropdown = document.querySelector('[data-lang-key="form_food_allergy"] + .custom-select-container');
        if (allergyDropdown) {
            allergyDropdown.querySelectorAll('.custom-select-menu a').forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    if (summaryAllergyEl) {
                        summaryAllergyEl.textContent = this.textContent;
                    }
                    // อัปเดตข้อความในปุ่ม dropdown ด้วย
                    allergyDropdown.querySelector('.custom-select-toggle span').textContent = this.textContent;
                });
            });
        }
    }
    
    // --- Logic for Custom Select Dropdowns in Booking Form ---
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

    // ===== ส่วนที่ 3: Logic สำหรับปุ่ม Pay Now และ Checkbox (ส่วนที่เพิ่ม) =====
    // เลือก Checkbox ยอมรับเงื่อนไข
    const agreeCheckbox = document.querySelector('.custom-checkbox input[type="checkbox"]');
    // เลือกปุ่ม Pay Now
    const payNowButton = document.querySelector('[data-lang-key="pay_btn_pay_now"]');

    function updatePayNowButtonState() {
        if (!agreeCheckbox || !payNowButton) return;

        const isAgreed = agreeCheckbox.checked;

        if (isAgreed) {
            payNowButton.disabled = false;
            payNowButton.setAttribute('aria-disabled', 'false');
            // ลบ opacity และ pointer-events-none ออก เพื่อให้สามารถคลิกได้
            payNowButton.classList.remove('opacity-50'); 
            payNowButton.classList.remove('pointer-events-none');
        } else {
            payNowButton.disabled = true;
            payNowButton.setAttribute('aria-disabled', 'true');
            // เพิ่ม opacity และ pointer-events-none เพื่อให้ดูเหมือนถูกปิดใช้งาน (Disable)
            payNowButton.classList.add('opacity-50'); 
            payNowButton.classList.add('pointer-events-none');
        }
    }

    // ผูกฟังก์ชันเข้ากับเหตุการณ์การเปลี่ยนสถานะของ Checkbox
    if (agreeCheckbox) {
        agreeCheckbox.addEventListener('change', updatePayNowButtonState);
    }

    // เรียกใช้ครั้งแรกเมื่อโหลดหน้า เพื่อกำหนดสถานะเริ่มต้น
    updatePayNowButtonState();
// --- Adjust content for fixed header ---
function adjustForFixedHeader() {
    const header = document.querySelector('header');
    const mainContent = document.getElementById('main-content-wrapper');

    if (header && mainContent) { // Check if both elements exist
        const headerHeight = header.offsetHeight;
        mainContent.style.paddingTop = `${headerHeight}px`;
    }
}

// Run when the page structure is ready
document.addEventListener('DOMContentLoaded', adjustForFixedHeader);
// Re-run if the window is resized (header height might change)
window.addEventListener('resize', adjustForFixedHeader);
// Re-run after everything (like images) is fully loaded
window.addEventListener('load', adjustForFixedHeader);

});
// --- END: Main Script Logic ---