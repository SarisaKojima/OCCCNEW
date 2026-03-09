// --- START: Main Script Logic ---
document.addEventListener('DOMContentLoaded', function () {

    // ==========================================================
    // --- COMMON LOGIC ---
    // ==========================================================

    function adjustForFixedHeader() {
        const header = document.querySelector('header');
        const mainContent = document.getElementById('main-content-wrapper');
        const aboutContent = document.getElementById('about-content-wrapper'); 
        if (header) {
            const headerHeight = header.offsetHeight;
            if (mainContent) mainContent.style.paddingTop = `${headerHeight}px`;
            if (aboutContent) aboutContent.style.paddingTop = `${headerHeight}px`;
        }
    }
    adjustForFixedHeader();
    window.addEventListener('resize', adjustForFixedHeader);
    window.addEventListener('load', adjustForFixedHeader);

    // *** อัปเดตฟังก์ชันแปลภาษา (รองรับ Text, Placeholder และ Value) ***
    function translatePage(lang) {
        const t = translations[lang];
        if (!t) return;

        // 1. แปลข้อความทั่วไป (innerHTML)
        document.querySelectorAll('[data-lang-key]').forEach(el => {
            const key = el.getAttribute('data-lang-key');
            if (t[key]) {
                el.innerHTML = t[key];
                lang === 'th' ? el.classList.add('font-thai') : el.classList.remove('font-thai');
            }
        });

        // 2. แปล Placeholder (ช่องกรอกข้อมูล)
        document.querySelectorAll('[data-lang-placeholder]').forEach(el => {
            const key = el.getAttribute('data-lang-placeholder');
            if (t[key]) el.placeholder = t[key];
        });

        // 3. (ใหม่) แปล Value (สำหรับช่อง Input ที่มีค่าอยู่แล้ว)
        document.querySelectorAll('[data-lang-value]').forEach(el => {
            const key = el.getAttribute('data-lang-value');
            if (t[key]) el.value = t[key];
        });

        // จัดการปุ่มเปลี่ยนภาษา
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

    // --- Menu Logic ---
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', function (event) {
            event.preventDefault();
            event.stopPropagation();
            const dropdownMenu = this.nextElementSibling;
            const isAlreadyOpen = dropdownMenu.classList.contains('open');
            document.querySelectorAll('.dropdown-menu').forEach(menu => menu.classList.remove('open'));
            if (!isAlreadyOpen) dropdownMenu.classList.add('open');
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

    // --- Accordion ---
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

    // --- FAB ---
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
            setTimeout(() => { showItems(submenuContainer); activeSubmenu = submenuContainer; }, 100);
        };
        const closeAllMenus = () => {
            fabActive = false;
            fabIcon.style.transform = 'rotate(0deg)';
            hideItems(level1Container); hideItems(aboutUsSubmenuContainer); hideItems(experienceSubmenuContainer);
            hideItems(reservationSubmenuContainer); hideItems(serviceSubmenuContainer); hideItems(venueSubmenuContainer);
            activeSubmenu = null;
        };
        fabBtn.addEventListener('click', function () {
            if (!fabActive) { fabActive = true; fabIcon.style.transform = 'rotate(45deg)'; showItems(level1Container); } 
            else { if (activeSubmenu) { hideItems(activeSubmenu); showItems(level1Container); activeSubmenu = null; } else { closeAllMenus(); } }
        });
        if (aboutUsTrigger) aboutUsTrigger.addEventListener('click', (e) => { e.stopPropagation(); openSubmenu(aboutUsSubmenuContainer); });
        if (experienceTrigger) experienceTrigger.addEventListener('click', (e) => { e.stopPropagation(); openSubmenu(experienceSubmenuContainer); });
        if (reservationTrigger) reservationTrigger.addEventListener('click', (e) => { e.stopPropagation(); openSubmenu(reservationSubmenuContainer); });
        if (serviceTrigger) serviceTrigger.addEventListener('click', (e) => { e.stopPropagation(); openSubmenu(serviceSubmenuContainer); });
        if (venueTrigger) venueTrigger.addEventListener('click', (e) => { e.stopPropagation(); openSubmenu(venueSubmenuContainer); });
        window.addEventListener('scroll', function () {
            const scrollY = window.scrollY || window.pageYOffset;
            const windowHeight = window.innerHeight;
            const bodyHeight = document.documentElement.scrollHeight;
            if (scrollY + windowHeight >= bodyHeight - 5) { fabContainer.style.transform = 'translateX(100px)'; } else { fabContainer.style.transform = 'translateX(0)'; }
        });
    }

    const menuPaperSound = document.getElementById('menu-paper-sound');
    const dropdownSound = document.getElementById('dropdown-sound');
    if (menuPaperSound) { document.querySelectorAll('.dropdown-toggle, nav > a[data-lang-key], .accordion-toggle-button, a[data-lang-key="nav_home"]').forEach(el => { el.addEventListener('mousedown', () => menuPaperSound.play().catch(() => {})); }); }
    if (dropdownSound) { document.querySelectorAll('.dropdown-menu a, .submenu-content a').forEach(el => { el.addEventListener('mousedown', () => dropdownSound.play().catch(() => {})); }); }
    const navLinks = document.querySelectorAll('header a, #mobile-menu a, #fab-container a');
    navLinks.forEach(link => {
        link.addEventListener('click', function (event) {
            const destinationUrl = this.href;
            if (this.target === '_blank' || !destinationUrl || destinationUrl.includes('#')) return;
            const isServiceNav = this.classList.contains('service-header-nav') && window.location.pathname.includes('service.html');
            const isVenueNav = this.classList.contains('venue-header-nav') && window.location.pathname.includes('venue.html');
            if (isServiceNav || isVenueNav) return;
            event.preventDefault();
            const mainContent = document.querySelector('main');
            if (mainContent) mainContent.classList.add('page-exit-animation');
            setTimeout(() => { window.location.href = destinationUrl; }, 500); 
        });
    });
    const modal = document.getElementById('image-modal');
    if (modal) {
        const modalImg = document.getElementById('modal-image');
        const closeModalBtn = document.getElementById('modal-close');
        document.body.addEventListener('click', function(event) {
            if (event.target.classList.contains('zoomable-image')) { modal.classList.remove('hidden'); modalImg.src = event.target.src; }
        });
        const hideModal = () => modal.classList.add('hidden');
        if(closeModalBtn) closeModalBtn.addEventListener('click', hideModal);
        modal.addEventListener('click', (e) => { if (e.target === modal) hideModal(); });
    }
    const fadeInSections = document.querySelectorAll('.fade-in-section');
    if (fadeInSections.length > 0) {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } });
        }, { threshold: 0.2 });
        fadeInSections.forEach(section => observer.observe(section));
    }
    const carousel = document.querySelector('#service-carousel');
    if (carousel) {
        const carouselContainer = carousel.querySelector('div');
        const cards = carouselContainer ? Array.from(carouselContainer.children) : [];
        const prevBtn = document.getElementById('service-prev');
        const nextBtn = document.getElementById('service-next');
        let visibleCards = 4, currentIndex = 0;
        function updateVisibleCards() {
            if (window.innerWidth < 640) visibleCards = 1; else if (window.innerWidth < 1024) visibleCards = 2; else if (window.innerWidth < 1280) visibleCards = 3; else visibleCards = 4;
        }
        function updateCarousel() {
            if (!cards.length) return;
            updateVisibleCards();
            const cardWidth = cards[0].offsetWidth;
            if(carouselContainer) carouselContainer.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
            if (prevBtn) prevBtn.disabled = currentIndex === 0;
            if (nextBtn) nextBtn.disabled = currentIndex >= cards.length - visibleCards;
        }
        if (prevBtn && nextBtn && carouselContainer) {
            prevBtn.addEventListener('click', () => { if (currentIndex > 0) { currentIndex--; updateCarousel(); } });
            nextBtn.addEventListener('click', () => { if (currentIndex < cards.length - visibleCards) { currentIndex++; updateCarousel(); } });
            window.addEventListener('resize', () => { currentIndex = 0; updateCarousel(); });
            updateCarousel();
        }
    }
    const copyBtn = document.getElementById('copy-code-btn');
    if (copyBtn) {
        const promoCode = document.getElementById('promo-code');
        copyBtn.addEventListener('click', function () {
            navigator.clipboard.writeText(promoCode.textContent.trim()).then(() => {
                const originalText = copyBtn.textContent;
                copyBtn.textContent = 'COPIED!';
                setTimeout(() => { copyBtn.textContent = originalText; }, 1200);
            });
        });
    }

    // ==========================================================
    // --- NEW: Hero Animation Modal Logic (Updated for Translation) ---
    // ==========================================================
    const quotationModal = document.getElementById('quotation-modal');
    const cardContainer = document.getElementById('quotation-card-container');
    const modalImg = document.getElementById('modal-header-image');
    const formContent = document.getElementById('modal-form-content');
    const closeQuotationBtn = document.getElementById('close-quotation-modal');
    const quotationForm = document.getElementById('quotation-form');
    const quotationButtons = document.querySelectorAll('.open-quotation-modal');
    const scrollIndicator = document.getElementById('scroll-indicator');

    let activeCardWrapper = null;

    // --- แผนที่จับคู่ชื่อภาษาอังกฤษจากปุ่ม -> คีย์คำแปล ---
    const subjectKeyMap = {
        "WEDDING": "subject_wedding",
        "VENUE RENTAL": "subject_venue",
        "GATHERING": "subject_gathering"
    };

    function checkScroll() {
        if (!quotationForm || !scrollIndicator) return;
        const maxScroll = quotationForm.scrollHeight - quotationForm.clientHeight;
        if (maxScroll <= 0 || quotationForm.scrollTop >= maxScroll - 30) {
            scrollIndicator.classList.add('opacity-0');
        } else {
            scrollIndicator.classList.remove('opacity-0');
        }
    }

    function openQuotationModal(btn) {
        const cardWrapper = btn.closest('.service-card-wrapper');
        const cardImg = cardWrapper.querySelector('.service-card-img');
        const rawSubject = btn.getAttribute('data-subject'); // รับค่า "WEDDING", "VENUE RENTAL"...

        if (!cardWrapper || !quotationModal) return;

        activeCardWrapper = cardWrapper;
        const rect = cardWrapper.getBoundingClientRect();

        // --- ส่วนที่อัปเดต: ตั้งค่าคำแปลให้กับ Input ---
        const modalInput = document.getElementById('modal-subject');
        
        // 1. หาคีย์คำแปลจาก Map
        const translationKey = subjectKeyMap[rawSubject];
        
        if (translationKey) {
            // 2. ฝังคีย์ลงใน attribute เพื่อให้ฟังก์ชัน translatePage รู้ว่าต้องแปลตัวนี้
            modalInput.setAttribute('data-lang-value', translationKey);

            // 3. แปลทันที ณ ตอนเปิด (สำหรับภาษาปัจจุบัน)
            const curLang = localStorage.getItem('language') || 'en';
            if (translations[curLang] && translations[curLang][translationKey]) {
                modalInput.value = translations[curLang][translationKey];
            } else {
                modalInput.value = rawSubject; // ถ้าหาคำแปลไม่เจอ ใช้คำเดิม
            }
        } else {
            // ถ้าไม่อยู่ใน Map (กรณีอื่นๆ) ให้ใช้ค่าเดิมและลบ attribute แปลออก
            modalInput.value = rawSubject;
            modalInput.removeAttribute('data-lang-value');
        }
        // ---------------------------------------------

        modalImg.src = cardImg.src;

        quotationModal.classList.remove('hidden');
        cardContainer.style.transition = 'none';
        cardContainer.style.opacity = '1';
        cardContainer.style.position = 'fixed';
        cardContainer.style.top = `${rect.top}px`;
        cardContainer.style.left = `${rect.left}px`;
        cardContainer.style.width = `${rect.width}px`;
        cardContainer.style.height = `${rect.height}px`;

        formContent.style.opacity = '0';
        
        if(quotationForm) quotationForm.scrollTop = 0;
        if(scrollIndicator) scrollIndicator.classList.add('opacity-0');

        requestAnimationFrame(() => {
            activeCardWrapper.style.opacity = '0'; 

            requestAnimationFrame(() => {
                cardContainer.style.transition = 'all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)';
                
                const isMobile = window.innerWidth < 768;
                let targetWidth = isMobile ? window.innerWidth * 0.95 : 900;
                let targetHeight = isMobile ? window.innerHeight * 0.95 : 850;

                if (targetWidth > window.innerWidth) targetWidth = window.innerWidth * 0.95;
                if (targetHeight > window.innerHeight) targetHeight = window.innerHeight * 0.95;

                const targetTop = (window.innerHeight - targetHeight) / 2;
                const targetLeft = (window.innerWidth - targetWidth) / 2;

                cardContainer.style.top = `${targetTop}px`;
                cardContainer.style.left = `${targetLeft}px`;
                cardContainer.style.width = `${targetWidth}px`;
                cardContainer.style.height = `${targetHeight}px`;

                setTimeout(() => {
                    formContent.style.opacity = '1';
                    checkScroll();
                }, 300);
            });
        });
    }

    function closeQuotationModal() {
        if (!quotationModal || !activeCardWrapper) return;

        formContent.style.opacity = '0';
        if(scrollIndicator) scrollIndicator.classList.add('opacity-0');

        const currentRect = activeCardWrapper.getBoundingClientRect();

        cardContainer.style.top = `${currentRect.top}px`;
        cardContainer.style.left = `${currentRect.left}px`;
        cardContainer.style.width = `${currentRect.width}px`;
        cardContainer.style.height = `${currentRect.height}px`;

        setTimeout(() => {
            quotationModal.classList.add('hidden');
            activeCardWrapper.style.opacity = '1'; 
            activeCardWrapper = null;
        }, 500);
    }

    quotationButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openQuotationModal(btn);
        });
    });

    if (closeQuotationBtn) closeQuotationBtn.addEventListener('click', closeQuotationModal);
    
    if (quotationForm) {
        quotationForm.addEventListener('scroll', checkScroll);
        window.addEventListener('resize', checkScroll);
    }

    // ==========================================================
    // --- Send Mail Logic (With Dynamic Translations) ---
    // ==========================================================
    if (quotationForm) {
        quotationForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const recipient = document.getElementById('modal-recipient').value;
            const rawSubject = "Quotation for " + document.getElementById('modal-subject').value;
            const subject = encodeURIComponent(rawSubject);
            const name = document.getElementById('modal-name').value;
            const message = document.getElementById('modal-message').value;
            const bodyContent = `Name: ${name}\n\nDetails:\n${message}`;
            const body = encodeURIComponent(bodyContent);

            const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${subject}&body=${body}`;
            const mailtoLink = `mailto:${recipient}?subject=${subject}&body=${body}`;
            
            closeQuotationModal();

            const isMobile = window.innerWidth < 768;
            
            // ดึงคำแปลภาษาปัจจุบัน
            const curLang = localStorage.getItem('language') || 'en';
            const t = translations[curLang] || translations['en'];

            Swal.fire({
                title: t.swal_title || 'Ready to Send',
                text: t.swal_text || 'Click the button below to send your request.',
                icon: isMobile ? 'info' : 'question',
                backdrop: false, 
                showCancelButton: true,
                showDenyButton: false,
                confirmButtonText: isMobile ? t.swal_btn_app : `<i class="fa fa-google"></i> ${t.swal_btn_gmail}`,
                confirmButtonColor: isMobile ? '#000000' : '#EA4335',
                cancelButtonText: t.swal_btn_cancel,
                cancelButtonColor: '#6e7881',
                reverseButtons: true,
                customClass: {
                    popup: 'my-custom-swal-popup',
                    title: 'my-custom-swal-title',
                    htmlContainer: 'my-custom-swal-content'
                }
            }).then((result) => {
                if (result.isConfirmed) {
                    if (isMobile) window.location.href = mailtoLink;
                    else window.open(gmailLink, '_blank');
                    quotationForm.reset(); 
                } 
            });
        });
    }
});