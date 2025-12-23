// ============================================
// ON-SITE ELEMENTS JAVASCRIPT
// Behaviors and Interactions
// ============================================

class OnsiteElements {
  constructor() {
    this.init();
  }

  init() {
    this.initStickyBars();
    this.initFomoBar();
    this.initReminderBar();
    this.initInvitationWidget();
  }

  // ===== STICKY BARS =====
  initStickyBars() {
    const stickyBars = document.querySelectorAll('.sticky-bar');
    
    stickyBars.forEach(bar => {
      // Show bar after delay
      setTimeout(() => {
        bar.classList.add('visible');
      }, 1000);

      // Close button
      const closeBtn = bar.querySelector('.sticky-bar-close');
      if (closeBtn) {
        closeBtn.addEventListener('click', () => {
          bar.classList.remove('visible');
          setTimeout(() => {
            bar.style.display = 'none';
          }, 350);
        });
      }

      // Auto-hide on scroll (optional)
      if (bar.dataset.autoHide === 'true') {
        let lastScroll = 0;
        window.addEventListener('scroll', () => {
          const currentScroll = window.pageYOffset;
          if (currentScroll > lastScroll && currentScroll > 100) {
            bar.classList.remove('visible');
          } else {
            bar.classList.add('visible');
          }
          lastScroll = currentScroll;
        });
      }
    });
  }

  // ===== FOMO BAR =====
  initFomoBar() {
    const fomoBar = document.querySelector('.fomo-bar');
    if (!fomoBar) return;

    // Show bar
    setTimeout(() => {
      fomoBar.classList.add('visible');
    }, 1500);

    // Countdown timer
    const countdownElement = fomoBar.querySelector('.fomo-countdown');
    if (countdownElement) {
      const endTime = new Date().getTime() + (15 * 60 * 1000); // 15 minutes
      this.startCountdown(endTime, countdownElement);
    }

    // Progress bar animation
    const progressBar = fomoBar.querySelector('.fomo-progress-bar');
    if (progressBar) {
      this.animateProgress(progressBar, 100, 0, 15 * 60 * 1000);
    }

    // Close button
    const closeBtn = fomoBar.querySelector('.sticky-bar-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        fomoBar.classList.remove('visible');
      });
    }
  }

  startCountdown(endTime, container) {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const distance = endTime - now;

      if (distance < 0) {
        container.innerHTML = '<span class="fomo-bar-title">Expired!</span>';
        return;
      }

      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      // Update numeric countdown
      const minutesEl = container.querySelector('[data-unit="minutes"]');
      const secondsEl = container.querySelector('[data-unit="seconds"]');
      
      if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
      if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');

      // Update circular countdown
      const circle = container.querySelector('.fomo-countdown-progress');
      if (circle) {
        const totalTime = 15 * 60; // 15 minutes in seconds
        const remainingTime = Math.floor(distance / 1000);
        const percentage = (remainingTime / totalTime) * 100;
        const circumference = 2 * Math.PI * 28; // radius = 28
        const offset = circumference - (percentage / 100) * circumference;
        circle.style.strokeDashoffset = offset;
      }
    };

    // Set up circle
    const circle = container.querySelector('.fomo-countdown-progress');
    if (circle) {
      const circumference = 2 * Math.PI * 28;
      circle.style.strokeDasharray = `${circumference} ${circumference}`;
      circle.style.strokeDashoffset = 0;
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  animateProgress(element, from, to, duration) {
    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const value = from - (from - to) * progress;
      
      element.style.width = `${value}%`;
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    animate();
  }

  // ===== REMINDER BAR =====
  initReminderBar() {
    const reminderBar = document.querySelector('.reminder-bar');
    if (!reminderBar) return;

    // Show reminder after delay
    setTimeout(() => {
      reminderBar.classList.add('visible');
    }, 5000);

    // Close button
    const closeBtn = reminderBar.querySelector('.reminder-bar-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        reminderBar.classList.remove('visible');
        setTimeout(() => {
          reminderBar.style.display = 'none';
        }, 350);
      });
    }

    // Auto-dismiss after time
    if (reminderBar.dataset.autoDismiss === 'true') {
      setTimeout(() => {
        reminderBar.classList.remove('visible');
      }, 10000);
    }
  }

  // ===== INVITATION WIDGET =====
  initInvitationWidget() {
    const widget = document.querySelector('.invitation-widget');
    if (!widget) return;

    const circle = widget.querySelector('.invitation-widget-circle');
    const closeBtn = widget.querySelector('.invitation-widget-bar-close');

    // Expand on click
    if (circle) {
      circle.addEventListener('click', () => {
        widget.classList.add('expanded');
      });
    }

    // Collapse on close
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        widget.classList.remove('expanded');
      });
    }

    // Auto-expand after delay
    if (widget.dataset.autoExpand === 'true') {
      setTimeout(() => {
        widget.classList.add('expanded');
      }, 8000);
    }
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new OnsiteElements();
  });
} else {
  new OnsiteElements();
}
