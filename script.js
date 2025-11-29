// Main JavaScript file for Linguist Online Education Platform

// Language management
let currentLanguage = localStorage.getItem('language') || 'en';

// Initialize language on page load
document.addEventListener('DOMContentLoaded', function() {
    // Set HTML lang attribute
    document.documentElement.lang = currentLanguage;
    
    // Update active language button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.dataset.lang === currentLanguage) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
    
    // Load translations
    updateTranslations();
    
    // Initialize event listeners
    initializeEventListeners();
    
    // Initialize mobile menu
    initializeMobileMenu();
    
    // Initialize modals
    initializeModals();
});

// Update all translations on the page
function updateTranslations() {
    const lang = translations[currentLanguage];
    
    // Update all elements with data-i18n attribute
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.getAttribute('data-i18n');
        const keys = key.split('.');
        let value = lang;
        
        for (const k of keys) {
            if (value && value[k]) {
                value = value[k];
            } else {
                value = null;
                break;
            }
        }
        
        if (value !== null) {
            if (element.tagName === 'INPUT' && element.type !== 'submit') {
                element.placeholder = value;
            } else if (element.tagName === 'OPTION') {
                element.textContent = value;
            } else {
                element.textContent = value;
            }
        }
    });
    
    // Update select options
    updateSelectOptions();
}

// Update select options for level selection
function updateSelectOptions() {
    const select = document.getElementById('userLevel');
    if (select) {
        const lang = translations[currentLanguage];
        const options = select.querySelectorAll('option');
        if (options.length > 1) {
            options[1].textContent = lang.courses.beginner.title + ' (A1-A2)';
            options[2].textContent = lang.courses.intermediate.title + ' (B1-B2)';
            options[3].textContent = lang.courses.advanced.title + ' (C1-C2)';
        }
    }
}

// Language switcher
function initializeEventListeners() {
    // Language switcher buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const newLang = this.dataset.lang;
            currentLanguage = newLang;
            localStorage.setItem('language', newLang);
            document.documentElement.lang = newLang;
            
            // Update active button
            document.querySelectorAll('.lang-btn').forEach(b => {
                b.classList.remove('active');
            });
            this.classList.add('active');
            
            // Update translations
            updateTranslations();
        });
    });
    
    // Sign In button
    const signInBtn = document.getElementById('signInBtn');
    if (signInBtn) {
        signInBtn.addEventListener('click', function() {
            openModal('signInModal');
        });
    }
    
    // Create Profile button
    const createProfileBtn = document.getElementById('createProfileBtn');
    if (createProfileBtn) {
        createProfileBtn.addEventListener('click', function() {
            openModal('createProfileModal');
        });
    }
    
    // Start Writing button
    const startWritingBtn = document.getElementById('startWritingBtn');
    if (startWritingBtn) {
        startWritingBtn.addEventListener('click', function() {
            // In a real application, this would redirect to the writing interface
            alert(translations[currentLanguage].hero.startWriting + ' - ' + 
                  'This feature will be available soon!');
        });
    }
    
    // Info section buttons
    const infoCreateProfileBtn = document.getElementById('infoCreateProfileBtn');
    if (infoCreateProfileBtn) {
        infoCreateProfileBtn.addEventListener('click', function() {
            openModal('createProfileModal');
        });
    }
    
    const infoStartWritingBtn = document.getElementById('infoStartWritingBtn');
    if (infoStartWritingBtn) {
        infoStartWritingBtn.addEventListener('click', function() {
            // In a real application, this would redirect to the writing interface
            alert(translations[currentLanguage].hero.startWriting + ' - ' + 
                  'This feature will be available soon!');
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });
    
    // Download app buttons
    document.querySelectorAll('.download-btn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const isAppStore = this.classList.contains('app-store');
            const lang = translations[currentLanguage];
            
            if (isAppStore) {
                alert((currentLanguage === 'uz' ? 'App Store\'dan yuklab olish' : 
                      currentLanguage === 'ru' ? 'Скачать из App Store' : 
                      'Download from App Store') + ' - ' + 
                      (currentLanguage === 'uz' ? 'Tez orada mavjud bo\'ladi!' :
                      currentLanguage === 'ru' ? 'Скоро будет доступно!' :
                      'Coming soon!'));
            } else {
                alert((currentLanguage === 'uz' ? 'Google Play\'dan olish' :
                      currentLanguage === 'ru' ? 'Получить из Google Play' :
                      'Get from Google Play') + ' - ' +
                      (currentLanguage === 'uz' ? 'Tez orada mavjud bo\'ladi!' :
                      currentLanguage === 'ru' ? 'Скоро будет доступно!' :
                      'Coming soon!'));
            }
        });
    });
}

// Mobile menu functionality
function initializeMobileMenu() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navActions = document.querySelector('.nav-actions');
    
    if (mobileMenuToggle) {
        mobileMenuToggle.addEventListener('click', function() {
            const isOpen = navMenu.style.display === 'flex';
            
            if (isOpen) {
                navMenu.style.display = 'none';
                navActions.style.display = 'none';
                this.innerHTML = '<i class="fas fa-bars"></i>';
            } else {
                navMenu.style.display = 'flex';
                navMenu.style.flexDirection = 'column';
                navMenu.style.position = 'absolute';
                navMenu.style.top = '100%';
                navMenu.style.left = '0';
                navMenu.style.right = '0';
                navMenu.style.background = 'white';
                navMenu.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
                navMenu.style.padding = '1rem';
                navMenu.style.gap = '1rem';
                
                navActions.style.display = 'flex';
                navActions.style.flexDirection = 'column';
                navActions.style.position = 'absolute';
                navActions.style.top = 'calc(100% + ' + navMenu.offsetHeight + 'px)';
                navActions.style.left = '0';
                navActions.style.right = '0';
                navActions.style.background = 'white';
                navActions.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
                navActions.style.padding = '1rem';
                
                this.innerHTML = '<i class="fas fa-times"></i>';
            }
        });
    }
    
    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (mobileMenuToggle && navMenu && 
            !mobileMenuToggle.contains(e.target) && 
            !navMenu.contains(e.target) && 
            !navActions.contains(e.target) &&
            window.innerWidth <= 768) {
            navMenu.style.display = 'none';
            navActions.style.display = 'none';
            if (mobileMenuToggle) {
                mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
            }
        }
    });
}

// Modal functionality
function initializeModals() {
    // Get modals
    const signInModal = document.getElementById('signInModal');
    const createProfileModal = document.getElementById('createProfileModal');
    
    // Get close buttons
    const closeButtons = document.querySelectorAll('.close-modal');
    closeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            closeModal(modal.id);
        });
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            closeModal(e.target.id);
        }
    });
    
    // Switch between modals
    const switchToCreate = document.getElementById('switchToCreate');
    if (switchToCreate) {
        switchToCreate.addEventListener('click', function(e) {
            e.preventDefault();
            closeModal('signInModal');
            openModal('createProfileModal');
        });
    }
    
    const switchToSignIn = document.getElementById('switchToSignIn');
    if (switchToSignIn) {
        switchToSignIn.addEventListener('click', function(e) {
            e.preventDefault();
            closeModal('createProfileModal');
            openModal('signInModal');
        });
    }
    
    // Form submissions
    const signInForm = document.getElementById('signInForm');
    if (signInForm) {
        signInForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleSignIn();
        });
    }
    
    const createProfileForm = document.getElementById('createProfileForm');
    if (createProfileForm) {
        createProfileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleCreateProfile();
        });
    }
}

// Open modal
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

// Close modal
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
        
        // Reset form
        const form = modal.querySelector('form');
        if (form) {
            form.reset();
        }
    }
}

// Handle sign in
function handleSignIn() {
    const email = document.getElementById('signInEmail').value;
    const password = document.getElementById('signInPassword').value;
    
    // Basic validation
    if (!email || !password) {
        const lang = translations[currentLanguage];
        let message = '';
        if (currentLanguage === 'uz') {
            message = lang.modal.email + ' va ' + lang.modal.password + ' to\'ldirilishi shart';
        } else if (currentLanguage === 'ru') {
            message = lang.modal.email + ' и ' + lang.modal.password + ' обязательны для заполнения';
        } else {
            message = lang.modal.email + ' and ' + lang.modal.password + ' are required';
        }
        alert(message);
        return;
    }
    
    // In a real application, this would make an API call
    console.log('Sign In:', { email, password });
    
    // Simulate successful sign in
    const lang = translations[currentLanguage];
    let successMsg = '';
    if (currentLanguage === 'uz') {
        successMsg = lang.modal.signIn.title + ' muvaffaqiyatli!';
    } else if (currentLanguage === 'ru') {
        successMsg = lang.modal.signIn.title + ' успешно!';
    } else {
        successMsg = lang.modal.signIn.title + ' successful!';
    }
    alert(successMsg);
    closeModal('signInModal');
    
    // In a real application, redirect to dashboard
}

// Handle create profile
function handleCreateProfile() {
    const name = document.getElementById('createName').value;
    const email = document.getElementById('createEmail').value;
    const password = document.getElementById('createPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const level = document.getElementById('userLevel').value;
    
    // Validation
    const lang = translations[currentLanguage];
    if (!name || !email || !password || !confirmPassword || !level) {
        let message = '';
        if (currentLanguage === 'uz') {
            message = 'Iltimos, barcha maydonlarni to\'ldiring';
        } else if (currentLanguage === 'ru') {
            message = 'Пожалуйста, заполните все поля';
        } else {
            message = 'Please fill in all fields';
        }
        alert(message);
        return;
    }
    
    if (password !== confirmPassword) {
        let message = '';
        if (currentLanguage === 'uz') {
            message = lang.modal.password + ' mos kelmadi';
        } else if (currentLanguage === 'ru') {
            message = lang.modal.password + ' не совпадают';
        } else {
            message = lang.modal.password + 's do not match';
        }
        alert(message);
        return;
    }
    
    if (password.length < 8) {
        let message = '';
        if (currentLanguage === 'uz') {
            message = lang.modal.password + ' kamida 8 belgidan iborat bo\'lishi kerak';
        } else if (currentLanguage === 'ru') {
            message = lang.modal.password + ' должен содержать не менее 8 символов';
        } else {
            message = lang.modal.password + ' must be at least 8 characters';
        }
        alert(message);
        return;
    }
    
    // In a real application, this would make an API call
    console.log('Create Profile:', { name, email, password, level });
    
    // Simulate successful profile creation
    let successMsg = '';
    if (currentLanguage === 'uz') {
        successMsg = lang.modal.createProfile.title + ' muvaffaqiyatli yaratildi!';
    } else if (currentLanguage === 'ru') {
        successMsg = lang.modal.createProfile.title + ' успешно создан!';
    } else {
        successMsg = lang.modal.createProfile.title + ' created successfully!';
    }
    alert(successMsg);
    closeModal('createProfileModal');
    
    // In a real application, redirect to dashboard
}

// Handle window resize for mobile menu
window.addEventListener('resize', function() {
    const navMenu = document.querySelector('.nav-menu');
    const navActions = document.querySelector('.nav-actions');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    
    if (window.innerWidth > 768) {
        navMenu.style.display = '';
        navActions.style.display = '';
        if (mobileMenuToggle) {
            mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    }
});

// Add scroll effect to header
let lastScroll = 0;
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.15)';
    } else {
        header.style.boxShadow = 'var(--shadow)';
    }
    
    lastScroll = currentScroll;
});

// Add animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.feature-card, .course-card, .download-content');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

