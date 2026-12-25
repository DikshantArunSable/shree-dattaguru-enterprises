document.addEventListener('DOMContentLoaded', () => {
  document.documentElement.classList.add('js-enabled');

  // Dynamic copyright year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Mobile navigation toggle
  const navToggle = document.querySelector('.nav-toggle');
  const primaryNav = document.getElementById('primary-nav');

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = primaryNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    primaryNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        primaryNav.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Copy page link helper
  const copyBtn = document.getElementById('copy-link-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const shareUrl = window.location.href;
      try {
        await navigator.clipboard.writeText(shareUrl);
        copyBtn.textContent = 'Copied!';
      } catch {
        copyBtn.textContent = 'Link Ready';
      }
      setTimeout(() => { copyBtn.textContent = 'Copy Link'; }, 2000);
    });
  }

  // Scroll reveal
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Desktop-only 3D hover tilt & glare
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.tilt-card').forEach((card) => {
      const glare = card.querySelector('.photo-glare');

      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        const rotateX = (0.5 - y) * 8;
        const rotateY = (x - 0.5) * 8;

        card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
        if (glare) {
          glare.style.opacity = '1';
          glare.style.background = `radial-gradient(circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgba(255,255,255,0.28), transparent 60%)`;
        }
      });

      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
        if (glare) glare.style.opacity = '0';
      });
    });

    // Subtle scroll parallax
    const parallaxEls = document.querySelectorAll('[data-parallax]');
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      parallaxEls.forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-parallax') || '0');
        el.style.transform = `translate3d(0, ${(scrollY * speed).toFixed(1)}px, 0)`;
      });
    }, { passive: true });
  }

  // WhatsApp Inquiry Form
  const form = document.getElementById('inquiry-form');
  const statusEl = document.getElementById('form-status');
  const whatsappNumber = '919702139379';

  if (form && statusEl) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      statusEl.classList.remove('error');

      const name = form.name.value.trim();
      const phone = form.phone.value.trim();
      const service = form.service.value.trim();
      const details = form.details.value.trim();

      if (!name || !phone || !service) {
        statusEl.textContent = 'Please fill in your name, phone number, and service type.';
        statusEl.classList.add('error');
        return;
      }

      if (!/^[0-9+\-\s]{10,15}$/.test(phone)) {
        statusEl.textContent = 'Please enter a valid 10-digit mobile number.';
        statusEl.classList.add('error');
        return;
      }

      const message = [
        'Hello Shree Dattaguru Enterprises,',
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Service: ${service}`,
        details ? `Route/Dates: ${details}` : null
      ].filter(Boolean).join('\n');

      const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
      statusEl.textContent = 'Opening WhatsApp with your inquiry...';
      window.open(url, '_blank', 'noopener,noreferrer');
      form.reset();
    });
  }
});
