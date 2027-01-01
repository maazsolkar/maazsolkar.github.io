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

  const mobileClose = document.querySelector('.mobile-drawer-close');
  // Everything behind the open menu, so keyboard and screen readers stay inside it
  const pageRegions = document.querySelectorAll('.site-header, main, .site-footer, .back-to-top');

  function setMobileNav(open) {
    if (!mobileDrawer || !mobileBackdrop) return;
    if (mobileDrawer.classList.contains('open') === open) return;
    mobileDrawer.classList.toggle('open', open);
    mobileBackdrop.classList.toggle('open', open);
    mobileDrawer.inert = !open;
    pageRegions.forEach(el => { el.inert = open; });
    document.body.style.overflow = open ? 'hidden' : '';
    if (mobileToggle) mobileToggle.setAttribute('aria-expanded', String(open));
    const target = open ? mobileClose : mobileToggle;
    if (target) target.focus();
  }

  if (mobileToggle) mobileToggle.addEventListener('click', () => setMobileNav(true));
  if (mobileClose) mobileClose.addEventListener('click', () => setMobileNav(false));
  if (mobileBackdrop) mobileBackdrop.addEventListener('click', () => setMobileNav(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setMobileNav(false);
  });
  // The menu button disappears above this width, so close the menu with it
  window.matchMedia('(min-width: 1025px)').addEventListener('change', (e) => {
    if (e.matches) setMobileNav(false);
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
      if (!document.execCommand('copy')) throw new Error('copy refused');
      showToast(successMsg, 'success');
    } catch (e) {
      showToast('Could not copy automatically. Please copy manually.', 'error');
    }
    document.body.removeChild(input);
  }

  // 6. Full project diagram (native dialog keeps focus inside and returns it on close)
  const diagramDialog = document.querySelector('.arch-dialog');
  if (diagramDialog) {
    const dialogTitle = diagramDialog.querySelector('.modal-title');
    const dialogBody = diagramDialog.querySelector('.modal-body');

    document.querySelectorAll('[data-open-diagram]').forEach(btn => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.project-card');
        const diagram = card.querySelector('.arch').cloneNode(true);
        diagram.classList.add('arch--full');
        const spec = document.createElement('div');
        spec.className = 'modal-spec';
        spec.append(card.querySelector('.project-spec').content.cloneNode(true));
        dialogTitle.textContent = card.querySelector('.project-title').textContent;
        dialogBody.replaceChildren(diagram, spec);
        document.body.style.overflow = 'hidden';
        diagramDialog.showModal();
        dialogBody.scrollTop = 0;
      });
    });

    diagramDialog.querySelector('.modal-close-btn').addEventListener('click', () => diagramDialog.close());
    diagramDialog.addEventListener('click', (e) => {
      if (e.target === diagramDialog) diagramDialog.close();
    });
    diagramDialog.addEventListener('close', () => {
      document.body.style.overflow = '';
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