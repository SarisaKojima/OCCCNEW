// --- START: Main Script Logic ---
document.addEventListener('DOMContentLoaded', function () {

    // ==========================================================
    // --- COMMON LOGIC (สำหรับทุกหน้า) ---
    // ==========================================================

    function translatePage(lang) {
        const translationSection = translations[lang];
        if (!translationSection) return;

        // 1. แปลข้อความทั่วไป (Text Content)
        document.querySelectorAll('[data-lang-key]').forEach(el => {
            const key = el.getAttribute('data-lang-key');
            if (translationSection[key]) {
                el.innerHTML = translationSection[key];
                // จัดการฟอนต์ไทย
                if (lang === 'th') {
                    el.classList.add('font-thai');
                } else {
                    el.classList.remove('font-thai');
                }
            }
        });

        // 2. [เพิ่มใหม่] แปล Placeholder (ข้อความจางๆ ในช่องกรอก)
        document.querySelectorAll('[data-lang-placeholder]').forEach(el => {
            const key = el.getAttribute('data-lang-placeholder');
            if (translationSection[key]) {
                el.placeholder = translationSection[key];
            }
        });

        // 3. [เพิ่มใหม่] แปล Value (สำหรับช่อง Subject ที่มีค่าค้างไว้)
        document.querySelectorAll('[data-lang-value]').forEach(el => {
            const key = el.getAttribute('data-lang-value');
            if (translationSection[key]) {
                el.value = translationSection[key];
            }
        });

        // จัดการปุ่มเปลี่ยนภาษา (Active State)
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
        const hideItems = (container) => { if (!container) return; container.classList.add('opacity-0', 'pointer-events-none'); container.querySelectorAll('.fab-item-wrapper').forEach((wrapper) => { wrapper.style.transitionDelay = '0ms'; wrapper.classList.add('fab-item-hidden', 'pointer-events-none'); }); };
        const showItems = (container) => { if (!container) return; const wrappers = Array.from(container.querySelectorAll('.fab-item-wrapper')); container.classList.remove('opacity-0', 'pointer-events-none'); wrappers.slice().reverse().forEach((wrapper, i) => { wrapper.style.transitionDelay = (i * 60) + 'ms'; wrapper.classList.remove('fab-item-hidden', 'pointer-events-none'); }); };
        const openSubmenu = (submenuContainer) => { hideItems(level1Container); setTimeout(() => { showItems(submenuContainer); activeSubmenu = submenuContainer; }, 100); };
        const closeAllMenus = () => { fabActive = false; fabIcon.style.transform = 'rotate(0deg)'; hideItems(level1Container); hideItems(aboutUsSubmenuContainer); hideItems(experienceSubmenuContainer); hideItems(reservationSubmenuContainer); hideItems(serviceSubmenuContainer); hideItems(venueSubmenuContainer); activeSubmenu = null; };
        fabBtn.addEventListener('click', function () { if (!fabActive) { fabActive = true; fabIcon.style.transform = 'rotate(45deg)'; showItems(level1Container); } else { if (activeSubmenu) { hideItems(activeSubmenu); showItems(level1Container); activeSubmenu = null; } else { closeAllMenus(); } } });
        if (aboutUsTrigger) { aboutUsTrigger.addEventListener('click', (e) => { e.stopPropagation(); openSubmenu(aboutUsSubmenuContainer); }); }
        if (experienceTrigger) { experienceTrigger.addEventListener('click', (e) => { e.stopPropagation(); openSubmenu(experienceSubmenuContainer); }); }
        if (reservationTrigger) { reservationTrigger.addEventListener('click', (e) => { e.stopPropagation(); openSubmenu(reservationSubmenuContainer); }); }
        if (serviceTrigger) { serviceTrigger.addEventListener('click', (e) => { e.stopPropagation(); openSubmenu(serviceSubmenuContainer); }); }
        if (venueTrigger) { venueTrigger.addEventListener('click', (e) => { e.stopPropagation(); openSubmenu(venueSubmenuContainer); }); }
        window.addEventListener('scroll', function () { const scrollY = window.scrollY || window.pageYOffset; const windowHeight = window.innerHeight; const bodyHeight = document.documentElement.scrollHeight; if (scrollY + windowHeight >= bodyHeight - 5) { fabContainer.style.transform = 'translateX(100px)'; } else { fabContainer.style.transform = 'translateX(0)'; } });
    }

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
    // --- SERVICE PAGE-SPECIFIC LOGIC (แก้ไขให้ Animation เล่นทุกกรณี) ---
    // ==========================================================
    
    const serviceContentAreaForServicePage = document.getElementById('service-content-area');
    const isServicePage = window.location.pathname.includes('service.html');

    if (serviceContentAreaForServicePage && isServicePage) {
        const allServiceContent = document.querySelectorAll('.service-content');
        const dropdownLabel = document.getElementById('service-dropdown-label');

        // --- ฟังก์ชันหลักในการเลือกบริการและเล่น Animation ---
        const selectService = (selectedValue) => {
            const currentVisibleContent = document.querySelector('.service-content.visible');
            if (currentVisibleContent) currentVisibleContent.classList.remove('visible');
            
            // --- Logic Reset Michelin Text (ซ่อนก่อน) ---
            const michelinText = document.getElementById('euang-michelin-text');
            if (michelinText) {
                michelinText.style.transition = 'none'; // ปิด transition ชั่วคราวเพื่อรีเซ็ตทันที
                michelinText.classList.remove('opacity-100', 'translate-x-0');
                michelinText.classList.add('opacity-0', 'translate-x-20');
            }
            // ------------------------------------------

            setTimeout(() => {
                allServiceContent.forEach(content => {
                    const isTarget = content.id === `${selectedValue}-content`;
                    content.classList.toggle('active', isTarget);
                    
                    if (isTarget) {
                        // บังคับ Reflow (เพื่อให้ Browser รู้ว่า Element โผล่มาแล้ว ก่อนจะเล่น Animation)
                        void content.offsetWidth; 

                        setTimeout(() => {
                            content.classList.add('visible');

                            // --- Logic Play Michelin Animation (ถ้าเป็นหน้า Euang) ---
                            if (selectedValue === 'euang' && michelinText) {
                                requestAnimationFrame(() => {
                                    requestAnimationFrame(() => {
                                        michelinText.style.transition = ''; // เปิด transition กลับมา
                                        michelinText.classList.remove('opacity-0', 'translate-x-20');
                                        michelinText.classList.add('opacity-100', 'translate-x-0');
                                    });
                                });
                            }
                            // ----------------------------------------------------
                        }, 50);
                    }
                });
            }, 400);

            const url = new URL(window.location);
            url.searchParams.set('service', selectedValue);
            window.history.pushState({}, '', url);
            localStorage.setItem('selectedService', selectedValue);
        };

        // --- Dropdown Logic ---
        const dropdownContainer = document.getElementById('custom-service-dropdown');
        if (dropdownContainer) {
            const dropdownButton = document.getElementById('service-dropdown-button');
            const dropdownMenu = document.getElementById('service-dropdown-menu');
            const dropdownArrow = document.getElementById('service-dropdown-arrow');
            const menuItems = dropdownMenu.querySelectorAll('a');
            const toggleMenu = () => {
                dropdownMenu.classList.toggle('open');
                dropdownArrow.classList.toggle('rotate-180');
            };
            dropdownButton.addEventListener('click', (e) => { e.stopPropagation(); toggleMenu(); });
            menuItems.forEach(item => {
                item.addEventListener('click', function(e) {
                    e.preventDefault();
                    const selectedValue = this.getAttribute('data-value');
                    dropdownLabel.textContent = this.textContent;
                    selectService(selectedValue);
                    toggleMenu();
                });
            });
            window.addEventListener('click', (e) => {
                if (!dropdownContainer.contains(e.target) && dropdownMenu.classList.contains('open')) {
                    toggleMenu();
                }
            });
        }

        // --- Pill Buttons Logic ---
        const pillContainerForPC = document.getElementById('pill-carousel-container');
        if (pillContainerForPC) {
            const serviceButtons = pillContainerForPC.querySelectorAll('.service-nav-btn');
            serviceButtons.forEach(button => {
                button.addEventListener('click', function() {
                    const value = this.getAttribute('data-value');
                    selectService(value);
                    serviceButtons.forEach(btn => btn.classList.remove('active'));
                    this.classList.add('active');
                });
            });
        }

        // --- Header Navigation Logic ---
        const serviceHeaderNavLinks = document.querySelectorAll('.service-header-nav');
        serviceHeaderNavLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                if (window.location.pathname.includes('service.html')) {
                    e.preventDefault();
                    const selectedValue = this.getAttribute('data-target-service');
                    selectService(selectedValue);
                    document.querySelectorAll('#pill-carousel-container .service-nav-btn').forEach(btn => {
                        btn.classList.toggle('active', btn.getAttribute('data-value') === selectedValue);
                    });
                    if (dropdownLabel) {
                         const targetMenuItem = document.querySelector(`#service-dropdown-menu a[data-value="${selectedValue}"]`);
                         if(targetMenuItem) dropdownLabel.textContent = targetMenuItem.textContent;
                    }
                    const mobileMenu = document.getElementById('mobile-menu');
                    if (mobileMenu && !mobileMenu.classList.contains('translate-x-full')) {
                        closeMenu(); 
                    }
                    document.querySelectorAll('.dropdown-menu').forEach(menu => menu.classList.remove('open'));
                }
            });
        });

        // --- *** ส่วนสำคัญ: Initial Load Logic (ทำงานเมื่อเปิดหน้าใหม่/รีโหลด) *** ---
        const urlParams = new URLSearchParams(window.location.search);
        const serviceFromUrl = urlParams.get('service');
        const savedService = localStorage.getItem('selectedService');
        const initialService = serviceFromUrl || savedService || 'khantoke';
        
        // 1. ตั้งค่าแสดงผลเริ่มต้น
        allServiceContent.forEach(content => {
            const isTarget = content.id === `${initialService}-content`;
            content.classList.toggle('active', isTarget);
            content.classList.toggle('visible', isTarget);
        });

        // 2. ตั้งค่าปุ่ม Active
        const initialActiveButton = document.querySelector(`.service-nav-btn[data-value="${initialService}"]`);
        if (initialActiveButton) {
            document.querySelectorAll('.service-nav-btn').forEach(btn => btn.classList.remove('active'));
            initialActiveButton.classList.add('active');
        }
        const initialActiveMenuItem = document.querySelector(`#service-dropdown-menu a[data-value="${initialService}"]`);
        if (initialActiveMenuItem && dropdownLabel) {
            dropdownLabel.textContent = initialActiveMenuItem.textContent;
        }

        // 3. *** สั่งเล่น Animation ทันที ถ้าเปิดมาที่หน้า Euang ***
        if (initialService === 'euang') {
            const michelinText = document.getElementById('euang-michelin-text');
            if (michelinText) {
                // เซ็ตค่าเริ่มต้น (ซ่อนและดันไปขวา)
                michelinText.classList.remove('opacity-100', 'translate-x-0');
                michelinText.classList.add('opacity-0', 'translate-x-20');
                
                // สั่งให้เล่น Animation หลังจากโหลดหน้าเสร็จเล็กน้อย
                setTimeout(() => {
                    michelinText.style.transition = 'all 1s ease-out'; // เปิด Transition
                    michelinText.classList.remove('opacity-0', 'translate-x-20');
                    michelinText.classList.add('opacity-100', 'translate-x-0');
                }, 500); 
            }
        }
        // -------------------------------------------------------------
    }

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

    // --- VENUE INLINE FORM LOGIC + INDEX STYLE POPUP ---

    const btnVenueQuote = document.getElementById('btn-venue-quote');
    const btnVenueBack = document.getElementById('btn-venue-back');
    const venueTextContent = document.getElementById('venue-text-content');
    const venueFormContent = document.getElementById('venue-form-content');
    const venueForm = document.getElementById('venue-inline-form');

    if (btnVenueQuote && venueTextContent && venueFormContent) {
        
        // 1. กดปุ่ม GET QUOTATION -> เลื่อนข้อความออก, เลื่อนฟอร์มเข้า
        btnVenueQuote.addEventListener('click', (e) => {
            e.preventDefault();
            venueTextContent.classList.add('-translate-x-full', 'opacity-0', 'pointer-events-none');
            venueFormContent.classList.remove('translate-x-full', 'opacity-0', 'pointer-events-none');
        });

        // 2. กดปุ่ม BACK -> เลื่อนฟอร์มออก, เลื่อนข้อความเข้า
        btnVenueBack.addEventListener('click', (e) => {
            e.preventDefault();
            venueTextContent.classList.remove('-translate-x-full', 'opacity-0', 'pointer-events-none');
            venueFormContent.classList.add('translate-x-full', 'opacity-0', 'pointer-events-none');
        });

        // 3. กดส่งฟอร์ม -> แสดง Popup แจ้งเตือน (เหมือนหน้า Index เป๊ะ)
        if (venueForm) {
            venueForm.addEventListener('submit', function(e) {
                e.preventDefault();

                const recipient = document.getElementById('v-recipient').value;
                const rawSubject = document.getElementById('v-subject').value;
                const name = document.getElementById('v-name').value;
                const message = document.getElementById('v-message').value;

                // เตรียมลิงก์ส่งอีเมล
                const subject = encodeURIComponent(rawSubject + " - " + name);
                const bodyContent = `Name: ${name}\n\nDetails:\n${message}`;
                const body = encodeURIComponent(bodyContent);

                const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${subject}&body=${body}`;
                const mailtoLink = `mailto:${recipient}?subject=${subject}&body=${body}`;

                // เช็คว่าเป็นมือถือหรือไม่
                const isMobile = window.innerWidth < 768;
                const curLang = localStorage.getItem('language') || 'en';

                // ตั้งค่าข้อความและปุ่มตามอุปกรณ์ (เหมือนในรูป)
                let titleText = 'READY TO SEND';
                let bodyText = 'Click the button below to send your request.';
                let confirmBtnText = isMobile ? 'Open Email App' : 'Open Gmail (Web)';
                let confirmBtnColor = isMobile ? '#000000' : '#EA4335'; // มือถือสีดำ, PC สีแดง
                let cancelBtnText = 'Cancel';
                let iconType = isMobile ? 'info' : 'question'; // มือถือตัว i, PC ตัว ?

                // กรณีภาษาไทย (ถ้าต้องการ)
                if (curLang === 'th') {
                    titleText = 'พร้อมส่ง';
                    bodyText = 'คลิกปุ่มด้านล่างเพื่อยืนยันการส่ง';
                    confirmBtnText = isMobile ? 'เปิดแอปอีเมล' : 'เปิด Gmail (เว็บ)';
                    cancelBtnText = 'ยกเลิก';
                }

                // เรียก SweetAlert
                Swal.fire({
                    title: titleText,
                    text: bodyText,
                    icon: iconType,
                    showCancelButton: true,
                    confirmButtonText: confirmBtnText,
                    confirmButtonColor: confirmBtnColor, // สีปุ่มเปลี่ยนตามอุปกรณ์
                    cancelButtonText: cancelBtnText,
                    cancelButtonColor: '#6c757d', // สีเทา
                    reverseButtons: true, // ปุ่มยืนยันอยู่ขวา
                    customClass: {
                        popup: 'my-custom-swal-popup',
                        title: 'my-custom-swal-title',
                        htmlContainer: 'my-custom-swal-content'
                    }
                }).then((result) => {
                    if (result.isConfirmed) {
                        if (isMobile) {
                            window.location.href = mailtoLink;
                        } else {
                            window.open(gmailLink, '_blank');
                        }
                        // ส่งเสร็จแล้วเลื่อนกลับหน้าเดิม
                        btnVenueBack.click();
                        venueForm.reset();
                    }
                });
            });
        }
    }
});