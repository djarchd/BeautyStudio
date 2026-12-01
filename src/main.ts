/* ==========================================================================
   MAIN ENTRY POINT — BeautyStudio
   Ініціалізація додатку, маршрутизація, спільні компоненти
   ========================================================================== */

import './styles/main.css';

// ============================================================================
// Types
// ============================================================================

interface Route {
  path: string;
  render: () => Promise<HTMLElement> | HTMLElement;
  title?: string;
}

interface NavItem {
  label: string;
  href: string;
  current?: boolean;
}

// ============================================================================
// Constants
// ============================================================================

const NAV_ITEMS: NavItem[] = [
  { label: 'Головна', href: '/' },
  { label: 'Послуги', href: '/services' },
  { label: 'Про нас', href: '/about' },
  { label: 'Майстри', href: '/masters' },
  { label: 'Контакти', href: '/contact' },
];

const FOOTER_LINKS = {
  Послуги: [
    { label: 'Догляд за обличчям', href: '/services#face' },
    { label: 'Масаж', href: '/services#massage' },
    { label: 'Тіло', href: '/services#body' },
    { label: 'Нігті', href: '/services#nails' },
  ],
  Інформація: [
    { label: 'Про студію', href: '/about' },
    { label: 'Майстри', href: '/masters' },
    { label: 'Блог', href: '/blog' },
    { label: 'FAQ', href: '/faq' },
  ],
  Контакти: [
    { label: 'Записатися', href: '/contact#booking' },
    { label: 'Як доїхати', href: '/contact#location' },
    { label: 'Подарункові сертифікати', href: '/gift-cards' },
    { label: 'Вакансії', href: '/careers' },
  ],
  Правове: [
    { label: 'Політика конфіденційності', href: '/privacy' },
    { label: 'Умови використання', href: '/terms' },
    { label: 'Cookie policy', href: '/cookies' },
  ],
};

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com', icon: 'instagram' },
  { label: 'Telegram', href: 'https://t.me', icon: 'telegram' },
  { label: 'VK', href: 'https://vk.com', icon: 'vk' },
];

// ============================================================================
// SVG Icons (inline)
// ============================================================================

const ICONS: Record<string, string> = {
  instagram: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line></svg>`,
  telegram: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>`,
  vk: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8.5"></path><path d="M12 14v4"></path><path d="M16 10h-4"></path><path d="M10 10h.01"></path></svg>`,
  arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>`,
  arrowUp: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 15l-6-6-6 6"></path></svg>`,
  menu: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="6" y2="6"></line><line x1="4" x2="20" y1="12" y2="12"></line><line x1="4" x2="20" y1="18" y2="18"></line></svg>`,
  close: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" x2="6" y1="6" y2="18"></line><line x1="6" x2="18" y1="6" y2="18"></line></svg>`,
  location: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
  phone: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,
  email: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>`,
  clock: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
  check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
  quote: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 2v9c0 3 2.5 4.5 5 4.5z"></path><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 2v9c0 3 2.5 4.5 5 4.5z"></path></svg>`,
};

// ============================================================================
// Utility Functions
// ============================================================================

function $(selector: string, root: Document | HTMLElement = document): HTMLElement | null {
  return root.querySelector(selector);
}

function $$(selector: string, root: Document | HTMLElement = document): NodeListOf<HTMLElement> {
  return root.querySelectorAll(selector);
}

function createElement(html: string): HTMLElement {
  const template = document.createElement('template');
  template.innerHTML = html.trim();
  return template.content.firstElementChild as HTMLElement;
}

function renderIcon(name: string): string {
  return ICONS[name] ?? '';
}

function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

// ============================================================================
// Header Component
// ============================================================================

class Header {
  private element: HTMLElement;
  private mobileMenuBtn: HTMLButtonElement | null = null;
  private lastScrollY = 0;

  constructor() {
    this.element = this.create();
    this.init();
  }

  private create(): HTMLElement {
    const navLinks = NAV_ITEMS.map(
      item => `
      <a href="${item.href}" class="nav-link" data-nav-link>${item.label}</a>
    `
    ).join('');

    return createElement(`
      <header class="header" role="banner">
        <div class="container header-inner">
          <a href="/" class="logo" aria-label="BeautyStudio — головна">BeautyStudio</a>

          <nav class="flex items-center gap-2" aria-label="Основна навігація" style="display:none;" data-desktop-nav>
            ${navLinks}
          </nav>

          <div class="flex items-center gap-4" style="display:none;" data-desktop-actions>
            <a href="/contact#booking" class="btn btn-primary btn-on-dark btn-sm">
              Записатися
              <span class="btn-icon" aria-hidden="true">${renderIcon('arrowRight')}</span>
            </a>
          </div>

          <button
            class="header-menu-btn"
            aria-label="Відкрити меню"
            aria-expanded="false"
            aria-controls="mobile-menu"
            data-mobile-menu-btn
          >
            ${renderIcon('menu')}
          </button>
        </div>
      </header>
    `);
  }

  private init(): void {
    this.mobileMenuBtn = this.element.querySelector('[data-mobile-menu-btn]') as HTMLButtonElement;

    // Scroll effect — subtle shadow only
    window.addEventListener(
      'scroll',
      debounce(() => this.handleScroll(), 10),
      { passive: true }
    );

    // Mobile menu toggle
    this.mobileMenuBtn?.addEventListener('click', () => this.toggleMobileMenu());

    // Active link highlighting
    this.updateActiveLink();
    window.addEventListener('popstate', () => this.updateActiveLink());
  }

  private handleScroll(): void {
    const scrollY = window.scrollY;
    if (scrollY > 20) {
      this.element.classList.add('scrolled');
    } else {
      this.element.classList.remove('scrolled');
    }
    this.lastScrollY = scrollY;
  }

  private toggleMobileMenu(): void {
    const mobileMenu = $('#mobile-menu');
    const isOpen = mobileMenu?.classList.toggle('is-open') ?? false;
    this.mobileMenuBtn?.setAttribute('aria-expanded', String(isOpen));
    mobileMenu?.setAttribute('aria-hidden', String(!isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  private updateActiveLink(): void {
    const currentPath = window.location.pathname;
    $$('[data-nav-link]').forEach(link => {
      const href = link.getAttribute('href') ?? '';
      const isCurrent = href === currentPath || (href !== '/' && currentPath.startsWith(href));
      link.toggleAttribute('aria-current', isCurrent);
      if (isCurrent) link.setAttribute('aria-current', 'page');
    });
  }

  public mount(target: HTMLElement): void {
    target.appendChild(this.element);
  }

  // No-op: header is always light now
  public setDarkMode(_isDark: boolean): void {
    // Header stays light on all pages
  }
}

// ============================================================================
// Footer Component
// ============================================================================

class Footer {
  private element: HTMLElement;

  constructor() {
    this.element = this.create();
  }

  private create(): HTMLElement {
    const columns = Object.entries(FOOTER_LINKS)
      .map(
        ([title, links]) => `
      <div>
        <h3 class="footer-title">${title}</h3>
        <nav class="footer-links" aria-label="${title}">
          ${links
            .map(
              link => `
            <a href="${link.href}" class="footer-link">${link.label}</a>
          `
            )
            .join('')}
        </nav>
      </div>
    `
      )
      .join('');

    const socialLinks = SOCIAL_LINKS.map(
      link => `
      <a href="${link.href}" class="footer-social-link" aria-label="${link.label}" target="_blank" rel="noopener noreferrer">
        ${renderIcon(link.icon)}
      </a>
    `
    ).join('');

    return createElement(`
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="/" class="logo" style="display:inline-block;margin-bottom:var(--space-4);">BeautyStudio</a>
            <p style="font-size:var(--text-body-sm);line-height:var(--leading-relaxed);color:var(--color-parchment-200);">
              Доглядові ритуали, затишний простір і трохи більше часу для себе.
            </p>
          </div>
          ${columns}
        </div>

        <div class="footer-bottom">
          <p class="footer-copyright">© ${new Date().getFullYear()} BeautyStudio. Усі права захищені.</p>
          <div class="footer-social" role="list" aria-label="Соціальні мережі">
            ${socialLinks}
          </div>
          <button
            type="button"
            class="btn btn-ghost btn-sm back-to-top"
            aria-label="Повернутися на початок сторінки"
            title="Наверх"
            style="display: none;"
          >
            <span aria-hidden="true">${renderIcon('arrowUp')}</span>
            <span class="visually-hidden">Наверх</span>
          </button>
        </div>
      </div>
    `);
  }

  public mount(target: HTMLElement): void {
    target.appendChild(this.element);
  }
}

// ============================================================================
// Mobile Menu Component
// ============================================================================

class MobileMenu {
  private element: HTMLElement;

  constructor() {
    this.element = $('#mobile-menu')!;
    this.render();
  }

  private render(): void {
    const navLinks = NAV_ITEMS.map(
      item => `
      <a href="${item.href}" class="mobile-menu-link" data-nav-link">${item.label}</a>
    `
    ).join('');

    this.element.innerHTML = `
      <nav class="flex-1" aria-label="Мобільна навігація">
        ${navLinks}
      </nav>
      <div class="border-t border-dark pt-6 flex flex-col gap-4">
        <a href="/contact#booking" class="btn btn-primary btn-on-dark w-full justify-center">
          Записатися на прийом
          <span class="btn-icon" aria-hidden="true">${renderIcon('arrowRight')}</span>
        </a>
        <div class="flex gap-4 justify-center">
          ${SOCIAL_LINKS.map(
            link => `
            <a href="${link.href}" class="footer-social-link" aria-label="${link.label}" target="_blank" rel="noopener noreferrer">
              ${renderIcon(link.icon)}
            </a>
          `
          ).join('')}
        </div>
      </div>
    `;

    // Close on link click
    this.element.querySelectorAll('[data-nav-link]').forEach(link => {
      link.addEventListener('click', () => this.close());
    });
  }

  public close(): void {
    this.element.classList.remove('is-open');
    this.element.setAttribute('aria-hidden', 'true');
    $('#header [data-mobile-menu-btn]')?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
}

// ============================================================================
// Modal System
// ============================================================================

class ModalManager {
  private container: HTMLElement;
  private currentModal: HTMLElement | null = null;

  constructor() {
    this.container = $('#modal-container')!;
  }

  public open(
    content: HTMLElement,
    options: { closeOnBackdrop?: boolean; closeOnEscape?: boolean } = {}
  ): void {
    const { closeOnBackdrop = true, closeOnEscape = true } = options;

    const modal = createElement(`
      <div class="modal-backdrop" data-modal-backdrop></div>
      <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div class="modal-header">
          <h2 id="modal-title" class="modal-title"></h2>
          <button class="modal-close" aria-label="Закрити" data-modal-close>${renderIcon('close')}</button>
        </div>
        <div class="modal-body"></div>
        <div class="modal-footer"></div>
      </div>
    `);

    const backdrop = modal.querySelector('[data-modal-backdrop]') as HTMLElement;
    const modalEl = modal.querySelector('.modal') as HTMLElement;
    const body = modalEl.querySelector('.modal-body') as HTMLElement;
    const closeBtn = modalEl.querySelector('[data-modal-close]') as HTMLElement;

    // Move content into modal body
    body.appendChild(content);

    // Focus management
    const focusableElements = modalEl.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && closeOnEscape) {
        this.close();
      }
      if (e.key === 'Tab') {
        if (e.shiftKey && document.activeElement === firstFocusable) {
          e.preventDefault();
          lastFocusable?.focus();
        } else if (!e.shiftKey && document.activeElement === lastFocusable) {
          e.preventDefault();
          firstFocusable?.focus();
        }
      }
    };

    const close = () => {
      modalEl.classList.remove('is-open');
      backdrop.classList.remove('is-open');
      document.removeEventListener('keydown', handleKeyDown);
      setTimeout(() => {
        modal.remove();
        this.currentModal = null;
        document.body.style.overflow = '';
      }, 250);
    };

    backdrop.addEventListener('click', () => closeOnBackdrop && close());
    closeBtn.addEventListener('click', close);
    document.addEventListener('keydown', handleKeyDown);

    this.container.appendChild(modal);

    // Force reflow then animate in
    requestAnimationFrame(() => {
      backdrop.classList.add('is-open');
      modalEl.classList.add('is-open');
      firstFocusable?.focus();
    });

    this.currentModal = modalEl;
    document.body.style.overflow = 'hidden';
  }

  public close(): void {
    if (this.currentModal) {
      const backdrop = this.container.querySelector('.modal-backdrop');
      const modalEl = this.currentModal;
      modalEl.classList.remove('is-open');
      backdrop?.classList.remove('is-open');
      document.body.style.overflow = '';
      setTimeout(() => {
        this.container.innerHTML = '';
        this.currentModal = null;
      }, 250);
    }
  }
}

// ============================================================================
// Toast System
// ============================================================================

class ToastManager {
  private container: HTMLElement;

  constructor() {
    this.container = $('#toast-container')!;
  }

  public show(
    message: string,
    options: { type?: 'success' | 'error' | 'info'; title?: string; duration?: number } = {}
  ): void {
    const { type = 'info', title, duration = 5000 } = options;

    const toast = createElement(`
      <div class="toast toast-${type}" role="alert" aria-live="polite">
        <div class="toast-icon" aria-hidden="true">
          ${type === 'success' ? renderIcon('check') : type === 'error' ? renderIcon('close') : ''}
        </div>
        <div class="toast-content">
          ${title ? `<div class="toast-title">${title}</div>` : ''}
          <div class="toast-message">${message}</div>
        </div>
        <button class="toast-close" aria-label="Закрити">${renderIcon('close')}</button>
      </div>
    `);

    const closeBtn = toast.querySelector('.toast-close')!;
    const close = () => {
      toast.style.animation = 'slide-right var(--duration-fast) var(--ease-in-out) reverse';
      setTimeout(() => toast.remove(), 200);
    };

    closeBtn.addEventListener('click', close);

    if (duration > 0) {
      setTimeout(close, duration);
    }

    this.container.appendChild(toast);
  }

  public success(message: string, title?: string): void {
    this.show(message, { type: 'success', title });
  }

  public error(message: string, title?: string): void {
    this.show(message, { type: 'error', title });
  }

  public info(message: string, title?: string): void {
    this.show(message, { type: 'info', title });
  }
}

// ============================================================================
// Scroll Reveal (IntersectionObserver fallback)
// ============================================================================

class ScrollReveal {
  private observer: IntersectionObserver;

  constructor() {
    this.observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            this.observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
    );

    this.init();
  }

  private init(): void {
    // Observe elements with scroll-reveal classes (all variants)
    document
      .querySelectorAll(
        '.scroll-reveal, .scroll-reveal-slow, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-up'
      )
      .forEach(el => {
        this.observer.observe(el);
      });
  }

  public observe(element: HTMLElement): void {
    this.observer.observe(element);
  }
}

// ============================================================================
// App Initialization
// ============================================================================

class App {
  private header: Header;
  private footer: Footer;
  private mobileMenu: MobileMenu;
  public modal: ModalManager;
  public toast: ToastManager;
  public scrollReveal: ScrollReveal;

  constructor() {
    this.header = new Header();
    this.footer = new Footer();
    this.mobileMenu = new MobileMenu();
    this.modal = new ModalManager();
    this.toast = new ToastManager();
    this.scrollReveal = new ScrollReveal();

    this.mount();
    this.initGlobalListeners();
  }

  private mount(): void {
    this.header.mount($('#header')!);
    this.footer.mount($('#footer')!);
  }

  private initGlobalListeners(): void {
    // Smooth scroll for anchor links
    document.addEventListener('click', e => {
      const link = (e.target as HTMLElement).closest('a[href^="#"]');
      if (link) {
        const href = link.getAttribute('href');
        if (href && href !== '#') {
          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            (target as HTMLElement).focus({ preventScroll: true });
          }
        }
      }
    });

    // Global keyboard shortcuts
    document.addEventListener('keydown', e => {
      // ESC closes modals, mobile menu
      if (e.key === 'Escape') {
        this.mobileMenu.close();
        this.modal.close();
      }
    });

    // Respect reduced motion
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleMotionChange = (e: MediaQueryListEvent | MediaQueryList) => {
      document.documentElement.classList.toggle('reduce-motion', e.matches);
    };
    handleMotionChange(mediaQuery);
    mediaQuery.addEventListener('change', handleMotionChange as (e: MediaQueryListEvent) => void);
  }

  public setPageTitle(title: string): void {
    document.title = `${title} — BeautyStudio`;
  }

  // No-op: header is always light now
  public setHeaderDarkMode(_isDark: boolean): void {
    // Header stays light on all pages
  }
}

// ============================================================================
// Page Modules (lazy loaded based on route)
// ============================================================================

async function loadPageModule(path: string): Promise<void> {
  try {
    switch (path) {
      case '/':
      case '/index.html': {
        const mod = await import('./pages/home');
        mod.initHomePage?.();
        break;
      }
      case '/services': {
        const mod = await import('./pages/services');
        mod.initServicesPage?.();
        break;
      }
      case '/masters': {
        const mod = await import('./pages/masters');
        mod.initMastersPage?.();
        break;
      }
      case '/about': {
        const mod = await import('./pages/about');
        mod.initAboutPage?.();
        break;
      }
      case '/contact': {
        const mod = await import('./pages/contact');
        mod.initContactPage?.();
        break;
      }
      case '/privacy':
      case '/terms':
      case '/cookies': {
        const mod = await import('./pages/legal');
        mod.initLegalPage?.();
        break;
      }
      case '/gift-cards': {
        const mod = await import('./pages/gift-cards');
        mod.initGiftCardsPage?.();
        break;
      }
      default:
        console.warn(`No page module for path: ${path}`);
    }
  } catch (error) {
    console.error(`Failed to load page module for ${path}:`, error);
  }
}

// ============================================================================
// Bootstrap
// ============================================================================

async function bootstrap(): Promise<void> {
  const appInstance = new App();
  window.app = appInstance;

  // Load page module for current route
  await loadPageModule(window.location.pathname);

  // Handle navigation (for SPA-like behavior if needed)
  window.addEventListener('popstate', async () => {
    await loadPageModule(window.location.pathname);
  });
}

// Back to top button logic
function initBackToTop(): void {
  const footerBtn = document.querySelector('.footer-bottom .back-to-top');
  const fixedBtn = document.querySelector('.back-to-top:not(.footer-bottom .back-to-top)');

  // If no buttons exist yet, wait for footer to render
  if (!footerBtn && !fixedBtn) {
    // Check again after a short delay for footer to render
    setTimeout(initBackToTop, 100);
    return;
  }

  // Create fixed button if it doesn't exist (for pages without footer)
  let fixedBackToTop: HTMLButtonElement | null = fixedBtn as HTMLButtonElement | null;
  if (!fixedBackToTop) {
    fixedBackToTop = document.createElement('button');
    fixedBackToTop.type = 'button';
    fixedBackToTop.className = 'btn btn-ghost btn-sm back-to-top';
    fixedBackToTop.setAttribute('aria-label', 'Повернутися на початок сторінки');
    fixedBackToTop.innerHTML = ICONS.arrowUp ?? '';
    fixedBackToTop.style.display = 'flex';
    document.body.appendChild(fixedBackToTop);
  }

  const scrollThreshold = 600; // Show after scrolling 600px

  function handleScroll(): void {
    if (!fixedBackToTop) return;
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    if (scrollY > scrollThreshold) {
      fixedBackToTop.classList.add('is-visible');
    } else {
      fixedBackToTop.classList.remove('is-visible');
    }
  }

  function scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Event listeners
  window.addEventListener('scroll', handleScroll, { passive: true });

  const triggerScroll = () => {
    handleScroll();
    scrollToTop();
  };

  footerBtn?.addEventListener('click', triggerScroll);
  fixedBackToTop?.addEventListener('click', triggerScroll);

  // Initial check
  handleScroll();
}

// Wait for DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    bootstrap();
    initBackToTop();
  });
} else {
  bootstrap();
  initBackToTop();
}

// Export for module usage
export { App, Footer, Header, ModalManager, ScrollReveal, ToastManager };
export type { NavItem, Route };
