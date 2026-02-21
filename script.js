document.addEventListener('DOMContentLoaded', () => {
    // Fade-in animation on scroll using Intersection Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach(el => observer.observe(el));

    // Smooth Scroll for Navigation
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // IP Tracking & Data Storage
    let userIP = '127.0.0.1';
    fetch('https://api.ipify.org?format=json')
        .then(res => res.json())
        .then(data => { userIP = data.ip; })
        .catch(() => console.error('IP fetch failed'));

    const saveData = (type, data) => {
        const records = JSON.parse(localStorage.getItem('najot_records') || '[]');
        records.push({
            id: Date.now(),
            type,
            ...data,
            ip: userIP,
            timestamp: new Date().toLocaleString(),
            status: 'Online'
        });
        localStorage.setItem('najot_records', JSON.stringify(records));
        console.log('Data saved:', data);
    };

    // Header Background change on scroll
    const header = document.getElementById('main-header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // Contact Form Submission
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = {
                name: contactForm.querySelector('input[type="text"]').value,
                email: contactForm.querySelector('input[type="email"]').value,
                message: contactForm.querySelector('textarea').value
            };

            const btn = contactForm.querySelector('button');
            const originalText = btn.textContent;

            btn.textContent = 'Yuborilmoqda...';
            btn.disabled = true;

            setTimeout(() => {
                saveData('Bog\'lanish', formData);
                btn.textContent = 'Muvaffaqiyatli yuborildi!';
                btn.style.background = '#28a745';
                btn.style.borderColor = '#28a745';
                contactForm.reset();

                setTimeout(() => {
                    btn.textContent = originalText;
                    btn.style.background = '';
                    btn.style.borderColor = '';
                    btn.disabled = false;
                }, 3000);
            }, 1000);
        });
    }

    // Auth Modal Logic
    const authModal = document.getElementById('auth-modal');
    const navLoginBtn = document.getElementById('nav-login-btn');
    const heroRegisterBtn = document.getElementById('hero-register-btn');
    const closeModal = document.querySelector('.close-modal');
    const authTabs = document.querySelectorAll('.auth-tab');
    const authForms = document.querySelectorAll('.auth-form-container');

    const openModal = (tab = 'login-form') => {
        authModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        switchTab(tab);
    };

    const closeAuthModal = () => {
        authModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    };

    const switchTab = (targetId) => {
        authTabs.forEach(tab => {
            tab.classList.toggle('active', tab.dataset.target === targetId);
        });
        authForms.forEach(form => {
            form.classList.toggle('active', form.id === targetId);
        });
    };

    if (navLoginBtn) navLoginBtn.addEventListener('click', (e) => { e.preventDefault(); openModal('login-form'); });
    if (heroRegisterBtn) heroRegisterBtn.addEventListener('click', (e) => { e.preventDefault(); openModal('register-form'); });
    if (closeModal) closeModal.addEventListener('click', closeAuthModal);

    window.addEventListener('click', (e) => {
        if (e.target === authModal) closeAuthModal();
    });

    authTabs.forEach(tab => {
        tab.addEventListener('click', () => switchTab(tab.dataset.target));
    });

    // Login/Register Form Handling
    authForms.forEach(container => {
        const form = container.querySelector('form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const type = container.id === 'login-form' ? 'Kirish' : "Ro'yxatdan o'tish";
            const inputs = form.querySelectorAll('input');
            const data = {};
            inputs.forEach(input => {
                if (input.placeholder === 'F.I.SH') data.name = input.value;
                if (input.placeholder === 'Email') data.email = input.value;
                if (input.placeholder.includes('Sinf')) data.grade = input.value;
            });

            saveData(type, data);
            alert(`${type} muvaffaqiyatli yakunlandi!`);
            closeAuthModal();
            form.reset();
        });
    });
});
