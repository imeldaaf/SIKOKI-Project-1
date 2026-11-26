/**
 * Portfolio Website - Script Interaktivitas (Tahap 1)
 * Komunitas: SIKOKI - Universitas Nusantara PGRI Kediri
 * Standar: Vanilla JavaScript, performa tinggi, aksesibel (WCAG AA)
 */

document.addEventListener('DOMContentLoaded', () => {
  // Inisialisasi Lucide Icons jika library tersedia melalui CDN
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    try {
      window.lucide.createIcons();
    } catch (err) {
      console.warn('Lucide icons gagal diinisialisasi:', err);
    }
  }

  // --- Seleksi Elemen DOM ---
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconHamburger = document.getElementById('icon-hamburger');
  const iconClose = document.getElementById('icon-close');
  const navLinks = document.querySelectorAll('.nav-link');
  const navbar = document.getElementById('navbar');

  // --- Fungsi Navigasi Mobile (FR-04, FR-05, FR-06) ---
  const toggleMobileMenu = (forceState = null) => {
    if (!mobileMenuBtn || !mobileMenu) return;

    const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
    const nextState = forceState !== null ? forceState : !isExpanded;

    mobileMenuBtn.setAttribute('aria-expanded', String(nextState));

    if (nextState) {
      // Buka menu
      mobileMenu.classList.remove('hidden');
      // Berikan sedikit jeda untuk animasi transisi jika ada
      requestAnimationFrame(() => {
        mobileMenu.classList.remove('opacity-0', '-translate-y-2');
        mobileMenu.classList.add('opacity-100', 'translate-y-0');
      });
      if (iconHamburger && iconClose) {
        iconHamburger.classList.add('hidden');
        iconClose.classList.remove('hidden');
      }
      mobileMenuBtn.setAttribute('aria-label', 'Tutup menu navigasi');
    } else {
      // Tutup menu
      mobileMenu.classList.remove('opacity-100', 'translate-y-0');
      mobileMenu.classList.add('opacity-0', '-translate-y-2');
      setTimeout(() => {
        mobileMenu.classList.add('hidden');
      }, 200);
      if (iconHamburger && iconClose) {
        iconHamburger.classList.remove('hidden');
        iconClose.classList.add('hidden');
      }
      mobileMenuBtn.setAttribute('aria-label', 'Buka menu navigasi');
    }
  };

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMobileMenu();
    });
  }

  // Tutup menu mobile ketika salah satu tautan dipilih (FR-06)
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (mobileMenuBtn && mobileMenuBtn.getAttribute('aria-expanded') === 'true') {
        toggleMobileMenu(false);
      }
    });
  });

  // Tutup menu jika pengguna menekan tombol Escape (Aksesibilitas)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenuBtn && mobileMenuBtn.getAttribute('aria-expanded') === 'true') {
      toggleMobileMenu(false);
      mobileMenuBtn.focus();
    }
  });

  // Tutup menu jika mengklik di luar area navigasi
  document.addEventListener('click', (e) => {
    if (
      mobileMenu &&
      !mobileMenu.contains(e.target) &&
      mobileMenuBtn &&
      !mobileMenuBtn.contains(e.target) &&
      mobileMenuBtn.getAttribute('aria-expanded') === 'true'
    ) {
      toggleMobileMenu(false);
    }
  });

  // --- Scroll Spy & Active Nav Link Highlighting ---
  const sections = document.querySelectorAll('section[id]');

  const handleScrollSpy = () => {
    const scrollPosition = window.scrollY + 120; // Offset navbar

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('text-emerald-400', 'font-semibold');
            link.classList.remove('text-slate-300');
            link.setAttribute('aria-current', 'page');
          } else if (link.getAttribute('href').startsWith('#')) {
            link.classList.remove('text-emerald-400', 'font-semibold');
            link.classList.add('text-slate-300');
            link.removeAttribute('aria-current');
          }
        });
      }
    });

    // Shadow & visual feedback pada navbar saat di-scroll
    if (navbar) {
      if (window.scrollY > 20) {
        navbar.classList.add('bg-slate-950/90', 'shadow-lg', 'shadow-slate-950/50', 'backdrop-blur-md');
        navbar.classList.remove('bg-slate-950/60');
      } else {
        navbar.classList.remove('bg-slate-950/90', 'shadow-lg', 'shadow-slate-950/50');
        navbar.classList.add('bg-slate-950/60');
      }
    }
  };

  window.addEventListener('scroll', handleScrollSpy, { passive: true });
  handleScrollSpy(); // Panggil saat awal render

  // --- Smooth Scrolling dengan Offset Navbar ---
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        e.preventDefault();
        const navHeight = navbar ? navbar.offsetHeight : 70;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        window.scrollTo({
          top: targetPosition,
          behavior: prefersReducedMotion ? 'auto' : 'smooth'
        });

        // Set fokus ke target section untuk screen reader & keyboard navigation
        targetElement.setAttribute('tabindex', '-1');
        targetElement.focus({ preventScroll: true });
      }
    });
  });

  // Log konfirmasi kesiapan
  console.log('Portofolio Pribadi (SIKOKI - Tahap 1): Siap dan aktif.');
});
