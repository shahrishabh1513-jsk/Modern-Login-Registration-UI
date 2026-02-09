class AuthUI {
    constructor() {
        this.initElements();
        this.initEventListeners();
        this.setupFormValidation();
        this.showSignInForm();
    }

    initElements() {
        // Form elements
        this.signInForm = document.getElementById('signInForm');
        this.signUpForm = document.getElementById('signUpForm');
        this.toSignUp = document.getElementById('toSignUp');
        this.toSignIn = document.getElementById('toSignIn');
        
        // UI elements
        this.toast = document.getElementById('toast');
        this.togglePasswordBtns = document.querySelectorAll('.toggle-password');
        
        // Hero elements for animations
        this.floatingElements = document.querySelectorAll('.floating-element');
    }

    initEventListeners() {
        // Form switching
        this.toSignUp.addEventListener('click', (e) => {
            e.preventDefault();
            this.showSignUpForm();
        });

        this.toSignIn.addEventListener('click', (e) => {
            e.preventDefault();
            this.showSignInForm();
        });

        // Form submissions
        this.signInForm.addEventListener('submit', (e) => this.handleSignIn(e));
        this.signUpForm.addEventListener('submit', (e) => this.handleSignUp(e));

        // Password visibility toggle
        this.togglePasswordBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.togglePasswordVisibility(e));
        });

        // Social auth buttons
        document.querySelectorAll('.social-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.handleSocialAuth(e));
        });

        // Forgot password
        document.querySelector('.forgot-password').addEventListener('click', (e) => {
            e.preventDefault();
            this.handleForgotPassword();
        });
    }

    setupFormValidation() {
        // Sign In Form validation
        const signInInputs = this.signInForm.querySelectorAll('input[required]');
        signInInputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
        });

        // Sign Up Form validation
        const signUpInputs = this.signUpForm.querySelectorAll('input[required]');
        signUpInputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
        });

        // Password confirmation validation
        const password = document.getElementById('signUpPassword');
        const confirmPassword = document.querySelector('input[placeholder="Confirm Password"]');
        
        if (confirmPassword) {
            confirmPassword.addEventListener('blur', () => {
                if (password.value !== confirmPassword.value) {
                    this.showFieldError(confirmPassword, 'Passwords do not match');
                } else {
                    this.clearFieldError(confirmPassword);
                }
            });
        }
    }

    showSignInForm() {
        this.signInForm.classList.add('active');
        this.signUpForm.classList.remove('active');
        this.animateFormSwitch('signin');
    }

    showSignUpForm() {
        this.signInForm.classList.remove('active');
        this.signUpForm.classList.add('active');
        this.animateFormSwitch('signup');
    }

    animateFormSwitch(direction) {
        const forms = document.querySelector('.forms-container');
        forms.style.transform = direction === 'signup' 
            ? 'translateX(-5px)' 
            : 'translateX(5px)';
        
        setTimeout(() => {
            forms.style.transform = 'translateX(0)';
        }, 300);
    }

    togglePasswordVisibility(e) {
        const btn = e.currentTarget;
        const targetId = btn.dataset.target;
        const input = document.getElementById(targetId);
        
        if (input.type === 'password') {
            input.type = 'text';
            btn.classList.remove('fa-eye');
            btn.classList.add('fa-eye-slash');
        } else {
            input.type = 'password';
            btn.classList.remove('fa-eye-slash');
            btn.classList.add('fa-eye');
        }
    }

    validateField(field) {
        const value = field.value.trim();
        const type = field.type;
        const isRequired = field.hasAttribute('required');

        if (isRequired && !value) {
            this.showFieldError(field, 'This field is required');
            return false;
        }

        if (type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                this.showFieldError(field, 'Please enter a valid email address');
                return false;
            }
        }

        if (field.placeholder.includes('Password') && value.length < 6) {
            this.showFieldError(field, 'Password must be at least 6 characters');
            return false;
        }

        this.clearFieldError(field);
        return true;
    }

    showFieldError(field, message) {
        this.clearFieldError(field);
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${message}`;
        errorDiv.style.cssText = `
            color: var(--danger);
            font-size: 0.85rem;
            margin-top: 0.5rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        `;
        
        field.parentNode.appendChild(errorDiv);
        field.style.borderColor = 'var(--danger)';
    }

    clearFieldError(field) {
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
        field.style.borderColor = '';
    }

    async handleSignIn(e) {
        e.preventDefault();
        
        const inputs = this.signInForm.querySelectorAll('input[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });

        if (!isValid) return;

        // Simulate API call
        this.showLoading(this.signInForm.querySelector('.btn'));
        
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        this.hideLoading();
        this.showToast('Successfully signed in!', 'success');
        
        // In a real app, you would redirect or update the UI
        console.log('Sign In Data:', {
            email: this.signInForm.querySelector('input[type="email"]').value,
            password: this.signInForm.querySelector('input[type="password"]').value,
            remember: this.signInForm.querySelector('input[type="checkbox"]').checked
        });
    }

    async handleSignUp(e) {
        e.preventDefault();
        
        const inputs = this.signUpForm.querySelectorAll('input[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });

        const password = document.getElementById('signUpPassword').value;
        const confirmPassword = document.querySelector('input[placeholder="Confirm Password"]').value;
        
        if (password !== confirmPassword) {
            this.showFieldError(document.querySelector('input[placeholder="Confirm Password"]'), 'Passwords do not match');
            isValid = false;
        }

        if (!isValid) return;

        // Simulate API call
        this.showLoading(this.signUpForm.querySelector('.btn'));
        
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        this.hideLoading();
        this.showToast('Account created successfully!', 'success');
        this.showSignInForm();
        
        // In a real app, you would send data to backend
        console.log('Sign Up Data:', {
            firstName: this.signUpForm.querySelectorAll('input[type="text"]')[0].value,
            lastName: this.signUpForm.querySelectorAll('input[type="text"]')[1].value,
            email: this.signUpForm.querySelector('input[type="email"]').value,
            password: password
        });
    }

    handleSocialAuth(e) {
        const platform = e.currentTarget.classList.contains('google') ? 'Google' :
                        e.currentTarget.classList.contains('github') ? 'GitHub' : 'Twitter';
        
        this.showToast(`Signing in with ${platform}...`, 'info');
        
        // In a real app, you would initiate OAuth flow
        console.log(`${platform} authentication initiated`);
    }

    handleForgotPassword() {
        const email = prompt('Please enter your email address:');
        if (email) {
            this.showToast('Password reset instructions sent to your email', 'success');
            console.log('Password reset requested for:', email);
        }
    }

    showLoading(button) {
        const originalText = button.innerHTML;
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        button.disabled = true;
        button.dataset.originalText = originalText;
    }

    hideLoading() {
        const buttons = document.querySelectorAll('.btn.solid:disabled');
        buttons.forEach(button => {
            button.innerHTML = button.dataset.originalText;
            button.disabled = false;
        });
    }

    showToast(message, type = 'success') {
        const toast = this.toast;
        const icon = toast.querySelector('i');
        
        // Set icon and color based on type
        switch(type) {
            case 'success':
                icon.className = 'fas fa-check-circle';
                toast.style.borderLeft = '4px solid var(--success)';
                break;
            case 'error':
                icon.className = 'fas fa-exclamation-circle';
                toast.style.borderLeft = '4px solid var(--danger)';
                break;
            case 'info':
                icon.className = 'fas fa-info-circle';
                toast.style.borderLeft = '4px solid var(--primary)';
                break;
        }
        
        toast.querySelector('.toast-message').textContent = message;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    initFloatingAnimations() {
        this.floatingElements.forEach((el, index) => {
            el.style.animationDelay = `${index * 2}s`;
        });
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const authUI = new AuthUI();
    authUI.initFloatingAnimations();
    
    // Add some interactive effects
    const inputs = document.querySelectorAll('.input-field input');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.style.transform = 'scale(1.02)';
        });
        
        input.addEventListener('blur', () => {
            input.parentElement.style.transform = 'scale(1)';
        });
    });
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.altKey && e.key === 's') {
            authUI.showSignInForm();
        }
        if (e.altKey && e.key === 'r') {
            authUI.showSignUpForm();
        }
    });
});