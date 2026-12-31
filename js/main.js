/**
 * MAAZ SOLKAR - CLOUD SUPPORT & OPERATIONS PROFILE
 * Main Global JavaScript Module
 */

(function () {
  'use strict';

  // 1. Theme Management (Dark / Light with LocalStorage & OS Preference Sync)
  const themeToggleBtns = document.querySelectorAll('.theme-toggle-btn');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const darkMedia = window.matchMedia('(prefers-color-scheme: dark)');
  let lastModalTrigger = null;

  function applyTheme(theme, persist = false) {
    const resolved = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', resolved);
    if (persist) {
      try {
        localStorage.setItem('theme', resolved);
      } catch (e) {
        // Ignore storage errors in restricted browsing modes
      }
    }
    if (themeMeta) {
      themeMeta.setAttribute('content', resolved === 'dark' ? '#0b0f10' : '#f5f7f6');
    }
    const isDark = resolved === 'dark';
    themeToggleBtns.forEach(btn => {
      btn.setAttribute('aria-label', isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme');
      btn.setAttribute('aria-pressed', String(!isDark));
    });
  }

  let storedTheme = null;
  try {
    storedTheme = localStorage.getItem('theme');
  } catch (e) {
    storedTheme = null;
  }

  if (storedTheme === 'light' || storedTheme === 'dark') {
    applyTheme(storedTheme, false);
  } else {
    applyTheme('dark', false); // Default dark executive cloud theme
  }

  if (darkMedia && typeof darkMedia.addEventListener === 'function') {
    darkMedia.addEventListener('change', (e) => {
      let currentStored = null;
      try {
        currentStored = localStorage.getItem('theme');
      } catch (err) {
        currentStored = null;
      }
      if (!currentStored) {
        applyTheme(e.matches ? 'dark' : 'light', false);
      }
    });
  }

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const target = current === 'dark' ? 'light' : 'dark';
      applyTheme(target, true);
      showToast(`Switched to ${target === 'dark' ? 'Dark' : 'Light'} Mode`, 'info');
    });
  });

  // 2. Sticky Header Elevation & Back to Top
  const siteHeader = document.querySelector('.site-header');
  const backToTopBtn = document.querySelector('.back-to-top');

  function updateScrollUI() {
    const scrollY = window.scrollY;
    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', scrollY > 16);
    }
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('show', scrollY > 360);
    }
  }

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 3. Mobile Navigation Drawer
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const mobileBackdrop = document.querySelector('.mobile-drawer-backdrop');

  function openMobileNav() {
    if (mobileDrawer && mobileBackdrop) {
      mobileDrawer.classList.add('open');
      mobileBackdrop.classList.add('open');
      document.body.style.overflow = 'hidden';
      if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'true');
    }
  }

  function closeMobileNav() {
    if (mobileDrawer && mobileBackdrop) {
      mobileDrawer.classList.remove('open');
      mobileBackdrop.classList.remove('open');
      document.body.style.overflow = '';
      if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
    }
  }

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer && mobileDrawer.classList.contains('open');
      if (isOpen) closeMobileNav();
      else openMobileNav();
    });
  }

  if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', closeMobileNav);
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileNav();
      closeModal();
    }
  });

  // 4. Global Accessible Toast Notification System (Crisp SVG Icons)
  const TOAST_ICONS = {
    success: '<svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M5 13l4 4L19 7"/></svg>',
    error: '<svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/></svg>',
    info: '<svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" stroke-width="2"/><path stroke-linecap="round" stroke-width="2" d="M12 8h.01M12 12v4"/></svg>'
  };

  window.showToast = function (message, type = 'info') {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }

    const kind = TOAST_ICONS[type] ? type : 'info';
    toast.className = `toast toast--${kind}`;
    toast.innerHTML = `<span class="toast-icon">${TOAST_ICONS[kind]}</span><span></span>`;
    toast.lastElementChild.textContent = message;
    toast.classList.add('show');

    clearTimeout(window._toastTimeout);
    window._toastTimeout = setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  };

  // 5. One-Click Clipboard Copying
  window.copyToClipboard = function (text, successMsg = 'Copied to clipboard!') {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(successMsg, 'success');
      }).catch(() => {
        fallbackCopy(text, successMsg);
      });
    } else {
      fallbackCopy(text, successMsg);
    }
  };

  function fallbackCopy(text, successMsg) {
    const input = document.createElement('textarea');
    input.value = text;
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand('copy');
      showToast(successMsg, 'success');
    } catch (e) {
      showToast('Could not copy automatically. Please copy manually.', 'error');
    }
    document.body.removeChild(input);
  }

  // 6. Project Architecture Diagram Modal (with Focus Management)
  const modalBackdrop = document.querySelector('.modal-backdrop');
  const modalTitle = document.querySelector('.modal-title');
  const modalBody = document.querySelector('.modal-body');
  const modalCloseBtn = document.querySelector('.modal-close-btn');

  window.openProjectModal = function (title, imgSrc, detailsHtml) {
    if (!modalBackdrop || !modalBody) return;
    lastModalTrigger = document.activeElement;
    if (modalTitle) modalTitle.textContent = title;
    modalBody.innerHTML = `
      <div style="text-align: center; margin-bottom: 18px;">
        <img src="${imgSrc}" alt="${title} Architecture Diagram" style="width: 100%; max-height: 480px; object-fit: contain; background: #0c1322; border-radius: 10px; border: 1px solid rgba(148, 163, 184, 0.25);">
      </div>
      <div class="modal-spec">${detailsHtml || ''}</div>
    `;
    modalBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
    if (modalCloseBtn) modalCloseBtn.focus();
  };

  window.closeModal = function () {
    if (modalBackdrop && modalBackdrop.classList.contains('open')) {
      modalBackdrop.classList.remove('open');
      document.body.style.overflow = '';
      if (lastModalTrigger && typeof lastModalTrigger.focus === 'function') {
        lastModalTrigger.focus();
        lastModalTrigger = null;
      }
    }
  };

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeModal);
  }
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  // 7. Subtle Scroll Reveal (respects reduced motion)
  const revealItems = document.querySelectorAll('.reveal');
  if (revealItems.length > 0 && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-reveal');
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -24px 0px' });
    revealItems.forEach(el => observer.observe(el));
  }

})();