// Theme Management
class ThemeManager {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 'dark';
        this.init();
    }

    init() {
        this.setTheme(this.currentTheme);
        this.bindEvents();
    }

    setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        this.currentTheme = theme;
        localStorage.setItem('theme', theme);
        
        const themeBtn = document.getElementById('theme-btn');
        const icon = themeBtn.querySelector('i');
        
        if (theme === 'dark') {
            icon.className = 'fas fa-moon';
        } else {
            icon.className = 'fas fa-sun';
        }
    }

    toggleTheme() {
        const newTheme = this.currentTheme === 'dark' ? 'light' : 'dark';
        this.setTheme(newTheme);
    }

    bindEvents() {
        const themeBtn = document.getElementById('theme-btn');
        themeBtn.addEventListener('click', () => this.toggleTheme());
    }
}

// Language Management
class LanguageManager {
    constructor() {
        this.currentLanguage = localStorage.getItem('language') || 'ar';
        this.init();
    }

    init() {
        this.setLanguage(this.currentLanguage);
        this.bindEvents();
    }

    setLanguage(lang) {
        document.documentElement.setAttribute('lang', lang);
        document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
        this.currentLanguage = lang;
        localStorage.setItem('language', lang);
        
        const langBtn = document.getElementById('lang-btn');
        const langText = langBtn.querySelector('.lang-text');
        
        if (lang === 'ar') {
            langText.textContent = 'EN';
            this.updateNavLinks('ar');
            this.updateAllTexts('ar');
        } else {
            langText.textContent = 'AR';
            this.updateNavLinks('en');
            this.updateAllTexts('en');
        }
    }

    updateNavLinks(lang) {
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            const text = link.getAttribute(`data-${lang}`);
            if (text) {
                link.textContent = text;
            }
        });
    }

    updateAllTexts(lang) {
        // Update all elements with data-ar and data-en attributes
        const elements = document.querySelectorAll('[data-ar][data-en]');
        elements.forEach(element => {
            const text = element.getAttribute(`data-${lang}`);
            if (text) {
                element.textContent = text;
            }
        });

        // Update placeholders
        const inputs = document.querySelectorAll('input[data-ar-placeholder][data-en-placeholder]');
        inputs.forEach(input => {
            const placeholder = input.getAttribute(`data-${lang}-placeholder`);
            if (placeholder) {
                input.placeholder = placeholder;
            }
        });

        const textareas = document.querySelectorAll('textarea[data-ar-placeholder][data-en-placeholder]');
        textareas.forEach(textarea => {
            const placeholder = textarea.getAttribute(`data-${lang}-placeholder`);
            if (placeholder) {
                textarea.placeholder = placeholder;
            }
        });

        // Update select options
        const options = document.querySelectorAll('option[data-ar][data-en]');
        options.forEach(option => {
            const text = option.getAttribute(`data-${lang}`);
            if (text) {
                option.textContent = text;
            }
        });
    }

    toggleLanguage() {
        const newLang = this.currentLanguage === 'ar' ? 'en' : 'ar';
        this.setLanguage(newLang);
    }

    bindEvents() {
        const langBtn = document.getElementById('lang-btn');
        langBtn.addEventListener('click', () => this.toggleLanguage());
    }
}

// Navigation Management
class NavigationManager {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.hamburger = document.querySelector('.hamburger');
        this.navMenu = document.querySelector('.nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.init();
    }

    init() {
        this.bindEvents();
        this.handleScroll();
    }

    bindEvents() {
        // Hamburger menu toggle
        this.hamburger.addEventListener('click', () => {
            this.navMenu.classList.toggle('active');
            this.hamburger.classList.toggle('active');
        });

        // Close menu when clicking on links
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.navMenu.classList.remove('active');
                this.hamburger.classList.remove('active');
            });
        });

        // Smooth scrolling for anchor links
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const offsetTop = targetSection.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Handle scroll events
        window.addEventListener('scroll', () => this.handleScroll());
    }

    handleScroll() {
        const scrollY = window.scrollY;
        
        if (scrollY > 100) {
            this.navbar.style.background = 'rgba(0, 0, 0, 0.95)';
            this.navbar.style.backdropFilter = 'blur(20px)';
        } else {
            this.navbar.style.background = 'rgba(0, 0, 0, 0.9)';
            this.navbar.style.backdropFilter = 'blur(20px)';
        }

        // Update active nav link
        this.updateActiveNavLink();
    }

    updateActiveNavLink() {
        const sections = document.querySelectorAll('section');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                this.navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
}


// Scroll Animations
class ScrollAnimations {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        this.init();
    }

    init() {
        this.createObserver();
        this.observeElements();
    }

    createObserver() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, this.observerOptions);
    }

    observeElements() {
        const elementsToAnimate = document.querySelectorAll(`
            .hero-text,
            .hero-image,
            .about-content,
            .skill-item,
            .project-card,
            .contact-content
        `);

        elementsToAnimate.forEach((element, index) => {
            element.classList.add('fade-in');
            element.style.animationDelay = `${index * 0.1}s`;
            this.observer.observe(element);
        });
    }
}


// Project Card Interactions
class ProjectInteractions {
    constructor() {
        this.projectCards = document.querySelectorAll('.project-card');
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        this.projectCards.forEach(card => {
            const image = card.querySelector('.project-image img');
            const overlay = card.querySelector('.project-overlay');
            const links = card.querySelectorAll('.project-link');

            card.addEventListener('mouseenter', () => {
                this.animateCard(card, true);
            });

            card.addEventListener('mouseleave', () => {
                this.animateCard(card, false);
            });

            links.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.handleProjectLink(link);
                });
            });
        });
    }

    animateCard(card, isHovered) {
        const image = card.querySelector('.project-image img');
        const overlay = card.querySelector('.project-overlay');
        
        if (isHovered) {
            image.style.transform = 'scale(1.1) rotate(2deg)';
            overlay.style.opacity = '1';
        } else {
            image.style.transform = 'scale(1) rotate(0deg)';
            overlay.style.opacity = '0';
        }
    }

    handleProjectLink(link) {
        const icon = link.querySelector('i');
        
        if (icon.classList.contains('fa-external-link-alt')) {
            // Simulate external link
            this.showNotification('فتح المشروع في نافذة جديدة');
        } else if (icon.classList.contains('fa-github')) {
            // Simulate GitHub link
            this.showNotification('فتح الكود المصدري على GitHub');
        }
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 30px;
            background: var(--accent-bg);
            color: var(--text-primary);
            padding: 15px 25px;
            border-radius: 10px;
            border: 1px solid var(--border-color);
            z-index: 1000;
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.3s ease;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(0)';
        }, 100);

        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// Contact Form Handler
class ContactForm {
    constructor() {
        this.form = document.querySelector('.contact-form form');
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleSubmit();
        });

        // Add input focus effects
        const inputs = this.form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                input.parentElement.classList.add('focused');
            });

            input.addEventListener('blur', () => {
                if (!input.value) {
                    input.parentElement.classList.remove('focused');
                }
            });
        });
    }

    handleSubmit() {
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData);

        // Simulate form submission
        this.showLoadingState();
        
        setTimeout(() => {
            this.hideLoadingState();
            this.showSuccessMessage();
            this.form.reset();
        }, 2000);
    }

    showLoadingState() {
        const submitBtn = this.form.querySelector('button[type="submit"]');
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الإرسال...';
        submitBtn.disabled = true;
    }

    hideLoadingState() {
        const submitBtn = this.form.querySelector('button[type="submit"]');
        submitBtn.innerHTML = 'إرسال الرسالة';
        submitBtn.disabled = false;
    }

    showSuccessMessage() {
        const notification = document.createElement('div');
        notification.className = 'success-notification';
        notification.innerHTML = `
            <i class="fas fa-check-circle"></i>
            <span>تم إرسال الرسالة بنجاح!</span>
        `;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 30px;
            background: #4CAF50;
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            z-index: 1000;
            opacity: 0;
            transform: translateX(100%);
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 10px;
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(0)';
        }, 100);

        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 4000);
    }
}

// Parallax Effect
class ParallaxEffect {
    constructor() {
        this.init();
    }

    init() {
        window.addEventListener('scroll', () => {
            this.handleParallax();
        });
    }

    handleParallax() {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.hero::before');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    }
}

// Loading Screen
class LoadingScreen {
    constructor() {
        this.loadingElement = this.createLoadingElement();
        this.init();
    }

    createLoadingElement() {
        const loading = document.createElement('div');
        loading.className = 'loading';
        loading.innerHTML = `
            <div class="loading-spinner"></div>
        `;
        document.body.appendChild(loading);
        return loading;
    }

    init() {
        window.addEventListener('load', () => {
            setTimeout(() => {
                this.loadingElement.classList.add('hidden');
                setTimeout(() => {
                    document.body.removeChild(this.loadingElement);
                }, 500);
            }, 1000);
        });
    }
}


// Initialize all components when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ThemeManager();
    new LanguageManager();
    new NavigationManager();
    new ScrollAnimations();
    new ProjectInteractions();
    new ContactForm();
    new ParallaxEffect();
    new LoadingScreen();
    new FAQManager();
});

// FAQ Manager Class
class FAQManager {
    constructor() {
        this.faqItems = document.querySelectorAll('.faq-item');
        this.bindEvents();
    }

    bindEvents() {
        this.faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            question.addEventListener('click', () => {
                this.toggleFAQ(item);
            });
        });
    }

    toggleFAQ(item) {
        const isActive = item.classList.contains('active');
        
        // Close all FAQ items
        this.faqItems.forEach(faqItem => {
            faqItem.classList.remove('active');
        });
        
        // Open clicked item if it wasn't active
        if (!isActive) {
            item.classList.add('active');
        }
    }
}

// Loading Screen Manager
class LoadingManager {
    constructor() {
        this.loadingScreen = document.getElementById('loading-screen');
        this.init();
    }

    init() {
        // Hide loading screen after page loads
        window.addEventListener('load', () => {
            setTimeout(() => {
                if (this.loadingScreen) {
                    this.loadingScreen.classList.add('hidden');
                    setTimeout(() => {
                        this.loadingScreen.style.display = 'none';
                    }, 500);
                }
            }, 1000); // Show loading for 1 second
        });
        
        // Fallback: hide loading screen after 3 seconds regardless
        setTimeout(() => {
            if (this.loadingScreen && !this.loadingScreen.classList.contains('hidden')) {
                this.loadingScreen.classList.add('hidden');
                setTimeout(() => {
                    this.loadingScreen.style.display = 'none';
                }, 500);
            }
        }, 3000);
    }
}

// Back to Top Manager
class BackToTopManager {
    constructor() {
        this.backToTopBtn = document.getElementById('back-to-top');
        this.init();
    }

    init() {
        // Show/hide button based on scroll position
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                this.backToTopBtn.classList.add('visible');
            } else {
                this.backToTopBtn.classList.remove('visible');
            }
        });

        // Scroll to top when clicked
        this.backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new ThemeManager();
    new LanguageManager();
    new NavigationManager();
    new ScrollManager();
    new FormManager();
    new LoadingManager();
    new BackToTopManager();
    
    // Ensure loading screen is hidden after DOM is ready
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen && !loadingScreen.classList.contains('hidden')) {
            loadingScreen.classList.add('hidden');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }
    }, 2000);
});

