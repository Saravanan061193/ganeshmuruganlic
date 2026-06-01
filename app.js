document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. STICKY HEADER & BACK TO TOP BUTTON
       ========================================================================== */
    const siteHeader = document.getElementById('siteHeader');
    const backToTop = document.getElementById('backToTop');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            siteHeader.classList.add('scrolled');
        } else {
            siteHeader.classList.remove('scrolled');
        }
        
        if (window.scrollY > 400) {
            backToTop.classList.add('active');
        } else {
            backToTop.classList.remove('active');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    /* ==========================================================================
       2. MOBILE DRAWER NAVIGATION MENU
       ========================================================================== */
    const mobileToggle = document.getElementById('mobileToggle');
    const navMenu = document.getElementById('navMenu');
    const menuOverlay = document.getElementById('menuOverlay');
    const navLinks = document.querySelectorAll('.nav-link');

    function toggleMenu() {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        menuOverlay.classList.toggle('active');
        document.body.classList.toggle('overflow-hidden');
    }

    function closeMenu() {
        mobileToggle.classList.remove('active');
        navMenu.classList.remove('active');
        menuOverlay.classList.remove('active');
        document.body.classList.remove('overflow-hidden');
    }

    mobileToggle.addEventListener('click', toggleMenu);
    menuOverlay.addEventListener('click', closeMenu);
    
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    /* ==========================================================================
       3. ACTIVE SCROLL SPY
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    
    window.addEventListener('scroll', () => {
        let currentSectionId = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       4. CLIENT GALLERY LIGHTBOX PREVIEW
       ========================================================================== */
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');

    let currentImgIndex = 0;
    const galleryImages = [];

    // Pre-populate gallery image objects
    galleryItems.forEach((item, index) => {
        const imgSrc = item.getAttribute('data-src');
        const imgTitle = item.querySelector('.gal-meta h4').innerText;
        const imgDesc = item.querySelector('.gal-meta p').innerText;
        
        galleryImages.push({
            src: imgSrc,
            caption: `${imgTitle} - ${imgDesc}`
        });

        item.addEventListener('click', () => {
            currentImgIndex = index;
            openLightbox();
        });
    });

    function openLightbox() {
        updateLightboxContent();
        lightboxModal.classList.add('active');
        document.body.classList.add('overflow-hidden');
    }

    function closeLightbox() {
        lightboxModal.classList.remove('active');
        document.body.classList.remove('overflow-hidden');
    }

    function updateLightboxContent() {
        const activeImg = galleryImages[currentImgIndex];
        lightboxImg.src = activeImg.src;
        lightboxImg.alt = activeImg.caption;
        lightboxCaption.innerText = activeImg.caption;
    }

    function nextImage() {
        currentImgIndex = (currentImgIndex + 1) % galleryImages.length;
        updateLightboxContent();
    }

    function prevImage() {
        currentImgIndex = (currentImgIndex - 1 + galleryImages.length) % galleryImages.length;
        updateLightboxContent();
    }

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', nextImage);
    lightboxPrev.addEventListener('click', prevImage);

    // Close on overlay background click
    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            closeLightbox();
        }
    });

    // Keyboard Accessibility controls
    document.addEventListener('keydown', (e) => {
        if (!lightboxModal.classList.contains('active')) return;
        
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'ArrowLeft') prevImage();
    });

    /* ==========================================================================
       5. CONTACT FORM VALIDATION & SUCCESS MODAL STATE
       ========================================================================== */
    const insuranceForm = document.getElementById('insuranceForm');
    const formName = document.getElementById('formName');
    const formPhone = document.getElementById('formPhone');
    const formRequirement = document.getElementById('formRequirement');
    const submitBtn = document.getElementById('submitBtn');
    
    // Error indicators
    const nameError = document.getElementById('nameError');
    const phoneError = document.getElementById('phoneError');
    const reqError = document.getElementById('reqError');

    // Success popup modal nodes
    const successModal = document.getElementById('successModal');
    const successModalCloseBtn = document.getElementById('successModalCloseBtn');

    // Clear validation borders on keyup / change
    [formName, formPhone, formRequirement].forEach(input => {
        input.addEventListener('input', () => {
            const parent = input.closest('.form-group');
            if (parent) parent.classList.remove('invalid');
        });
    });

    insuranceForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        
        // 1. Validate Name
        if (formName.value.trim() === '') {
            formName.closest('.form-group').classList.add('invalid');
            isValid = false;
        }

        // 2. Validate Phone (Needs to be a clean 10-digit number)
        const phoneRegex = /^[6-9]\d{9}$/; // Standard Indian Mobile Formats
        const sanitizedPhone = formPhone.value.trim().replace(/\s+/g, '');
        if (!phoneRegex.test(sanitizedPhone)) {
            formPhone.closest('.form-group').classList.add('invalid');
            isValid = false;
        }

        // 3. Validate Selection
        if (formRequirement.value === '') {
            formRequirement.closest('.form-group').classList.add('invalid');
            isValid = false;
        }

        if (!isValid) return;

        // Visual loading simulation
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        const nameVal = formName.value.trim();
        const phoneVal = formPhone.value.trim().replace(/\s+/g, '');
        const reqVal = formRequirement.value;

        setTimeout(() => {
            // Remove loading indicators
            submitBtn.classList.remove('loading');
            submitBtn.disabled = false;
            
            // 1. Trigger formatted Mail client launch
            const emailSubject = `Insurance Inquiry - ${nameVal}`;
            const emailBody = `Hello S. Ganesh Murugan,\n\nYou have received a new insurance consultation request from your website:\n\n* Client Name: ${nameVal}\n* Mobile Number: ${phoneVal}\n* Requirement: ${reqVal}\n\nPlease contact this client back as soon as possible.\n\nBest Regards,\nGanesan Associates Portal`;
            
            const mailToUrl = `mailto:ganeshmuruganlic@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
            
            // Open user's default email client
            window.location.href = mailToUrl;
            
            // 2. Set dynamic direct WhatsApp link on success modal connect button
            const waMsg = `Hello S. Ganesh Murugan,\nI just submitted a consultation request on your website.\n\n*Inquiry Details:*\n*Name:* ${nameVal}\n*Phone:* ${phoneVal}\n*Requirement:* ${reqVal}\n\nPlease contact me soon.`;
            const waSuccessBtn = document.querySelector('.btn-whatsapp-success');
            if (waSuccessBtn) {
                waSuccessBtn.href = `https://wa.me/9171938991?text=${encodeURIComponent(waMsg)}`;
            }

            // Clear inputs
            insuranceForm.reset();
            
            // Display success modal overlay
            successModal.classList.add('active');
            document.body.classList.add('overflow-hidden');
        }, 1200);
    });

    // Close success overlay handlers
    function closeSuccess() {
        successModal.classList.remove('active');
        document.body.classList.remove('overflow-hidden');
    }

    successModalCloseBtn.addEventListener('click', closeSuccess);
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) {
            closeSuccess();
        }
    });

});
