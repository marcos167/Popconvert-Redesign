// ============================================
// 3-STEP FLOW MANAGEMENT
// Opt-in → Game → Reward
// ============================================

class FlowManager {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        this.currentStep = 1;
        this.totalSteps = 3;
        this.userData = {};
        this.prizeData = null;

        this.init();
    }

    init() {
        this.showStep(1);
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Opt-in form submission
        const optinForm = this.container.querySelector('.optin-form');
        if (optinForm) {
            optinForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleOptinSubmit(optinForm);
            });
        }

        // Navigation buttons
        this.container.addEventListener('click', (e) => {
            if (e.target.closest('[data-flow-action="next"]')) {
                this.nextStep();
            }
            if (e.target.closest('[data-flow-action="prev"]')) {
                this.previousStep();
            }
            if (e.target.closest('[data-flow-action="copy-coupon"]')) {
                this.copyCoupon();
            }
        });
    }

    showStep(stepNumber) {
        const steps = this.container.querySelectorAll('.flow-step');

        steps.forEach((step, index) => {
            const stepNum = index + 1;

            if (stepNum === stepNumber) {
                step.classList.add('active');
                step.classList.remove('exiting');
            } else if (step.classList.contains('active')) {
                step.classList.add('exiting');
                setTimeout(() => {
                    step.classList.remove('active', 'exiting');
                }, 300);
            }
        });

        this.currentStep = stepNumber;
        this.updateProgressIndicator();

        // Initialize step-specific functionality
        if (stepNumber === 2) {
            this.initializeGame();
        } else if (stepNumber === 3) {
            this.showReward();
        }
    }

    nextStep() {
        if (this.currentStep < this.totalSteps) {
            this.showStep(this.currentStep + 1);
        }
    }

    previousStep() {
        if (this.currentStep > 1) {
            this.showStep(this.currentStep - 1);
        }
    }

    updateProgressIndicator() {
        const progressSteps = this.container.querySelectorAll('.popup-progress-step');

        progressSteps.forEach((step, index) => {
            const stepNum = index + 1;

            if (stepNum < this.currentStep) {
                step.classList.add('completed');
                step.classList.remove('active');
            } else if (stepNum === this.currentStep) {
                step.classList.add('active');
                step.classList.remove('completed');
            } else {
                step.classList.remove('active', 'completed');
            }
        });
    }

    // ===== STEP 1: OPT-IN =====
    handleOptinSubmit(form) {
        const formData = new FormData(form);

        // Collect user data
        this.userData = {
            email: formData.get('email'),
            name: formData.get('name'),
            phone: formData.get('phone'),
            consent: formData.get('consent') === 'on'
        };

        // Validate
        if (!this.userData.email) {
            alert('Please enter your email');
            return;
        }

        // Move to game step
        this.nextStep();
    }

    // ===== STEP 2: GAME =====
    initializeGame() {
        // The specific game logic is handled by the PopupSystem class
        // This just manages the flow transition

        // Simulate game completion after some time (in real app, this would be triggered by game completion)
        setTimeout(() => {
            this.prizeData = {
                type: 'discount',
                value: '20%',
                code: 'WINNER20',
                expiresIn: '24 hours',
                minPurchase: '$50'
            };

            // Auto-advance to reward (or wait for user to trigger)
            // this.nextStep();
        }, 5000);
    }

    // ===== STEP 3: REWARD =====
    showReward() {
        // Trigger confetti animation
        this.createConfetti();

        // Update reward display with prize data
        if (this.prizeData) {
            const codeEl = this.container.querySelector('.reward-coupon-code');
            if (codeEl) {
                codeEl.textContent = this.prizeData.code;
            }

            const detailsContainer = this.container.querySelector('.reward-details');
            if (detailsContainer && this.prizeData.expiresIn) {
                // Update expiration, min purchase, etc.
            }
        }

        // Track conversion
        this.trackConversion();
    }

    copyCoupon() {
        const couponCode = this.container.querySelector('.reward-coupon-code');
        if (!couponCode) return;

        const code = couponCode.textContent;

        navigator.clipboard.writeText(code).then(() => {
            // Show success feedback
            const btn = this.container.querySelector('[data-flow-action="copy-coupon"]');
            if (btn) {
                const originalText = btn.innerHTML;
                btn.innerHTML = '✓ Copied!';
                btn.classList.add('btn-success');

                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.classList.remove('btn-success');
                }, 2000);
            }

            // Show toast notification
            this.showToast('Coupon code copied to clipboard!');
        }).catch(err => {
            console.error('Failed to copy:', err);
            this.showToast('Failed to copy code', 'error');
        });
    }

    createConfetti() {
        const colors = [
            'var(--color-primary)',
            'var(--color-secondary)',
            'var(--color-accent)',
            'var(--color-success)',
            'var(--color-warning)'
        ];

        const rewardStep = this.container.querySelector('.reward-step');
        if (!rewardStep) return;

        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const confetti = document.createElement('div');
                confetti.className = 'confetti';
                confetti.style.left = Math.random() * 100 + '%';
                confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
                confetti.style.animationDelay = Math.random() * 0.5 + 's';
                confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';

                rewardStep.appendChild(confetti);

                setTimeout(() => {
                    confetti.remove();
                }, 3000);
            }, i * 50);
        }
    }

    showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.textContent = message;
        toast.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: var(--color-${type === 'success' ? 'success' : 'error'});
      color: white;
      padding: 1rem 1.5rem;
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-xl);
      z-index: 10000;
      animation: slideInUp 0.3s forwards;
    `;

        document.body.appendChild(toast);

        setTimeout(() => {
            toast.style.animation = 'slideOutDown 0.3s forwards';
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }

    trackConversion() {
        // Analytics tracking would go here
        console.log('Conversion tracked:', {
            userData: this.userData,
            prizeData: this.prizeData,
            timestamp: new Date().toISOString()
        });
    }

    // ===== PUBLIC API =====
    reset() {
        this.currentStep = 1;
        this.userData = {};
        this.prizeData = null;
        this.showStep(1);

        // Reset form
        const form = this.container.querySelector('.optin-form');
        if (form) form.reset();
    }

    getUserData() {
        return this.userData;
    }

    getPrizeData() {
        return this.prizeData;
    }

    setPrizeData(data) {
        this.prizeData = data;
    }
}

// Export for global use
window.FlowManager = FlowManager;
