import './styles/main.css';

interface NavItem {
  label: string;
  href: string;
}

interface RouteModule {
  initHomePage?: () => void;
  initServicesPage?: () => void;
  initMastersPage?: () => void;
  initAboutPage?: () => void;
  initContactPage?: () => void;
  initLegalPage?: () => void;
  initGiftCardsPage?: () => void;
}

const META_BASE = document.querySelector<HTMLMetaElement>('meta[name="app-base"]');
const BASE_PATH = META_BASE?.content && META_BASE.content !== '%BASE_URL%' ? META_BASE.content : '/BeautyStudio/';

const NAV_ITEMS: NavItem[] = [
  { label: 'Головна', href: '/' },
  { label: 'Послуги', href: '/services' },
  { label: 'Про нас', href: '/about' },
  { label: 'Майстри', href: '/masters' },
  { label: 'Контакти', href: '/contact' },
];

function $(selector: string, root: Document | HTMLElement = document): HTMLElement | null {
  return root.querySelector(selector);
}

function baseUrl(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  const base = BASE_PATH.endsWith('/') ? BASE_PATH : `${BASE_PATH}/`;
  if (path === base.slice(0, -1) || path.startsWith(base)) return path;
  return `${base}${path.slice(1)}`;
}

function routePath(pathname: string): string {
  const base = BASE_PATH.endsWith('/') ? BASE_PATH : `${BASE_PATH}/`;
  if (pathname === BASE_PATH || pathname === base.slice(0, -1)) return '/';
  if (pathname.startsWith(base)) return `/${pathname.slice(base.length)}`;
  return pathname;
}

function applyBasePaths(root: Document | HTMLElement): void {
  root.querySelectorAll<HTMLElement>('[href], [src], [style]').forEach(element => {
    for (const attribute of ['href', 'src']) {
      const value = element.getAttribute(attribute);
      if (value?.startsWith('/') && !value.startsWith('//')) {
        element.setAttribute(attribute, baseUrl(value));
      }
    }
    const style = element.getAttribute('style');
    if (style) {
      element.setAttribute(
        'style',
        style.replace(/url\((['"]?)\/([^/])/g, (_match, quote, rest) => `url(${quote}${baseUrl(`/${rest}`)}`)
      );
    }
  });
}

class ModalManager {
  private container = $('#modal-container')!;

  open(content: HTMLElement): void {
    this.container.replaceChildren(content);
  }

  close(): void {
    this.container.replaceChildren();
  }
}

class ToastManager {
  private container = $('#toast-container')!;

  show(message: string, options: { type?: 'success' | 'error' | 'info'; title?: string } = {}): void {
    const toast = document.createElement('div');
    toast.className = `toast toast-${options.type ?? 'info'}`;
    toast.textContent = options.title ? `${options.title}: ${message}` : message;
    this.container.appendChild(toast);
  }

  success(message: string, title?: string): void { this.show(message, { type: 'success', title }); }
  error(message: string, title?: string): void { this.show(message, { type: 'error', title }); }
  info(message: string, title?: string): void { this.show(message, { type: 'info', title }); }
}

class ScrollReveal {
  private observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        this.observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -10% 0px' });

  observe(element: HTMLElement): void {
    this.observer.observe(element);
  }

  init(root: Document | HTMLElement = document): void {
    root.querySelectorAll<HTMLElement>(
      '.scroll-reveal, .scroll-reveal-slow, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-up'
    ).forEach(element => this.observe(element));
  }
}

export class App {
  public modal = new ModalManager();
  public toast = new ToastManager();
  public scrollReveal = new ScrollReveal();

  constructor() {
    this.renderHeader();
    this.renderFooter();
    this.scrollReveal.init();
  }

  setPageTitle(title: string): void {
    document.title = `${title} — BeautyStudio`;
  }

  setHeaderDarkMode(_isDark: boolean): void {}

  navigate(path: string): void {
    const url = new URL(baseUrl(path), window.location.href);
    if (url.origin !== window.location.origin || !url.pathname.startsWith(BASE_PATH)) {
      window.location.assign(url.href);
      return;
    }

    window.history.pushState({}, '', url);
    void (async () => {
      await loadPageModule(routePath(url.pathname));
      if (url.hash) {
        document.querySelector(url.hash)?.scrollIntoView({ block: 'start' });
      } else {
        window.scrollTo(0, 0);
      }
    })();
  }

  private renderHeader(): void {
    const header = $('#header');
    if (!header) return;
    header.innerHTML = `
      <div class="container header-inner">
        <a href="${BASE_PATH}" class="logo" aria-label="BeautyStudio — головна">BeautyStudio</a>
        <nav class="flex items-center gap-2" aria-label="Основна навігація" data-desktop-nav>
          ${NAV_ITEMS.map(item => `<a href="${baseUrl(item.href)}" class="nav-link" data-nav-link>${item.label}</a>`).join('')}
        </nav>
      </div>`;
  }

  private renderFooter(): void {
    const footer = $('#footer');
    if (!footer) return;
    footer.innerHTML = `
      <div class="container">
        <p class="footer-copyright">© ${new Date().getFullYear()} BeautyStudio. Усі права захищені.</p>
      </div>`;
  }
}

declare global {
  interface Window {
    app: App;
  }
}

async function loadPageModule(path: string): Promise<void> {
  let module: RouteModule;

  switch (path) {
    case '/':
    case '/index.html':
      module = await import('./pages/home');
      module.initHomePage?.();
      break;
    case '/services':
      module = await import('./pages/services');
      module.initServicesPage?.();
      break;
    case '/masters':
      module = await import('./pages/masters');
      module.initMastersPage?.();
      break;
    case '/about':
      module = await import('./pages/about');
      module.initAboutPage?.();
      break;
    case '/contact':
      module = await import('./pages/contact');
      module.initContactPage?.();
      break;
    case '/privacy':
    case '/terms':
    case '/cookies':
      module = await import('./pages/legal');
      module.initLegalPage?.();
      break;
    case '/gift-cards':
      module = await import('./pages/gift-cards');
      module.initGiftCardsPage?.();
      break;
    default:
      module = await import('./pages/home');
      module.initHomePage?.();
  }

  applyBasePaths(document);
  window.app.scrollReveal.init(document);
}

async function bootstrap(): Promise<void> {
  window.app = new App();
  applyBasePaths(document);
  await loadPageModule(routePath(window.location.pathname));

  window.addEventListener('popstate', async () => {
    await loadPageModule(routePath(window.location.pathname));
  });

  document.addEventListener('click', event => {
    if (!(event instanceof MouseEvent) || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    const anchor = (event.target as HTMLElement).closest<HTMLAnchorElement>('a[href]');
    if (!anchor) return;
    const href = anchor.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;

    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin || !url.pathname.startsWith(BASE_PATH)) return;

    event.preventDefault();
    window.app.navigate(`${url.pathname}${url.search}${url.hash}`);
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => void bootstrap());
} else {
  void bootstrap();
}

export { ModalManager, ScrollReveal, ToastManager };
export type { NavItem };
