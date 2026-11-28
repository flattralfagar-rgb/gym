  // 1. Automatic OS Detection via navigator.userAgent
    function detectVisitorOS() {
      const userAgent = navigator.userAgent || navigator.vendor || window.opera || '';
      let detected = 'windows';

      if (/android/i.test(userAgent)) {
        detected = 'android';
      } else if (/iPad|iPhone|iPod/.test(userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) {
        detected = 'ios';
      } else if (/Win/i.test(userAgent)) {
        detected = 'windows';
      }

      // Highlight the corresponding card
      const targetCard = document.getElementById('card-' + detected);
      if (targetCard) {
        targetCard.classList.add('recommended-card');
        const badge = document.createElement('span');
        badge.className = 'recommended-badge';
        badge.innerHTML = '★ Mais escolhido';
        targetCard.appendChild(badge);
      }
    }

    // 2. Mobile Menu Toggle
    const mobileBtn = document.getElementById('mobileToggleBtn');
    const mobileDrawer = document.getElementById('mobileDrawerMenu');

    function toggleMobileMenu() {
      mobileDrawer.classList.toggle('open');
    }

    function closeMobileMenu() {
      mobileDrawer.classList.remove('open');
    }

    if (mobileBtn) {
      mobileBtn.addEventListener('click', toggleMobileMenu);
    }


    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDownloadModal();
    });

    // 4. Contact Form Handler
    function handleContactSubmission(event) {
      event.preventDefault();
      const form = document.getElementById('contactForm');
      const banner = document.getElementById('formSuccessMsg');

      banner.classList.add('visible');
      form.reset();
      
      banner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    // Initialize OS detection upon load
    document.addEventListener('DOMContentLoaded', detectVisitorOS);