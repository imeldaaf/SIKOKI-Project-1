/**
 * Website Portofolio Pribadi - Script Interaktivitas (Tahap 1)
 * Mahasiswa Sistem Informasi Semester 5 - Universitas Nusantara PGRI Kediri
 * Komunitas: SIKOKI
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Inisialisasi Lucide Icons jika tersedia melalui CDN
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    try {
      window.lucide.createIcons();
    } catch (error) {
      console.warn('Lucide icons gagal dimuat:', error);
    }
  }

  // 2. Seleksi elemen DOM utama
  const navbar = document.getElementById('navbar');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconHamburger = document.getElementById('icon-hamburger');
  const iconClose = document.getElementById('icon-close');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let closeMenuTimer = null;
  let toastTimer = null;

  // 3. Notifikasi singkat untuk tautan yang disiapkan untuk Tahap 2 (Proyek & Kontak)
  const showStageNotice = (message) => {
    let toast = document.getElementById('stage-notice-toast');

    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'stage-notice-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      toast.className =
        'fixed bottom-5 right-5 z-50 max-w-xs sm:max-w-sm px-4 py-3 rounded-xl bg-ocean-850 border border-sky-400/40 text-slate-100 text-sm shadow-xl flex items-center gap-3 transition-opacity duration-200';
      document.body.appendChild(toast);
    }

    toast.innerHTML = '';
    const dot = document.createElement('span');
    dot.className = 'w-2 h-2 rounded-full bg-sky-400 shrink-0';
    dot.setAttribute('aria-hidden', 'true');

    const text = document.createElement('span');
    text.textContent = message;

    toast.appendChild(dot);
    toast.appendChild(text);
    toast.classList.remove('hidden', 'opacity-0');

    if (toastTimer) {
      clearTimeout(toastTimer);
    }

    toastTimer = setTimeout(() => {
      toast.classList.add('opacity-0');
      setTimeout(() => {
        toast.classList.add('hidden');
      }, motionQuery.matches ? 0 : 200);
    }, 3200);
  };

  // 4. Kontrol menu hamburger responsif
  const setMobileMenuState = (isOpen) => {
    if (!mobileMenuBtn || !mobileMenu) return;

    if (closeMenuTimer) {
      clearTimeout(closeMenuTimer);
      closeMenuTimer = null;
    }

    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileMenuBtn.setAttribute(
      'aria-label',
      isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
    );

    if (iconHamburger && iconClose) {
      iconHamburger.classList.toggle('hidden', isOpen);
      iconClose.classList.toggle('hidden', !isOpen);
    }

    if (isOpen) {
      mobileMenu.classList.remove('hidden');
      if (motionQuery.matches) {
        mobileMenu.classList.remove('opacity-0', '-translate-y-2');
        mobileMenu.classList.add('opacity-100', 'translate-y-0');
      } else {
        requestAnimationFrame(() => {
          mobileMenu.classList.remove('opacity-0', '-translate-y-2');
          mobileMenu.classList.add('opacity-100', 'translate-y-0');
        });
      }
    } else {
      mobileMenu.classList.remove('opacity-100', 'translate-y-0');
      mobileMenu.classList.add('opacity-0', '-translate-y-2');

      const delay = motionQuery.matches ? 0 : 200;
      closeMenuTimer = setTimeout(() => {
        mobileMenu.classList.add('hidden');
        closeMenuTimer = null;
      }, delay);
    }
  };

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      const isCurrentlyOpen = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      setMobileMenuState(!isCurrentlyOpen);
    });
  }

  // Tutup menu mobile otomatis saat tautan navigasi diklik
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      if (mobileMenuBtn && mobileMenuBtn.getAttribute('aria-expanded') === 'true') {
        setMobileMenuState(false);
      }
    });
  });

  // Tutup menu mobile saat menekan tombol Escape
  document.addEventListener('keydown', (event) => {
    if (
      event.key === 'Escape' &&
      mobileMenuBtn &&
      mobileMenuBtn.getAttribute('aria-expanded') === 'true'
    ) {
      setMobileMenuState(false);
      mobileMenuBtn.focus();
    }
  });

  // Tutup menu mobile saat mengklik di luar area navbar/menu
  document.addEventListener('click', (event) => {
    if (
      mobileMenu &&
      mobileMenuBtn &&
      mobileMenuBtn.getAttribute('aria-expanded') === 'true' &&
      !mobileMenu.contains(event.target) &&
      !mobileMenuBtn.contains(event.target)
    ) {
      setMobileMenuState(false);
    }
  });

  // Tutup menu mobile jika layar diperbesar ke desktop (>= 768px)
  window.addEventListener('resize', () => {
    if (
      window.innerWidth >= 768 &&
      mobileMenuBtn &&
      mobileMenuBtn.getAttribute('aria-expanded') === 'true'
    ) {
      setMobileMenuState(false);
    }
  });

  // 5. Scroll Spy & Feedback Visual Navbar saat halaman digulir
  const updateActiveNavigation = () => {
    const navHeight = navbar ? navbar.offsetHeight : 72;
    const scrollMarker = window.scrollY + navHeight + 48;
    let activeSectionId = sections.length > 0 ? sections[0].id : 'hero';

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionBottom = sectionTop + section.offsetHeight;
      if (scrollMarker >= sectionTop && scrollMarker < sectionBottom) {
        activeSectionId = section.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      if (!href || !href.startsWith('#')) return;

      const isMobile = Boolean(link.closest('#mobile-menu'));
      const isActive = href === `#${activeSectionId}`;

      if (isMobile) {
        if (isActive) {
          link.classList.add('text-sky-400', 'bg-ocean-850/70');
          link.classList.remove('text-slate-200');
          link.setAttribute('aria-current', 'page');
        } else if (!link.classList.contains('bg-rose-600')) {
          link.classList.remove('text-sky-400', 'bg-ocean-850/70');
          link.classList.add('text-slate-200');
          link.removeAttribute('aria-current');
        }
      } else {
        if (isActive) {
          link.classList.add('text-sky-400', 'border-sky-400');
          link.classList.remove('text-slate-300', 'border-transparent');
          link.setAttribute('aria-current', 'page');
        } else {
          link.classList.remove('text-sky-400', 'border-sky-400');
          link.classList.add('text-slate-300', 'border-transparent');
          link.removeAttribute('aria-current');
        }
      }
    });

    if (navbar) {
      const isScrolled = window.scrollY > 16;
      navbar.classList.toggle('bg-ocean-950/95', isScrolled);
      navbar.classList.toggle('shadow-lg', isScrolled);
      navbar.classList.toggle('shadow-ocean-950/70', isScrolled);
      navbar.classList.toggle('bg-ocean-900/85', !isScrolled);
    }
  };

  window.addEventListener('scroll', updateActiveNavigation, { passive: true });
  updateActiveNavigation();

  // 6. Smooth Scrolling dengan Offset Navbar & Penanganan Tautan Tahap 2
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetElement = document.querySelector(targetId);

      if (targetElement) {
        event.preventDefault();
        const navHeight = navbar ? navbar.offsetHeight : 72;
        const targetTop =
          targetElement.getBoundingClientRect().top + window.scrollY - navHeight;

        window.scrollTo({
          top: Math.max(0, targetTop),
          behavior: motionQuery.matches ? 'auto' : 'smooth',
        });

        targetElement.setAttribute('tabindex', '-1');
        targetElement.focus({ preventScroll: true });
      } else if (targetId === '#projects' || targetId === '#contact') {
        event.preventDefault();
        const label = targetId === '#projects' ? 'Bagian Proyek' : 'Bagian Kontak';
        showStageNotice(`${label} disiapkan untuk pengembangan Tahap 2.`);
      }
    });
  });
});
