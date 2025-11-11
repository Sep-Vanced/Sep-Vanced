// Contact page functionality
class ContactPage {
    constructor() {
        this.form = null;
        this.submitButton = null;
        this.isSubmitting = false;
        this.init();
    }
    
    init() {
        this.form = document.getElementById('contact-form');
        this.submitButton = document.getElementById('submit-btn');
        
        if (this.form) {
            this.setupEventListeners();
            this.setupFormValidation();
        }
    }
    
    setupEventListeners() {
        // Form submission
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmit();
        });
        
        // Real-time validation
        const inputs = this.form.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearFieldError(input));
        });
        
        // Social link clicks
        const socialLinks = document.querySelectorAll('.social-link');
        socialLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                // Add click animation
                e.currentTarget.style.transform = 'translateY(-2px) scale(0.95)';
                setTimeout(() => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                }, 150);
            });
        });
        
        // Contact item interactions
        const contactItems = document.querySelectorAll('.contact-item a');
        contactItems.forEach(item => {
            item.addEventListener('click', (e) => {
                const href = e.currentTarget.getAttribute('href');
                if (href.startsWith('mailto:') || href.startsWith('tel:')) {
                    this.showToast('Opening your default application...', 'success');
                }
            });
        });
    }
    
    setupFormValidation() {
        // Add custom validation styles
        const style = document.createElement('style');
        style.textContent = `
            .form-group.error input,
            .form-group.error textarea {
                border-color: var(--error-color);
                box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.1);
            }
            
            .form-group.success input,
            .form-group.success textarea {
                border-color: var(--success-color);
                box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.1);
            }
            
            .field-error {
                color: var(--error-color);
                font-size: 0.875rem;
                margin-top: 0.25rem;
                display: block;
            }
        `;
        document.head.appendChild(style);
    }
    
    async handleFormSubmit() {
        if (this.isSubmitting) return;
        
        // Validate all fields
        const isValid = this.validateForm();
        if (!isValid) {
            this.showToast('Please fix the errors in the form.', 'error');
            return;
        }
        
        this.isSubmitting = true;
        this.updateSubmitButton(true);
        
        // Get form data
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData.entries());
        
        try {
            // Simulate API call
            await this.submitForm(data);
            
            // Success
            this.showToast('Message sent successfully! I\'ll get back to you soon.', 'success', 5000);
            this.resetForm();
            
        } catch (error) {
            console.error('Form submission error:', error);
            this.showToast('Failed to send message. Please try again.', 'error');
        } finally {
            this.isSubmitting = false;
            this.updateSubmitButton(false);
        }
    }
    
    async submitForm(data) {
        // Simulate API call with delay
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simulate random success/failure for demo
                if (Math.random() > 0.1) { // 90% success rate
                    console.log('Form submitted:', data);
                    resolve({ success: true });
                } else {
                    reject(new Error('Simulated network error'));
                }
            }, 2000);
        });
    }
    
    validateForm() {
        const inputs = this.form.querySelectorAll('input[required], textarea[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });
        
        return isValid;
    }
    
    validateField(field) {
        const value = field.value.trim();
        const fieldType = field.type;
        const fieldName = field.name;
        let isValid = true;
        let errorMessage = '';
        
        // Clear previous error
        this.clearFieldError(field);
        
        // Required validation
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = `${this.getFieldLabel(field)} is required.`;
        }
        
        // Email validation
        else if (fieldType === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address.';
            }
        }
        
        // Message length validation
        else if (fieldName === 'message' && value && value.length < 10) {
            isValid = false;
            errorMessage = 'Message must be at least 10 characters long.';
        }
        
        // Name validation
        else if (fieldName === 'name' && value && value.length < 2) {
            isValid = false;
            errorMessage = 'Name must be at least 2 characters long.';
        }
        
        // Subject validation
        else if (fieldName === 'subject' && value && value.length < 3) {
            isValid = false;
            errorMessage = 'Subject must be at least 3 characters long.';
        }
        
        // Update field state
        const formGroup = field.closest('.form-group');
        if (formGroup) {
            if (isValid && value) {
                formGroup.classList.remove('error');
                formGroup.classList.add('success');
            } else if (!isValid) {
                formGroup.classList.remove('success');
                formGroup.classList.add('error');
                this.showFieldError(field, errorMessage);
            } else {
                formGroup.classList.remove('success', 'error');
            }
        }
        
        return isValid;
    }
    
    clearFieldError(field) {
        const formGroup = field.closest('.form-group');
        if (formGroup) {
            const existingError = formGroup.querySelector('.field-error');
            if (existingError) {
                existingError.remove();
            }
            formGroup.classList.remove('error');
        }
    }
    
    showFieldError(field, message) {
        const formGroup = field.closest('.form-group');
        if (formGroup) {
            // Remove existing error
            const existingError = formGroup.querySelector('.field-error');
            if (existingError) {
                existingError.remove();
            }
            
            // Add new error
            const errorElement = document.createElement('span');
            errorElement.className = 'field-error';
            errorElement.textContent = message;
            formGroup.appendChild(errorElement);
        }
    }
    
    getFieldLabel(field) {
        const label = field.previousElementSibling;
        if (label && label.tagName === 'LABEL') {
            return label.textContent;
        }
        return field.name.charAt(0).toUpperCase() + field.name.slice(1);
    }
    
    updateSubmitButton(isSubmitting) {
        if (!this.submitButton) return;
        
        const icon = this.submitButton.querySelector('i');
        const text = this.submitButton.childNodes[this.submitButton.childNodes.length - 1];
        
        if (isSubmitting) {
            this.submitButton.disabled = true;
            this.submitButton.style.opacity = '0.7';
            if (icon) {
                icon.setAttribute('data-lucide', 'loader-2');
                icon.style.animation = 'spin 1s linear infinite';
            }
            if (text) {
                text.textContent = ' Sending...';
            }
        } else {
            this.submitButton.disabled = false;
            this.submitButton.style.opacity = '1';
            if (icon) {
                icon.setAttribute('data-lucide', 'send');
                icon.style.animation = '';
            }
            if (text) {
                text.textContent = ' Send Message';
            }
        }
        
        // Re-initialize Lucide icons
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }
    
    resetForm() {
        this.form.reset();
        
        // Clear all validation states
        const formGroups = this.form.querySelectorAll('.form-group');
        formGroups.forEach(group => {
            group.classList.remove('success', 'error');
            const error = group.querySelector('.field-error');
            if (error) {
                error.remove();
            }
        });
    }
    
    showToast(message, type = 'success', duration = 3000) {
        // Use the global portfolio toast function if available
        if (window.portfolio && window.portfolio.showToast) {
            window.portfolio.showToast(message, type, duration);
        } else {
            // Fallback toast implementation
            console.log(`${type.toUpperCase()}: ${message}`);
            alert(message); // Simple fallback
        }
    }
    
    // Auto-resize textarea
    setupAutoResize() {
        const textarea = this.form.querySelector('textarea');
        if (textarea) {
            textarea.addEventListener('input', () => {
                textarea.style.height = 'auto';
                textarea.style.height = textarea.scrollHeight + 'px';
            });
        }
    }
    
    // Character counter for message field
    setupCharacterCounter() {
        const messageField = this.form.querySelector('textarea[name="message"]');
        if (messageField) {
            const maxLength = 1000;
            const counter = document.createElement('div');
            counter.className = 'character-counter';
            counter.style.cssText = `
                text-align: right;
                font-size: 0.875rem;
                color: var(--text-muted);
                margin-top: 0.25rem;
            `;
            
            const updateCounter = () => {
                const length = messageField.value.length;
                counter.textContent = `${length}/${maxLength} characters`;
                
                if (length > maxLength * 0.9) {
                    counter.style.color = 'var(--warning-color)';
                } else if (length > maxLength) {
                    counter.style.color = 'var(--error-color)';
                } else {
                    counter.style.color = 'var(--text-muted)';
                }
            };
            
            messageField.parentNode.appendChild(counter);
            messageField.addEventListener('input', updateCounter);
            updateCounter();
        }
    }
}

// Add CSS animation for loader
const loaderStyle = document.createElement('style');
loaderStyle.textContent = `
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(loaderStyle);

// Initialize contact page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Only initialize if we're on the contact page
    if (window.location.pathname.includes('contact.html') || 
        document.querySelector('#contact-form')) {
        window.contactPage = new ContactPage();
    }
});

// 🔥 Force clear contact form every time the page loads or refreshes
window.addEventListener("load", function() {
    const form = document.getElementById("contact-form");
    if (form) {
        form.reset();
        // Also clear values explicitly (for browsers with stubborn cache)
        form.querySelectorAll("input, textarea").forEach(el => {
            el.value = "";
            el.defaultValue = "";
        });
    }
});


// Export for use in other files
window.ContactPage = ContactPage;

