// ============================================
// POP-UPS JAVASCRIPT
// Game Mechanics and Interactions
// ============================================

class PopupSystem {
    constructor() {
        this.currentPopup = null;
        this.currentStep = 1;
        this.userData = {};
        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Close buttons
        document.addEventListener('click', (e) => {
            if (e.target.closest('.popup-close') || e.target.closest('.corner-popup-close')) {
                this.closePopup();
            }

            // Close on overlay click
            if (e.target.classList.contains('popup-overlay')) {
                this.closePopup();
            }
        });

        // Escape key to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.currentPopup) {
                this.closePopup();
            }
        });
    }

    openPopup(popupId) {
        const popup = document.getElementById(popupId);
        if (!popup) return;

        this.currentPopup = popup;
        popup.style.display = 'flex';
        document.body.style.overflow = 'hidden';

        // Initialize specific popup type
        this.initializePopupType(popupId);
    }

    closePopup() {
        if (!this.currentPopup) return;

        const overlay = this.currentPopup;
        overlay.classList.add('closing');

        setTimeout(() => {
            overlay.style.display = 'none';
            overlay.classList.remove('closing');
            document.body.style.overflow = '';
            this.currentPopup = null;
            this.currentStep = 1;
        }, 300);
    }

    initializePopupType(popupId) {
        if (popupId.includes('spin-wheel')) {
            this.initSpinWheel();
        } else if (popupId.includes('slot-machine')) {
            this.initSlotMachine();
        } else if (popupId.includes('pick-gift')) {
            this.initPickGift();
        } else if (popupId.includes('tnt')) {
            this.initTNT();
        } else if (popupId.includes('scratch-card')) {
            this.initScratchCard();
        } else if (popupId.includes('treasure-hunt')) {
            this.initTreasureHunt();
        } else if (popupId.includes('countdown')) {
            this.initCountdownPopup();
        } else if (popupId.includes('corner')) {
            this.initCornerPopup();
        }
    }

    // ===== SPIN THE WHEEL =====
    initSpinWheel() {
        const spinBtn = document.querySelector('#spin-wheel-btn');
        const wheel = document.querySelector('.spin-wheel');

        if (!spinBtn || !wheel) return;

        spinBtn.addEventListener('click', () => {
            this.spinWheel(wheel, spinBtn);
        });
    }

    spinWheel(wheel, button) {
        if (wheel.classList.contains('spinning')) return;

        wheel.classList.add('spinning');
        button.disabled = true;

        // Random rotation (5-8 full spins + random segment)
        const spins = 5 + Math.random() * 3;
        const degrees = spins * 360 + Math.random() * 360;

        const disc = wheel.querySelector('.spin-wheel-disc');
        disc.style.transform = `rotate(${degrees}deg)`;

        setTimeout(() => {
            wheel.classList.remove('spinning');
            this.showResult('🎉 Congratulations! You won!');
        }, 4000);
    }

    // ===== SLOT MACHINE =====
    initSlotMachine() {
        const leverBtn = document.querySelector('.slot-machine-lever');
        const machine = document.querySelector('.slot-machine');

        if (!leverBtn || !machine) return;

        leverBtn.addEventListener('click', () => {
            this.pullLever(machine, leverBtn);
        });
    }

    pullLever(machine, lever) {
        if (machine.classList.contains('spinning')) return;

        lever.classList.add('pulled');
        setTimeout(() => lever.classList.remove('pulled'), 200);

        machine.classList.add('spinning');

        const reels = machine.querySelectorAll('.slot-machine-reel');
        const symbols = ['🍒', '🍋', '🍊', '🍇', '💎', '⭐', '7️⃣'];

        // Spin each reel
        reels.forEach((reel, index) => {
            const strip = reel.querySelector('.slot-machine-reel-strip');

            setTimeout(() => {
                machine.classList.remove('spinning');
                const randomSymbol = symbols[Math.floor(Math.random() * symbols.length)];
                strip.querySelector('.slot-machine-symbol').textContent = randomSymbol;
            }, 2000 + (index * 500));
        });

        setTimeout(() => {
            this.showResult('🎰 Slot Machine Result!');
        }, 4000);
    }

    // ===== PICK A GIFT =====
    initPickGift() {
        const gifts = document.querySelectorAll('.pick-gift-item');

        gifts.forEach(gift => {
            gift.addEventListener('click', () => {
                if (gift.classList.contains('selected')) return;

                gifts.forEach(g => g.style.pointerEvents = 'none');
                gift.classList.add('selected', 'revealed');

                setTimeout(() => {
                    this.showResult('🎁 You picked a great gift!');
                }, 1000);
            });
        });
    }

    // ===== TNT =====
    initTNT() {
        const tntItems = document.querySelectorAll('.tnt-item');

        tntItems.forEach(item => {
            item.addEventListener('click', () => {
                if (item.classList.contains('exploded')) return;

                item.classList.add('exploded');

                setTimeout(() => {
                    this.showResult('💥 Boom! Here\'s your prize!');
                }, 600);
            });
        });
    }

    // ===== SCRATCH CARD =====
    initScratchCard() {
        const canvas = document.querySelector('.scratch-card-canvas');
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const rect = canvas.getBoundingClientRect();

        // Set canvas size
        canvas.width = 400;
        canvas.height = 300;

        // Draw scratch layer
        ctx.fillStyle = '#8b5cf6';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Add texture
        ctx.fillStyle = '#a78bfa';
        for (let i = 0; i < 1000; i++) {
            ctx.fillRect(
                Math.random() * canvas.width,
                Math.random() * canvas.height,
                2, 2
            );
        }

        // Add text
        ctx.fillStyle = 'white';
        ctx.font = 'bold 24px Inter';
        ctx.textAlign = 'center';
        ctx.fillText('Scratch Here!', canvas.width / 2, canvas.height / 2);

        let isScratching = false;
        let scratchedPixels = 0;
        const totalPixels = canvas.width * canvas.height;

        const scratch = (x, y) => {
            ctx.globalCompositeOperation = 'destination-out';
            ctx.beginPath();
            ctx.arc(x, y, 20, 0, Math.PI * 2);
            ctx.fill();

            // Calculate scratched percentage
            const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            let transparent = 0;
            for (let i = 3; i < imageData.data.length; i += 4) {
                if (imageData.data[i] === 0) transparent++;
            }

            const percentage = (transparent / totalPixels) * 100;
            const progressText = document.querySelector('.scratch-progress-text');
            const progressBar = document.querySelector('.scratch-progress .progress-bar');

            if (progressText) progressText.textContent = `Scratched: ${Math.round(percentage)}%`;
            if (progressBar) progressBar.style.width = `${percentage}%`;

            if (percentage > 70) {
                canvas.style.opacity = '0';
                setTimeout(() => {
                    this.showResult('🎊 Scratch card revealed!');
                }, 500);
            }
        };

        canvas.addEventListener('mousedown', () => isScratching = true);
        canvas.addEventListener('mouseup', () => isScratching = false);
        canvas.addEventListener('mouseleave', () => isScratching = false);

        canvas.addEventListener('mousemove', (e) => {
            if (!isScratching) return;
            const rect = canvas.getBoundingClientRect();
            const x = (e.clientX - rect.left) * (canvas.width / rect.width);
            const y = (e.clientY - rect.top) * (canvas.height / rect.height);
            scratch(x, y);
        });

        // Touch support
        canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            isScratching = true;
        });

        canvas.addEventListener('touchend', () => isScratching = false);

        canvas.addEventListener('touchmove', (e) => {
            if (!isScratching) return;
            e.preventDefault();
            const touch = e.touches[0];
            const rect = canvas.getBoundingClientRect();
            const x = (touch.clientX - rect.left) * (canvas.width / rect.width);
            const y = (touch.clientY - rect.top) * (canvas.height / rect.height);
            scratch(x, y);
        });
    }

    // ===== TREASURE HUNT =====
    initTreasureHunt() {
        const chests = document.querySelectorAll('.treasure-chest');
        const winningIndex = Math.floor(Math.random() * chests.length);

        chests.forEach((chest, index) => {
            chest.addEventListener('click', () => {
                if (chest.classList.contains('opened') || chest.classList.contains('empty')) return;

                chests.forEach(c => c.style.pointerEvents = 'none');

                if (index === winningIndex) {
                    chest.classList.add('opened');
                    setTimeout(() => {
                        this.showResult('💎 Treasure found!');
                    }, 600);
                } else {
                    chest.classList.add('empty');
                }
            });
        });
    }

    // ===== COUNTDOWN POP-UP =====
    initCountdownPopup() {
        const countdownContainer = document.querySelector('.countdown-popup-container');
        if (!countdownContainer) return;

        const endTime = new Date().getTime() + (10 * 60 * 1000); // 10 minutes
        this.startCountdownTimer(endTime, countdownContainer);
    }

    startCountdownTimer(endTime, container) {
        const updateTimer = () => {
            const now = new Date().getTime();
            const distance = endTime - now;

            if (distance < 0) {
                container.innerHTML = '<p class="popup-title">Time\'s up!</p>';
                return;
            }

            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            // Update display
            const hoursEl = container.querySelector('[data-unit="hours"]');
            const minutesEl = container.querySelector('[data-unit="minutes"]');
            const secondsEl = container.querySelector('[data-unit="seconds"]');

            if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
            if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
            if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');

            // Update circular progress
            const circle = container.querySelector('.countdown-circle-progress');
            if (circle) {
                const totalTime = 10 * 60; // 10 minutes in seconds
                const remainingTime = Math.floor(distance / 1000);
                const percentage = (remainingTime / totalTime) * 100;
                const circumference = 2 * Math.PI * 90; // radius = 90
                const offset = circumference - (percentage / 100) * circumference;
                circle.style.strokeDashoffset = offset;
            }
        };

        // Set up circle
        const circle = container.querySelector('.countdown-circle-progress');
        if (circle) {
            const circumference = 2 * Math.PI * 90;
            circle.style.strokeDasharray = `${circumference} ${circumference}`;
            circle.style.strokeDashoffset = 0;
        }

        updateTimer();
        setInterval(updateTimer, 1000);
    }

    // ===== CORNER POP-UP =====
    initCornerPopup() {
        const cornerPopup = document.querySelector('.corner-popup');
        if (!cornerPopup) return;

        setTimeout(() => {
            cornerPopup.classList.add('visible');
        }, 2000);
    }

    // ===== FLOW MANAGEMENT =====
    nextStep() {
        this.currentStep++;
        this.updateProgressIndicator();
        this.showStep(this.currentStep);
    }

    previousStep() {
        if (this.currentStep > 1) {
            this.currentStep--;
            this.updateProgressIndicator();
            this.showStep(this.currentStep);
        }
    }

    showStep(step) {
        const steps = document.querySelectorAll('[data-step]');
        steps.forEach(stepEl => {
            stepEl.style.display = stepEl.dataset.step == step ? 'block' : 'none';
        });
    }

    updateProgressIndicator() {
        const progressSteps = document.querySelectorAll('.popup-progress-step');
        progressSteps.forEach((step, index) => {
            if (index < this.currentStep - 1) {
                step.classList.add('completed');
                step.classList.remove('active');
            } else if (index === this.currentStep - 1) {
                step.classList.add('active');
                step.classList.remove('completed');
            } else {
                step.classList.remove('active', 'completed');
            }
        });
    }

    showResult(message) {
        // This would transition to step 3 (reward screen)
        console.log('Result:', message);
        // In a real implementation, this would show the reward screen
        alert(message);
    }

    // ===== FORM HANDLING =====
    handleOptinForm(formData) {
        this.userData = { ...this.userData, ...formData };
        this.nextStep();
    }

    // ===== COUPON COPY =====
    copyCoupon(couponCode) {
        navigator.clipboard.writeText(couponCode).then(() => {
            // Show feedback
            const btn = event.target;
            const originalText = btn.textContent;
            btn.textContent = 'Copied!';
            setTimeout(() => {
                btn.textContent = originalText;
            }, 2000);
        });
    }
}

// Initialize popup system
let popupSystem;
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        popupSystem = new PopupSystem();
    });
} else {
    popupSystem = new PopupSystem();
}

// Export for use in HTML
window.openPopup = (id) => popupSystem.openPopup(id);
window.closePopup = () => popupSystem.closePopup();
window.copyCoupon = (code) => popupSystem.copyCoupon(code);
