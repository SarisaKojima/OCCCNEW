// KhanTOKE DINNER ReseRvation.js
// Final Version: Fixed Date Translation, Data Transfer, and Validation

document.addEventListener('DOMContentLoaded', function () {

    // ตัวแปรเก็บข้อมูลการจอง เพื่อใช้เรียกดูซ้ำตอนเปลี่ยนภาษา
    let currentBookingData = null;

    // ==========================================================
    // --- COMMON LOGIC (Language & Menu) ---
    // ==========================================================

    // --- Function: Update Summary Display based on Language ---
    function updateSummaryDisplay(lang) {
        if (!currentBookingData) return;

        const summaryDateEl = document.querySelector('[data-lang-key="summary_date"] + span');
        const summaryGuestEl = document.querySelector('[data-lang-key="summary_guest"] + span');
        const summaryTotalEl = document.querySelector('[data-lang-key="summary_total_amount"] + span');
        const summaryTypeEl = document.querySelector('[data-lang-key="summary_type"] + span');
        
        // 1. แปลงวันที่ตามภาษาที่เลือก (ใช้ rawDate ที่ส่งมาจากหน้าก่อนหน้า)
        if (summaryDateEl) {
            if (currentBookingData.rawDate) {
                const dateObj = new Date(currentBookingData.rawDate);
                const locale = lang === 'th' ? 'th-TH' : 'en-GB';
                const options = { day: 'numeric', month: 'long', year: 'numeric' };
                summaryDateEl.textContent = dateObj.toLocaleDateString(locale, options).toUpperCase();
            } else {
                // ถ้าไม่มี rawDate ให้ใช้ค่าเดิม (Fallback)
                summaryDateEl.textContent = currentBookingData.displayDate || '-';
            }
        }

        // 2. แปลงจำนวนแขก (Adult/Child -> ผู้ใหญ่/เด็ก)
        if (summaryGuestEl) {
            let guestText = '';
            // ใช้คำศัพท์จาก translations.js ถ้ามี หรือใช้ Default
            const tAdult = (typeof translations !== 'undefined' && translations[lang] && translations[lang]['price_adult']) ? translations[lang]['price_adult'] : 'Adult'; 
            const tChild = (typeof translations !== 'undefined' && translations[lang] && translations[lang]['price_child']) ? translations[lang]['price_child'] : 'Child';

            const adults = parseInt(currentBookingData.adults) || 0;
            const children = parseInt(currentBookingData.children) || 0;

            if (adults > 0) {
                guestText += `${adults} ${tAdult}`;
            }
            if (children > 0) {
                guestText += (guestText ? ', ' : '') + `${children} ${tChild}`;
            }
            summaryGuestEl.textContent = guestText || '0';
        }

        // 3. แสดงราคา (ไม่ต้องแปล)
        if (summaryTotalEl) {
            summaryTotalEl.textContent = currentBookingData.totalPrice;
        }

        // 4. แสดงประเภท (Type) และอัปเดต Dropdown
       if (summaryTypeEl) {
             const mealOption = currentBookingData.mealOption || 'Original';
             
             // ถ้าเป็น Legacy ให้แปลเฉพาะส่วนขยาย
             if (mealOption.includes('Legacy')) {
                 const subType = mealOption.replace('Legacy', '').trim(); // เช่น "Original"或是 "Vegetarian"
                 
                 // หาคำแปลของ subType (เช่น มังสวิรัติ)
                 const optionKey = `booking_option_${subType.toLowerCase()}`; 
                 let translatedSubType = subType;
                 
                 if (typeof translations !== 'undefined' && translations[lang] && translations[lang][optionKey]) {
                     translatedSubType = translations[lang][optionKey];
                 } else if (subType === 'Original' && lang === 'th') {
                     translatedSubType = 'ปกติ'; 
                 }
                 
                 // --- จุดที่แก้ไข: เช็คภาษาเพื่อเปลี่ยนคำว่า Legacy เป็น เลกาซี ---
                 const legacyPrefix = (lang === 'th') ? 'เลกาซี' : 'Legacy';
                 summaryTypeEl.textContent = `${legacyPrefix} ${translatedSubType}`;
                 // -----------------------------------------------------

             } else {
                 summaryTypeEl.textContent = mealOption;
             }
             
             // อัปเดต Dropdown เลือกอาหารให้ตรงกันและแปลภาษา
             const foodPreferenceToggle = document.querySelector('[data-lang-key="form_food_preference"] + .custom-select-container');
             if (foodPreferenceToggle) {
                 const foodPreferenceDisplay = foodPreferenceToggle.querySelector('span');
                 if (foodPreferenceDisplay) {
                     // หาคำแปลของตัวเลือกอาหาร (เช่น "ปกติ" หรือ "Original")
                     const optionKey = `option_food_${mealOption.replace('Legacy', '').trim().toLowerCase()}`;
                     let translatedOption = mealOption.replace('Legacy', '').trim();
                     if (typeof translations !== 'undefined' && translations[lang] && translations[lang][optionKey]) {
                        translatedOption = translations[lang][optionKey];
                     }
                     
                     // อัปเดตข้อความใน Dropdown
                     foodPreferenceDisplay.textContent = translatedOption;
                     foodPreferenceDisplay.removeAttribute('data-lang-key'); 
                 }
             }
        }
    }

    // --- Function: Main Translation Logic ---
    function translatePage(lang) {
        document.querySelectorAll('[data-lang-key]').forEach(el => {
            const key = el.getAttribute('data-lang-key');
            const translationSection = typeof translations !== 'undefined' ? translations[lang] : null;
            if (translationSection && translationSection[key]) {
                el.innerHTML = translationSection[key];
                if (lang === 'th') {
                    el.classList.add('font-thai');
                } else {
                    el.classList.remove('font-thai');
                }
            }
        });

        // อัปเดตปุ่มภาษา
        const allEnBtns = document.querySelectorAll('#lang-en, #lang-en-mobile');
        const allThBtns = document.querySelectorAll('#lang-th, #lang-th-mobile');
        if (lang === 'th') {
            allThBtns.forEach(btn => btn.classList.add('lang-btn-active'));
            allEnBtns.forEach(btn => btn.classList.remove('lang-btn-active'));
        } else {
            allEnBtns.forEach(btn => btn.classList.add('lang-btn-active'));
            allThBtns.forEach(btn => btn.classList.remove('lang-btn-active'));
        }

        // เรียกฟังก์ชันอัปเดต Summary ทุกครั้งที่แปลภาษา
        updateSummaryDisplay(lang);
    }
    
    // --- Language Switcher Listeners ---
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
    
    const savedLang = localStorage.getItem('language') || 'en';
    translatePage(savedLang);

    // --- Menu Logic (Desktop Dropdown) ---
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function (event) {
            // เช็คว่าเป็น Custom Select หรือ Nav Dropdown
            if (!this.classList.contains('custom-select-toggle')) {
                event.preventDefault();
                event.stopPropagation();
                const dropdownMenu = this.nextElementSibling;
                const isAlreadyOpen = dropdownMenu.classList.contains('open');
                document.querySelectorAll('.dropdown-menu').forEach(menu => menu.classList.remove('open'));
                if (!isAlreadyOpen) {
                    dropdownMenu.classList.add('open');
                }
            }
        });
    });
    window.addEventListener('click', function (event) {
        if (!event.target.closest('.dropdown')) {
            document.querySelectorAll('.dropdown-menu').forEach(menu => menu.classList.remove('open'));
        }
    });

    // --- Mobile Menu Logic ---
    const hamburgerButton = document.getElementById('hamburger-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuOverlay = document.getElementById('mobile-menu-overlay');
    const closeMenuButton = document.getElementById('close-menu-button');

    function openMenu() {
        if(mobileMenuOverlay) mobileMenuOverlay.classList.remove('opacity-0', 'pointer-events-none');
        if(mobileMenu) mobileMenu.classList.remove('translate-x-full');
        const header = document.querySelector('header');
        if (header) header.classList.add('header-menu-open');
    }

    function closeMenu() {
        if(mobileMenuOverlay) mobileMenuOverlay.classList.add('opacity-0', 'pointer-events-none');
        if(mobileMenu) mobileMenu.classList.add('translate-x-full');
          const header = document.querySelector('header');
    if (header) header.classList.remove('header-menu-open');
    }

    if (hamburgerButton) hamburgerButton.addEventListener('click', openMenu);
    if (closeMenuButton) closeMenuButton.addEventListener('click', closeMenu);
    if (mobileMenuOverlay) mobileMenuOverlay.addEventListener('click', closeMenu);

    if (mobileMenu) {
        mobileMenu.querySelectorAll('a:not(.accordion-toggle-button)').forEach(link => {
            link.addEventListener('click', closeMenu);
        });
    }

    // --- Mobile Accordion Logic ---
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

    // --- FAB Logic ---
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
        
        // FAB Event Listeners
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

    // --- Exit Animation ---
    document.querySelectorAll('header a, #mobile-menu a, #fab-container a').forEach(link => {
        link.addEventListener('click', function (event) {
            const destinationUrl = this.href;
            if (this.target === '_blank' || !destinationUrl || destinationUrl.includes('#')) {
                return;
            }
            event.preventDefault();
            document.querySelector('main')?.classList.add('page-exit-animation');
            setTimeout(() => {
                window.location.href = destinationUrl;
            }, 500);
        });
    });

    // ==========================================================
    // --- PAGE-SPECIFIC LOGIC ---
    // ==========================================================

    // --- 1. Custom Select Dropdowns Logic ---
    const bookingForm = document.querySelector('form');

    if (bookingForm) {
        const customSelects = bookingForm.querySelectorAll('.custom-select-container');
        customSelects.forEach(container => {
            const toggleButton = container.querySelector('.custom-select-toggle');
            const displaySpan = toggleButton.querySelector('span');
            const dropdownMenu = container.querySelector('.custom-select-menu');
            const menuItems = dropdownMenu.querySelectorAll('a');
            
            // Toggle dropdown
            toggleButton.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                // Close others
                document.querySelectorAll('.custom-select-menu.open').forEach(m => {
                    if(m !== dropdownMenu) m.classList.remove('open');
                });
                dropdownMenu.classList.toggle('open');
            });

            // Select item
            menuItems.forEach(item => {
                item.addEventListener('click', function(e) {
                    e.preventDefault();
                    e.stopPropagation(); 
                    displaySpan.textContent = this.textContent;
                    displaySpan.removeAttribute('data-lang-key'); 
                    dropdownMenu.classList.remove('open');
                    
                    // เมื่อเลือกแล้ว ให้ลบ error class ออกจากปุ่ม
                    if (toggleButton) {
                        toggleButton.classList.remove('input-error');
                    }

                    // Update Summary if necessary (Real-time update)
                    updateRealTimeSummary(container, this.textContent);

                    // Trigger validation check
                    checkFormValidity(); 
                });
            });
        });

        // Close dropdowns when clicking outside
        document.addEventListener('click', function(e) {
            if(!e.target.closest('.custom-select-container')) {
                document.querySelectorAll('.custom-select-menu.open').forEach(menu => menu.classList.remove('open'));
            }
        });
    }

    // --- 2. Real-time Summary Update Logic ---
    function updateRealTimeSummary(container, value) {
        // Seat Type
        if (container.previousElementSibling && container.previousElementSibling.getAttribute('data-lang-key') === 'form_seat_type') {
            const summarySeatEl = document.querySelector('[data-lang-key="summary_seat"] + span');
            if (summarySeatEl) summarySeatEl.textContent = value;
        }
        // Allergy
        if (container.previousElementSibling && container.previousElementSibling.getAttribute('data-lang-key') === 'form_food_allergy') {
            const summaryAllergyEl = document.querySelector('[data-lang-key="summary_allergy"] + span');
            if (summaryAllergyEl) summaryAllergyEl.textContent = value;
        }
        // Food Preference (Update Summary Type)
        if (container.previousElementSibling && container.previousElementSibling.getAttribute('data-lang-key') === 'form_food_preference') {
             const summaryTypeEl = document.querySelector('[data-lang-key="summary_type"] + span');
             
             // --- ส่วนที่แก้ไข: เช็คภาษาปัจจุบันก่อนแสดงผล ---
             const currentLang = localStorage.getItem('language') || 'en';
             const prefix = (currentLang === 'th') ? 'เลกาซี' : 'Legacy';
             
             if (summaryTypeEl) {
                 summaryTypeEl.textContent = `${prefix} ${value}`;
             }
             
             // Update global data so translation works
             if(currentBookingData) currentBookingData.mealOption = `Legacy ${value}`; 
        }
    }
    // --- 3. Modal Logic ---
    const modalOverlay = document.getElementById('validation-modal-overlay');
    const modalMessage = document.getElementById('modal-message');
    const modalCloseBtn = document.getElementById('modal-close-btn');

    function showModal(missingFields) {
        if (!modalOverlay || !modalMessage) {
            alert('Please complete all required fields:\n' + missingFields.join('\n'));
            return;
        }

        let listHTML = `<p class="font-bold text-center mb-2" data-lang-key="modal_text_missing_info">Please complete the missing information/selections:</p><ul class="list-disc list-inside mx-auto text-left w-fit space-y-1">`;
        const uniqueMissing = [...new Set(missingFields)];
        uniqueMissing.forEach(field => {
            let cleanField = field.replace('(เงื่อนไข)', '').trim(); 
            // Normalize field names
            if (cleanField.includes('SELECT SEAT TYPE') || cleanField.includes('เลือกประเภทที่นั่ง')) cleanField = 'Seat Type Selection';
            if (cleanField.includes('SELECT FOOD PREFERENCE') || cleanField.includes('เลือกประเภทอาหาร')) cleanField = 'Food Preference Selection';
            if (cleanField.includes('SELECT FOOD ALLERGY') || cleanField.includes('เลือกอาหารที่แพ้')) cleanField = 'Food Allergy Selection';
            
            listHTML += `<li>${cleanField}</li>`;
        });
        listHTML += `</ul>`;
        
        modalMessage.innerHTML = listHTML;
        modalOverlay.classList.remove('hidden');
        modalOverlay.style.display = 'flex'; 
        
        // Translate modal content
        const currentLang = localStorage.getItem('language') || 'en';
        translatePage(currentLang);
    }

    function hideModal() {
        if (modalOverlay) {
            modalOverlay.classList.add('hidden');
            modalOverlay.style.display = 'none'; 
        }
    }
    
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', hideModal);
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            const modalContent = document.getElementById('validation-modal-content');
            if (e.target.id === 'validation-modal-overlay' || (modalContent && !modalContent.contains(e.target) && e.target !== modalContent)) {
                hideModal();
            }
        });
    }

    // --- 4. Core Validation Logic ---
    const inputFields = [
        document.getElementById('full_name'),
        document.getElementById('nationality'),
        document.getElementById('address'),
        document.getElementById('telephone'),
        document.getElementById('email'),
        document.getElementById('confirm_email'),
    ];

    const dropdownTogglesForValidation = [
        document.querySelector('[data-lang-key="form_seat_type"] + .custom-select-container .custom-select-toggle span'),
        document.querySelector('[data-lang-key="form_food_preference"] + .custom-select-container .custom-select-toggle span'),
        document.querySelector('[data-lang-key="form_food_allergy"] + .custom-select-container .custom-select-toggle span'),
    ];

    const defaultDropdownKeys = [
        'option_select_seat',
        'option_select_food',
        'option_select_allergy'
    ];

    function isFormFullyFilled() {
        let isFilled = true;
        let missingFields = [];

        // Check Inputs
        inputFields.forEach(input => {
            if (input) {
                if (input.value.trim() === '') {
                    isFilled = false;
                    input.classList.add('input-error'); 
                    const labelText = input.previousElementSibling ? input.previousElementSibling.textContent.trim() : input.id;
                    missingFields.push(labelText);
                } else {
                    input.classList.remove('input-error'); 
                }
            }
        });

        // Check Email Match
        const emailInput = document.getElementById('email');
        const confirmEmailInput = document.getElementById('confirm_email');
        if (emailInput && confirmEmailInput) {
             if (emailInput.value.trim() !== '' && confirmEmailInput.value.trim() !== '' && emailInput.value.trim() !== confirmEmailInput.value.trim()) {
                 isFilled = false;
                 emailInput.classList.add('input-error');
                 confirmEmailInput.classList.add('input-error');
                 missingFields.push("Confirm E-mail does not match");
             } else if (emailInput.value.trim() !== '' && confirmEmailInput.value.trim() !== '') {
                 if (emailInput.value.trim() === confirmEmailInput.value.trim()) {
                     confirmEmailInput.classList.remove('input-error');
                     emailInput.classList.remove('input-error');
                 }
             }
        }

        // Check Dropdowns
        dropdownTogglesForValidation.forEach((span) => {
            if (!span) return;
            const toggleBtn = span.closest('.custom-select-toggle'); 
            
            const langKey = span.getAttribute('data-lang-key');
            // If it still has the default lang key, it means nothing was selected
            if (langKey && defaultDropdownKeys.includes(langKey)) {
                isFilled = false;
                if(toggleBtn) toggleBtn.classList.add('input-error');
                missingFields.push(span.textContent.trim()); 
            } else {
                if(toggleBtn) toggleBtn.classList.remove('input-error');
            }
        });

        return { isFilled, missingFields };
    }

    const termsCheckbox = document.getElementById('terms-checkbox');
    const confirmBtn = document.getElementById('confirm-pay-btn');
    const confirmLink = document.getElementById('confirm-pay-link');

    function checkFormValidity() {
        const isTermsAgreed = termsCheckbox ? termsCheckbox.checked : false;
        if (confirmBtn) {
            confirmBtn.disabled = !isTermsAgreed;
        }
    }
    
    // Attach Input Listeners to clear errors
    inputFields.forEach(input => {
        if (input) {
            input.addEventListener('input', function() {
                if (this.value.trim() !== '') {
                    this.classList.remove('input-error');
                }
                if (this.id === 'email' || this.id === 'confirm_email') {
                     const e1 = document.getElementById('email');
                     const e2 = document.getElementById('confirm_email');
                     if(e1.value.trim() !== '' && e2.value.trim() !== '' && e1.value === e2.value) {
                         e1.classList.remove('input-error');
                         e2.classList.remove('input-error');
                     }
                }
                checkFormValidity();
                
                // Real-time update for Full Name to Summary
                if (this.id === 'full_name') {
                    const summaryGuestNameEl = document.querySelector('[data-lang-key="summary_guest_name"] + span');
                    if (summaryGuestNameEl) summaryGuestNameEl.textContent = this.value;
                }
            });
        }
    });

    if (termsCheckbox) termsCheckbox.addEventListener('change', checkFormValidity);

    if (confirmLink) {
        confirmLink.addEventListener('click', function(event) {
            const isTermsAgreed = termsCheckbox ? termsCheckbox.checked : false;
            
            if (!isTermsAgreed) {
                event.preventDefault(); 
                return;
            }

            const validationResult = isFormFullyFilled(); 

            if (!validationResult.isFilled) {
                event.preventDefault(); 
                if (validationResult.missingFields.length > 0) {
                    showModal(validationResult.missingFields);
                }
            }
        });
    }

    // --- 5. Initial Data Load & Display (The Core Fix) ---
    
    // Read from LocalStorage (key: khantokeBookingDetails)
    const savedDataJSON = localStorage.getItem('khantokeBookingDetails');
    
    if (savedDataJSON) {
        currentBookingData = JSON.parse(savedDataJSON);
        
        // Initial display update
        const currentLang = localStorage.getItem('language') || 'en';
        updateSummaryDisplay(currentLang);
        
        // Note: We are NOT removing the item immediately so reloads work, 
        // but typically you might clear it after successful payment.
    } else {
        // Fallback or empty state if no booking data found
        console.warn('No booking data found in LocalStorage.');
    }

    // --- Final UI Adjustments ---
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
    
    // Initial check
    checkFormValidity();

});ฟ