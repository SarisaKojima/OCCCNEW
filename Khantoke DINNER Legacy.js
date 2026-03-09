// --- START: Main Script Logic ---
document.addEventListener('DOMContentLoaded', function () {

    // ==========================================================
    // --- COMMON LOGIC (สำหรับทุกหน้า) ---
    // ==========================================================

    // --- Common Function: Language Translation ---
    function translatePage(lang) {
        // 1. แปลข้อความที่มี data-lang-key
        document.querySelectorAll('[data-lang-key]').forEach(el => {
            const key = el.getAttribute('data-lang-key');
            // เช็คว่ามีตัวแปร translations และมี key หรือไม่
            if (typeof translations !== 'undefined' && translations[lang] && translations[lang][key]) {
                el.innerHTML = translations[lang][key];
                
                // จัดการ Font ภาษาไทย
                if (lang === 'th') {
                    el.classList.add('font-thai');
                } else {
                    el.classList.remove('font-thai');
                }
            }
        });

        // 2. จัดการปุ่มกดเปลี่ยนภาษา (Active State)
        const allEnBtns = document.querySelectorAll('#lang-en, #lang-en-mobile');
        const allThBtns = document.querySelectorAll('#lang-th, #lang-th-mobile');
        if (lang === 'th') {
            allThBtns.forEach(btn => btn.classList.add('lang-btn-active'));
            allEnBtns.forEach(btn => btn.classList.remove('lang-btn-active'));
        } else {
            allEnBtns.forEach(btn => btn.classList.add('lang-btn-active'));
            allThBtns.forEach(btn => btn.classList.remove('lang-btn-active'));
        }

        // 3. อัปเดตวันที่ในปฏิทินทันทีเมื่อเปลี่ยนภาษา
        if (typeof updateDateDisplay === 'function') updateDateDisplay();
        if (typeof renderCalendar === 'function') renderCalendar();
    }
    
    // --- Common Logic: Language Switcher ---
    const langEnBtn = document.getElementById('lang-en');
    const langThBtn = document.getElementById('lang-th');
    const langEnMobileBtn = document.getElementById('lang-en-mobile');
    const langThMobileBtn = document.getElementById('lang-th-mobile');

    function setLanguage(lang) {
        localStorage.setItem('language', lang);
        translatePage(lang);
    }

    if(langEnBtn) langEnBtn.addEventListener('click', () => setLanguage('en'));
    if(langThBtn) langThBtn.addEventListener('click', () => setLanguage('th'));
    if(langEnMobileBtn) langEnMobileBtn.addEventListener('click', () => setLanguage('en'));
    if(langThMobileBtn) langThMobileBtn.addEventListener('click', () => setLanguage('th'));
    
    // โหลดภาษาครั้งแรก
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
        const allSubmenus = document.querySelectorAll('[data-fab-level]');
        
        let fabActive = false;
        let activeSubmenu = null; 

        const hideContainer = (container) => {
            if (!container) return;
            container.classList.add('opacity-0', 'pointer-events-none');
            container.querySelectorAll('.fab-item-wrapper').forEach((wrapper) => {
                wrapper.style.transitionDelay = '0ms';
                wrapper.classList.add('fab-item-hidden', 'pointer-events-none');
            });
        };
        
        const showContainer = (container) => {
            if (!container) return;
            const wrappers = Array.from(container.querySelectorAll('.fab-item-wrapper'));
            container.classList.remove('opacity-0', 'pointer-events-none');
            wrappers.slice().reverse().forEach((wrapper, i) => {
                wrapper.style.transitionDelay = (i * 60) + 'ms';
                wrapper.classList.remove('fab-item-hidden', 'pointer-events-none');
            });
        };

        const closeAllFabMenus = () => {
            fabActive = false;
            fabIcon.style.transform = 'rotate(0deg)';
            allSubmenus.forEach(hideContainer);
            activeSubmenu = null;
        };

        const openSubmenu = (submenuContainer) => {
            if (activeSubmenu) {
                hideContainer(activeSubmenu);
            }
            setTimeout(() => {
                showContainer(submenuContainer);
                activeSubmenu = submenuContainer;
            }, 150);
        };
        
        fabBtn.addEventListener('click', () => {
            if (!fabActive) {
                fabActive = true;
                fabIcon.style.transform = 'rotate(45deg)';
                const level1Container = document.getElementById('fab-items-container');
                openSubmenu(level1Container);
            } else {
                if (activeSubmenu && activeSubmenu.id !== 'fab-items-container') {
                    const level1Container = document.getElementById('fab-items-container');
                    openSubmenu(level1Container);
                } else {
                    closeAllFabMenus();
                }
            }
        });
        
        document.getElementById('fab-about-us-trigger')?.addEventListener('click', (e) => { e.stopPropagation(); openSubmenu(document.getElementById('fab-about-us-submenu-container')); });
        document.getElementById('fab-experience-trigger')?.addEventListener('click', (e) => { e.stopPropagation(); openSubmenu(document.getElementById('fab-experience-submenu-container')); });
        document.getElementById('fab-reservation-trigger')?.addEventListener('click', (e) => { e.stopPropagation(); openSubmenu(document.getElementById('fab-reservation-submenu-container')); });
        document.getElementById('fab-service-trigger')?.addEventListener('click', (e) => { e.stopPropagation(); openSubmenu(document.getElementById('fab-service-submenu-container')); });
        document.getElementById('fab-venue-trigger')?.addEventListener('click', (e) => { e.stopPropagation(); openSubmenu(document.getElementById('fab-venue-submenu-container')); });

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
    
    // --- START: EXIT ANIMATION LOGIC ---
    const navLinks = document.querySelectorAll('header a, #mobile-menu a, #fab-container a');
    navLinks.forEach(link => {
        link.addEventListener('click', function (event) {
            const destinationUrl = this.href;
            if (this.target === '_blank' || !destinationUrl || destinationUrl.includes('#') || this.id === 'reserve-link') {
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
    
    // --- Logic for Mobile Booking Panel ---
    const mobileBookingPanel = document.getElementById('mobile-booking-panel');
    const bookingPanelOverlay = document.getElementById('booking-panel-overlay');
    const closePanelBtn = document.getElementById('close-panel-btn'); 

    if (mobileBookingTrigger && mobileBookingPanel && closePanelBtn && bookingPanelOverlay) {
        const openPanel = () => {
            mobileBookingPanel.classList.add('is-open');
            bookingPanelOverlay.classList.add('is-visible');
            mobileBookingTrigger.classList.add('hidden'); 
            if (fabContainer) fabContainer.classList.add('hidden');
        };
        const closePanel = () => {
            mobileBookingPanel.classList.remove('is-open');
            bookingPanelOverlay.classList.remove('is-visible');
            mobileBookingTrigger.classList.remove('hidden'); 
            if (fabContainer) fabContainer.classList.remove('hidden');
        };
        mobileBookingTrigger.addEventListener('click', openPanel);
        closePanelBtn.addEventListener('click', closePanel);
        bookingPanelOverlay.addEventListener('click', closePanel);
    }

    // --- Logic to Hide Booking Button on Scroll to Bottom ---
    if (mobileBookingTrigger) {
        window.addEventListener('scroll', () => {
            const isAtBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 5;
            if (isAtBottom) {
                mobileBookingTrigger.classList.add('hidden');
            } else {
                const mobileMenu = document.getElementById('mobile-menu');
                if (!mobileMenu || mobileMenu.classList.contains('translate-x-full')) {
                     mobileBookingTrigger.classList.remove('hidden');
                }
            }
        });
    }

    // --- Logic for Khantoke DINNER Legacy Page ---
    const bookingCard = document.querySelector('.booking-detail-card');
    if (bookingCard) {
        // --- ส่วนจัดการ จำนวนคน ---
        const adultCountDisplay = document.getElementById('adult-count');
        const childCountDisplay = document.getElementById('child-count');
        const totalPriceDisplay = document.getElementById('total-price');
        const PRICE_PER_ADULT = 1290;
        const PRICE_PER_CHILD = 645;

        function updateTotalPriceAndButton() {
            if (!adultCountDisplay || !childCountDisplay || !totalPriceDisplay) return;
            const adultCount = parseInt(adultCountDisplay.textContent, 10);
            const childCount = parseInt(childCountDisplay.textContent, 10);
            const total = (adultCount * PRICE_PER_ADULT) + (childCount * PRICE_PER_CHILD);
            totalPriceDisplay.textContent = total.toLocaleString('en-US') + ' THB';
            updateReserveButtonState(); 
        }
        
        // --- Vintage Calendar & Language Logic ---
        const dateDisplay = document.getElementById('date-display');
        const datePickerTrigger = document.getElementById('date-picker-trigger');
        const calendarDropdown = document.getElementById('calendar-dropdown');
        const calendarCloseBtn = document.getElementById('calendar-close-btn');
        const prevDayBtn = document.getElementById('prev-day-btn');
        const nextDayBtn = document.getElementById('next-day-btn');
        
        const calendarMonthYear = document.getElementById('calendar-month-year');
        const calendarPrevMonthBtn = document.getElementById('calendar-prev-month');
        const calendarNextMonthBtn = document.getElementById('calendar-next-month');
        const calendarDaysGrid = document.getElementById('calendar-days-grid');
        
        let currentDate = new Date(); 
        let calendarDate = new Date(currentDate);

        // ทำให้ฟังก์ชันนี้เป็น Global (หรือเข้าถึงได้จาก translatePage)
        window.updateDateDisplay = function() {
            if (!dateDisplay) return;
            const currentLang = localStorage.getItem('language') || 'en';
            const locale = currentLang === 'th' ? 'th-TH' : 'en-GB';
            const options = { day: 'numeric', month: 'long', year: 'numeric' };
            dateDisplay.textContent = currentDate.toLocaleDateString(locale, options).toUpperCase();
        };

        window.renderCalendar = function() {
            if (!calendarDaysGrid || !calendarMonthYear) return;
            calendarDaysGrid.innerHTML = '';
            
            const month = calendarDate.getMonth();
            const year = calendarDate.getFullYear();
            
            const currentLang = localStorage.getItem('language') || 'en';
            const locale = currentLang === 'th' ? 'th-TH' : 'en-US';
            const monthYearOptions = { month: 'long', year: 'numeric' };
            
            const tempDate = new Date(year, month, 1);
            calendarMonthYear.textContent = tempDate.toLocaleDateString(locale, monthYearOptions).toUpperCase();
            
            const firstDayOfMonth = new Date(year, month, 1).getDay();
            const daysInMonth = new Date(year, month + 1, 0).getDate();
            
            for (let i = 0; i < firstDayOfMonth; i++) {
                calendarDaysGrid.innerHTML += `<div class="calendar-day other-month"></div>`;
            }
            
            for (let i = 1; i <= daysInMonth; i++) {
                const dayElement = document.createElement('div');
                dayElement.className = 'calendar-day';
                dayElement.textContent = i;
                
                const checkDate = new Date(year, month, i);
                if (checkDate.getDay() === 0) {
                    dayElement.classList.add('is-sunday');
                }

                const today = new Date();
                if (i === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
                    dayElement.classList.add('today');
                }
                if (i === currentDate.getDate() && month === currentDate.getMonth() && year === currentDate.getFullYear()) {
                    dayElement.classList.add('selected');
                }
                
                dayElement.addEventListener('click', () => {
                    currentDate = new Date(year, month, i);
                    calendarDate = new Date(currentDate);
                    updateDateDisplay(); 
                    closeCalendar();
                });
                calendarDaysGrid.appendChild(dayElement);
            }
        };
        
        function openCalendar() { 
            if (calendarDropdown) {
                calendarDropdown.classList.remove('hidden'); 
                setTimeout(() => {
                    calendarDropdown.classList.add('active');
                }, 10);
                renderCalendar(); 
            }
        }
        
        function closeCalendar() { 
            if (calendarDropdown) {
                calendarDropdown.classList.remove('active');
                setTimeout(() => {
                    calendarDropdown.classList.add('hidden');
                }, 400); 
            }
        }
        
        if (datePickerTrigger) { 
            datePickerTrigger.addEventListener('click', (e) => { 
                e.stopPropagation(); 
                if (calendarDropdown.classList.contains('active')) { 
                    closeCalendar(); 
                } else { 
                    openCalendar(); 
                } 
            }); 
        }

        if (calendarPrevMonthBtn) { calendarPrevMonthBtn.addEventListener('click', (e) => { e.stopPropagation(); calendarDate.setMonth(calendarDate.getMonth() - 1); renderCalendar(); }); }
        if (calendarNextMonthBtn) { calendarNextMonthBtn.addEventListener('click', (e) => { e.stopPropagation(); calendarDate.setMonth(calendarDate.getMonth() + 1); renderCalendar(); }); }
        
        if (prevDayBtn) { prevDayBtn.addEventListener('click', (e) => { e.stopPropagation(); currentDate.setDate(currentDate.getDate() - 1); calendarDate = new Date(currentDate); updateDateDisplay(); }); }
        if (nextDayBtn) { nextDayBtn.addEventListener('click', (e) => { e.stopPropagation(); currentDate.setDate(currentDate.getDate() + 1); calendarDate = new Date(currentDate); updateDateDisplay(); }); }
        
        if (calendarCloseBtn) {
            calendarCloseBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                closeCalendar();
            });
        }

        document.addEventListener('click', (e) => { 
            if (calendarDropdown && 
                !calendarDropdown.contains(e.target) && 
                !datePickerTrigger.contains(e.target)) { 
                closeCalendar(); 
            } 
        });

        // --- Quantity Logic ---
        function setupQuantitySelector(minusBtnId, plusBtnId, countDisplayId, minCount, maxCount, callback) {
            const minusBtn = document.getElementById(minusBtnId);
            const plusBtn = document.getElementById(plusBtnId);
            const countDisplay = document.getElementById(countDisplayId);
            if (minusBtn && plusBtn && countDisplay) {
                let count = parseInt(countDisplay.textContent, 10);
                plusBtn.addEventListener('click', () => { if (count < maxCount) { count++; countDisplay.textContent = count; if (callback) callback(); } });
                minusBtn.addEventListener('click', () => { if (count > minCount) { count--; countDisplay.textContent = count; if (callback) callback(); } });
            }
        }
        
        setupQuantitySelector('adult-minus-btn', 'adult-plus-btn', 'adult-count', 0, 20, updateTotalPriceAndButton);
        setupQuantitySelector('child-minus-btn', 'child-plus-btn', 'child-count', 0, 20, updateTotalPriceAndButton);
        
        // Initial Call
        updateDateDisplay();
        
        
        // --- ส่วนจัดการปุ่มจอง และการส่งข้อมูล ---
        const mealRadios = Array.from(document.querySelectorAll('input[name="meal-option"]'));
        const agreeCheckbox = document.getElementById('agree-terms');
        const reserveLink = document.getElementById('reserve-link');
        const reserveBtn = document.getElementById('reserve-btn');

        function canReserve() {
            const adultCount = parseInt(adultCountDisplay.textContent, 10);
            const hasGuests = adultCount >= 2;
            const mealSelected = mealRadios.some(r => r.checked);
            const agreed = agreeCheckbox ? agreeCheckbox.checked : true;
            return hasGuests && mealSelected && agreed;
        }

        function updateReserveButtonState() {
            const isReady = canReserve();
            
            // 1. จัดการตัวปุ่ม (Button)
            if (reserveBtn) {
                reserveBtn.disabled = !isReady;
                reserveBtn.setAttribute('aria-disabled', String(!isReady));
            }

            // 2. จัดการลิงก์ (Link) และความจาง (เหมือน Lost Recipes)
            if (reserveLink) {
                // ถ้าไม่พร้อม (False): ใส่ class 'pointer-events-none' (ห้ามกด) และ 'opacity-50' (จางลงครึ่งนึง)
                // ถ้าพร้อม (True): เอา class ออก (กดได้, สีดำเข้ม 100%)
                reserveLink.classList.toggle('pointer-events-none', !isReady);
                reserveLink.classList.toggle('opacity-50', !isReady);
            }
        }

        mealRadios.forEach(r => r.addEventListener('change', updateReserveButtonState));
        if (agreeCheckbox) agreeCheckbox.addEventListener('change', updateReserveButtonState);

        if (reserveLink) {
            reserveLink.addEventListener('click', function(e) {
                if (!canReserve()) {
                    e.preventDefault(); 
                    return;
                }
                
                const selectedMealOption = document.querySelector('input[name="meal-option"]:checked');
                if (selectedMealOption) {
                    let optionName = selectedMealOption.value; // original, halal, veg
                    if(optionName === 'veg') optionName = 'Vegetarian';
                    optionName = optionName.charAt(0).toUpperCase() + optionName.slice(1);

                    const bookingDetails = {
                        adults: document.getElementById('adult-count').textContent,
                        children: document.getElementById('child-count').textContent,
                        rawDate: currentDate.toISOString(), 
                        displayDate: document.getElementById('date-display').textContent,
                        mealOption: `Legacy ${optionName}`,
                        totalPrice: document.getElementById('total-price').textContent,
                    };
                    localStorage.setItem('khantokeBookingDetails', JSON.stringify(bookingDetails));
                }
            });
        }
        
        updateTotalPriceAndButton();
    }

    // ✨ --- Initialize Swiper --- ✨
    const swiper = new Swiper('.swiper', {
        loop: true,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });

    // --- Adjust content for fixed header ---
    function adjustForFixedHeader() {
        const header = document.querySelector('header');
        const mainContent = document.getElementById('main-content-wrapper');

        if (header && mainContent) { 
            const headerHeight = header.offsetHeight;
            mainContent.style.paddingTop = `${headerHeight}px`;
        }
    }

    document.addEventListener('DOMContentLoaded', adjustForFixedHeader);
    window.addEventListener('resize', adjustForFixedHeader);
    window.addEventListener('load', adjustForFixedHeader);
});