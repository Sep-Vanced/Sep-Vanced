// Main JavaScript file for portfolio
class Portfolio {
    constructor() {
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.init();
    }
    
    init() {
        this.initTheme();
        this.initNavigation();
        this.initLucideIcons();
        this.setupEventListeners();
    }
    
    initTheme() {
        // Apply saved theme
        document.body.className = this.currentTheme + '-theme';
        this.updateThemeIcon();
    }
    
    initNavigation() {
        // Set active navigation based on current page
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
        
        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPage || (currentPage === '' && href === 'index.html')) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }
    
    initLucideIcons() {
        // Initialize Lucide icons
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }
    
    setupEventListeners() {
        // Theme toggle
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => this.toggleTheme());
        }
        
        // Mobile menu toggle
        const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
        const mobileNav = document.getElementById('mobile-nav');
        const mobileNavOverlay = document.querySelector('.mobile-nav-overlay');
        
        if (mobileMenuToggle && mobileNav) {
            mobileMenuToggle.addEventListener('click', () => this.toggleMobileMenu());
            
            if (mobileNavOverlay) {
                mobileNavOverlay.addEventListener('click', () => this.closeMobileMenu());
            }
            
            // Close mobile menu when clicking nav links
            const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
            mobileNavLinks.forEach(link => {
                link.addEventListener('click', () => this.closeMobileMenu());
            });
        }
        
        // Smooth scrolling for anchor links
        this.initSmoothScrolling();
        
        // Initialize page-specific functionality
        this.initPageSpecific();
    }
    
    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        document.body.className = this.currentTheme + '-theme';
        localStorage.setItem('theme', this.currentTheme);
        this.updateThemeIcon();
    }
    
    updateThemeIcon() {
        const themeIcon = document.querySelector('.theme-icon');
        if (themeIcon) {
            const iconName = this.currentTheme === 'light' ? 'moon' : 'sun';
            themeIcon.setAttribute('data-lucide', iconName);
            
            // Re-initialize icons
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        }
    }
    
    toggleMobileMenu() {
        const mobileNav = document.getElementById('mobile-nav');
        const menuIcon = document.querySelector('.menu-icon');
        
        if (mobileNav) {
            const isOpen = mobileNav.classList.contains('active');
            
            if (isOpen) {
                this.closeMobileMenu();
            } else {
                mobileNav.classList.add('active');
                document.body.style.overflow = 'hidden';
                
                if (menuIcon) {
                    menuIcon.setAttribute('data-lucide', 'x');
                    if (typeof lucide !== 'undefined') {
                        lucide.createIcons();
                    }
                }
            }
        }
    }
    
    closeMobileMenu() {
        const mobileNav = document.getElementById('mobile-nav');
        const menuIcon = document.querySelector('.menu-icon');
        
        if (mobileNav) {
            mobileNav.classList.remove('active');
            document.body.style.overflow = '';
            
            if (menuIcon) {
                menuIcon.setAttribute('data-lucide', 'menu');
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons();
                }
            }
        }
    }
    
    initSmoothScrolling() {
        const links = document.querySelectorAll('a[href^="#"]');
        links.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href === '#') return;
                
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
    
    initPageSpecific() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        
        switch (currentPage) {
            case 'index.html':
            case '':
                this.initHomePage();
                break;
            case 'work.html':
                this.initWorkPage();
                break;
            case 'about.html':
                this.initAboutPage();
                break;
            case 'contact.html':
                this.initContactPage();
                break;
        }
    }
    
    initHomePage() {
        // Add any home page specific functionality here
        this.addHoverEffects();
    }
    
    initWorkPage() {
        // Work page functionality is handled in work.js
    }
    
    initAboutPage() {
        // Add any about page specific functionality here
        this.initDownloadResume();
    }
    
    initContactPage() {
        // Contact page functionality is handled in contact.js
    }
    
    addHoverEffects() {
        // Add hover effects to skill icons
        const skillIcons = document.querySelectorAll('.skill-icon');
        skillIcons.forEach(icon => {
            icon.addEventListener('mouseenter', () => {
                icon.style.transform = 'scale(1.1)';
            });
            
            icon.addEventListener('mouseleave', () => {
                icon.style.transform = 'scale(1)';
            });
        });
        
        // Add hover effects to service cards
        const serviceCards = document.querySelectorAll('.service-card');
        serviceCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                card.style.transform = 'translateY(-4px)';
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'translateY(0)';
            });
        });
    }
    
    initDownloadResume() {
        const downloadBtn = document.querySelector('.btn:has([data-lucide="download"])');
        if (downloadBtn) {
            downloadBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showToast('Resume download started!', 'success');
                // In a real implementation, you would trigger the actual download here
            });
        }
    }
    
    showToast(message, type = 'success', duration = 3000) {
        const toastContainer = document.getElementById('toast-container');
        if (!toastContainer) return;
        
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        
        const iconName = type === 'success' ? 'check-circle' : 'alert-circle';
        
        toast.innerHTML = `
            <i data-lucide="${iconName}" class="toast-icon"></i>
            <div class="toast-content">
                <h4>${type === 'success' ? 'Success' : 'Error'}</h4>
                <p>${message}</p>
            </div>
        `;
        
        toastContainer.appendChild(toast);
        
        // Re-initialize icons
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
        
        // Remove toast after duration
        setTimeout(() => {
            if (toast.parentNode) {
                toast.style.opacity = '0';
                toast.style.transform = 'translateX(100%)';
                
                setTimeout(() => {
                    toast.remove();
                }, 300);
            }
        }, duration);
    }
}

// Utility functions
const utils = {
    // Debounce function
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },
    
    // Throttle function
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },
    
    // Animation helpers
    fadeIn(element, duration = 300) {
        element.style.opacity = '0';
        element.style.display = 'block';
        
        const start = performance.now();
        
        const animate = (currentTime) => {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            
            element.style.opacity = progress;
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };
        
        requestAnimationFrame(animate);
    },
    
    fadeOut(element, duration = 300) {
        const start = performance.now();
        const startOpacity = parseFloat(getComputedStyle(element).opacity);
        
        const animate = (currentTime) => {
            const elapsed = currentTime - start;
            const progress = Math.min(elapsed / duration, 1);
            
            element.style.opacity = startOpacity * (1 - progress);
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                element.style.display = 'none';
            }
        };
        
        requestAnimationFrame(animate);
    }
};

// Initialize portfolio when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.portfolio = new Portfolio();
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Page is hidden, pause animations if needed
        if (window.geometricBackground) {
            // Could pause background animation here if needed for performance
        }
    } else {
        // Page is visible, resume animations
        if (window.geometricBackground) {
            // Resume background animation
        }
    }
});

// Global error handler
window.addEventListener('error', (e) => {
    console.error('Portfolio Error:', e.error);
    // In production, you might want to send this to a logging service
});

// Export for use in other files
window.Portfolio = Portfolio;
window.utils = utils;

// Download my resume
document.getElementById("view-resume").addEventListener("click", function() {
    window.open("resume/Mangubat_Joseph_M_Resume.pdf", "_blank");
});