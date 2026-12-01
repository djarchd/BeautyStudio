/* ==========================================================================
   SERVICES PAGE — BeautyStudio
   Каталог послуг з фільтрацією за категоріями
   ========================================================================== */

import type { App } from '../main';

// App instance is available on window.app after bootstrap
declare global {
  interface Window {
    app: App;
  }
}

// ============================================================================
// SVG Icons for Service Categories
// ============================================================================

const SERVICE_ICONS: Record<string, string> = {
  face: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M16 20c0-2.5 1.5-4.5 3.5-5.5"></path><path d="M8 20c0-2.5-1.5-4.5-3.5-5.5"></path><ellipse cx="12" cy="11" rx="4" ry="3"></ellipse><path d="M9 10h.01"></path><path d="M15 10h.01"></path></svg>`,
  body: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v2"></path><path d="M12 19v2"></path><path d="M4.93 4.93l1.41 1.41"></path><path d="M17.66 17.66l1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="M4.93 19.07l1.41-1.41"></path><path d="M17.66 6.34l1.41-1.41"></path><circle cx="12" cy="12" r="4"></circle></svg>`,
  massage: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="M8 12l2 2 4-4"></path><path d="M16 12l-2 2-4-4"></path></svg>`,
  nails: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v4"></path><path d="M12 17v4"></path><path d="M4.93 4.93l2.83 2.83"></path><path d="M16.24 16.24l2.83 2.83"></path><path d="M2 12h4"></path><path d="M18 12h4"></path><path d="M4.93 19.07l2.83-2.83"></path><path d="M16.24 7.76l2.83-2.83"></path></svg>`,
  clock: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
  arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>`,
};

// ============================================================================
// Демонстраційний каталог послуг
// ============================================================================

interface Service {
  id: string;
  category: 'face' | 'body' | 'massage' | 'nails';
  title: string;
  description: string;
  duration: number; // minutes
  price: number; // hryvnias
  popular?: boolean;
}

const SERVICES: Service[] = [
  // FACE
  {
    id: 'face-1',
    category: 'face',
    title: 'Догляд для обличчя',
    description: 'Очищення, тонізація та зволоження засобами, підібраними під потреби шкіри.',
    duration: 60,
    price: 1800,
  },
  {
    id: 'face-2',
    category: 'face',
    title: 'Очищення та відновлення',
    description: 'Делікатне очищення, за потреби — ультразвукова чи ручна техніка, та заспокійлива маска.',
    duration: 90,
    price: 2900,
    popular: true,
  },
  {
    id: 'face-3',
    category: 'face',
    title: 'Делікатний пілінг',
    description: 'Оновлювальний догляд для більш рівного тону та гладкості шкіри. Метод обираємо індивідуально.',
    duration: 60,
    price: 3400,
  },
  {
    id: 'face-4',
    category: 'face',
    title: 'Апаратний догляд для обличчя',
    description: 'Комфортна процедура з мікрострумами та RF для тих, хто хоче додати догляду нових відчуттів.',
    duration: 75,
    price: 3900,
  },
  {
    id: 'face-5',
    category: 'face',
    title: 'Інтенсивне зволоження',
    description: 'Ін’єкційна процедура з гіалуроновою кислотою. Проводиться після індивідуальної консультації.',
    duration: 60,
    price: 4800,
  },
  {
    id: 'face-6',
    category: 'face',
    title: 'PRP-догляд для обличчя',
    description: 'Процедура з використанням плазми крові. Показання та можливість проведення визначає фахівець.',
    duration: 90,
    price: 6000,
  },

  // BODY
  {
    id: 'body-1',
    category: 'body',
    title: 'Обгортання з морськими водоростями',
    description: 'Теплий догляд із морськими компонентами та часом для повного розслаблення.',
    duration: 60,
    price: 2200,
  },
  {
    id: 'body-2',
    category: 'body',
    title: 'Апаратний масаж тіла',
    description: 'Апаратна процедура для тіла з індивідуальним налаштуванням інтенсивності.',
    duration: 45,
    price: 1900,
  },
  {
    id: 'body-3',
    category: 'body',
    title: 'Кріодогляд для тіла',
    description: 'Апаратна процедура для однієї зони. Перед записом потрібна консультація фахівця.',
    duration: 60,
    price: 7200,
  },
  {
    id: 'body-4',
    category: 'body',
    title: 'RF-догляд для тіла',
    description: 'Апаратний догляд із контрольованим тепловим впливом — комфортно та з увагою до ваших відчуттів.',
    duration: 60,
    price: 3000,
  },
  {
    id: 'body-5',
    category: 'body',
    title: 'Ритуал для тіла',
    description: 'М’яке скрабування, живильна олія та обгортання — неспішний догляд від голови до п’ят.',
    duration: 90,
    price: 3400,
  },

  // MASSAGE
  {
    id: 'massage-1',
    category: 'massage',
    title: 'Розслаблювальний масаж',
    description: 'Плавні масажні рухи та спокійний ритм, щоб перемкнутися з буденних справ на відпочинок.',
    duration: 60,
    price: 1800,
  },
  {
    id: 'massage-2',
    category: 'massage',
    title: 'М’який лімфодренажний масаж',
    description: 'Делікатна техніка масажу для легкості та комфорту тіла.',
    duration: 60,
    price: 2000,
  },
  {
    id: 'massage-3',
    category: 'massage',
    title: 'Міофасціальний реліз',
    description: 'Масаж із фокусом на м’яку роботу з тканинами та відчуттям скутості.',
    duration: 90,
    price: 3000,
    popular: true,
  },
  {
    id: 'massage-4',
    category: 'massage',
    title: 'Масаж у спокійному ритмі',
    description: 'Дуже м’які дотики, тиша та час, щоб розслабитися й відновити сили.',
    duration: 60,
    price: 2600,
  },
  {
    id: 'massage-5',
    category: 'massage',
    title: 'Масаж після активного дня',
    description: 'Масаж із фокусом на ділянках, що втомилися після тренування чи насиченого дня.',
    duration: 60,
    price: 2200,
  },
  {
    id: 'massage-6',
    category: 'massage',
    title: 'Ритуал «Тиша»',
    description: 'Тривалий розслаблювальний масаж, теплі олії та спокійна музика — час без поспіху.',
    duration: 180,
    price: 10000,
  },

  // NAILS
  {
    id: 'nails-1',
    category: 'nails',
    title: 'Апаратний манікюр',
    description: 'Догляд за нігтями та кутикулою, надання форми й завершальне зволоження.',
    duration: 60,
    price: 1100,
  },
  {
    id: 'nails-2',
    category: 'nails',
    title: 'Манікюр із покриттям',
    description: 'Охайна форма та стійке кольорове покриття у відтінку на ваш вибір.',
    duration: 45,
    price: 900,
  },
  {
    id: 'nails-3',
    category: 'nails',
    title: 'Моделювання нігтів',
    description: 'Довжина та форма, підібрані під ваші побажання, з акуратним покриттям.',
    duration: 120,
    price: 2200,
  },
  {
    id: 'nails-4',
    category: 'nails',
    title: 'Апаратний педикюр',
    description: 'Догляд за стопами та нігтями, надання форми й зволоження шкіри.',
    duration: 75,
    price: 1400,
  },
  {
    id: 'nails-5',
    category: 'nails',
    title: 'SPA-догляд для рук і ніг',
    description: 'Живильна маска та легкий масаж — приємне доповнення до манікюру чи педикюру.',
    duration: 30,
    price: 700,
  },
];

// ============================================================================
// Category Config
// ============================================================================

interface CategoryConfig {
  key: Service['category'];
  label: string;
  heading: string;
  icon: string;
  image: string;
  description: string;
}

const CATEGORIES: CategoryConfig[] = [
  {
    key: 'face',
    label: 'Обличчя',
    heading: 'Догляд за обличчям',
    icon: SERVICE_ICONS.face as string,
    image: '/images/services/face.webp',
    description: 'Очищення, зволоження та дбайливий догляд',
  },
  {
    key: 'body',
    label: 'Тіло',
    heading: 'Догляд за тілом',
    icon: SERVICE_ICONS.body as string,
    image: '/images/services/massage.webp',
    description: 'Ритуали догляду та апаратні процедури',
  },
  {
    key: 'massage',
    label: 'Масаж',
    heading: 'Масаж та відновлення',
    icon: SERVICE_ICONS.massage as string,
    image: '/images/services/body.webp',
    description: 'Розслаблювальні та відновлювальні техніки',
  },
  {
    key: 'nails',
    label: 'Нігті',
    heading: 'Манікюр і педикюр',
    icon: SERVICE_ICONS.nails as string,
    image: '/images/services/nails.webp',
    description: 'Манікюр, педикюр і догляд для рук',
  },
];

// ============================================================================
// Utility
// ============================================================================

function formatPrice(amount: number): string {
  return new Intl.NumberFormat('uk-UA', {
    style: 'currency',
    currency: 'UAH',
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes} хв`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return mins > 0 ? `${hours} год ${mins} хв` : `${hours} год`;
}

// ============================================================================
// Render Functions
// ============================================================================

function createCategoryTabs(activeKey: string): string {
  return `
    <div class="category-tabs" role="tablist" aria-label="Категорії послуг">
      ${CATEGORIES.map(
        (cat, i) => `
        <button
          role="tab"
          id="tab-${cat.key}"
          data-category="${cat.key}"
          class="category-tab ${cat.key === activeKey ? 'is-active' : ''}"
          aria-selected="${cat.key === activeKey}"
          aria-controls="panel-${cat.key}"
          style="
            animation-delay: ${i * 50}ms;
            background-image: url('${cat.image}');
          "
        >
          <span class="category-tab-icon" aria-hidden="true">${cat.icon}</span>
          <span class="category-tab-label">${cat.label}</span>
          <span class="category-tab-desc">${cat.description}</span>
        </button>
      `
      ).join('')}
    </div>
  `;
}

function createServiceCard(service: Service): string {
  const popularBadge = service.popular
    ? `<span class="service-popular-badge" aria-label="Популярний вибір">Популярний вибір</span>`
    : '';

  return `
    <article class="service-card scroll-reveal" data-service-id="${service.id}" data-category="${service.category}" style="animation-delay: 0ms;">
      ${popularBadge}
      <div class="service-icon" aria-hidden="true">${SERVICE_ICONS[service.category]}</div>
      <h3 class="service-title">${service.title}</h3>
      <p class="service-description">${service.description}</p>
      <div class="service-meta">
        <span class="service-duration">
          ${SERVICE_ICONS.clock} ${formatDuration(service.duration)}
        </span>
        <span class="service-price tabular-nums">${formatPrice(service.price)}</span>
      </div>
      <div class="service-action">
        <button
          type="button"
          class="btn btn-primary"
          style="background-color: var(--color-accent); border-color: var(--color-accent); color: var(--color-ink-900); font-weight: var(--weight-semibold); box-shadow: 0 2px 8px -2px rgb(13 12 12 / 0.15);"
          data-book-service="${service.id}"
          aria-label="Записатися на «${service.title}»"
        >
          Записатися
          <span class="btn-icon" aria-hidden="true">${SERVICE_ICONS.arrowRight}</span>
        </button>
      </div>
    </article>
  `;
}

function createEmptyState(categoryKey: Service['category']): string {
  const cat = CATEGORIES.find(c => c.key === categoryKey);
  const label = cat?.label || categoryKey;
  const icon = SERVICE_ICONS[categoryKey] || '';

  return `
    <div class="empty-state scroll-reveal" role="status" aria-live="polite">
      <div class="empty-state-icon" aria-hidden="true">${icon}</div>
      <h3 class="empty-state-title">У категорії «${label}» поки немає послуг</h3>
      <p class="empty-state-text">Ми готуємо нові ритуали. Поверніться пізніше або оберіть іншу категорію.</p>
      <button type="button" class="btn btn-secondary empty-state-reset" data-reset-filter>Показати всі</button>
    </div>
  `;
}

// ============================================================================
// Page Controller
// ============================================================================

let currentCategory: Service['category'] = 'face';
let servicesGrid: HTMLElement | null = null;
let tabsContainer: HTMLElement | null = null;

function filterServices(category: Service['category']): Service[] {
  return SERVICES.filter(s => s.category === category);
}

function renderServices(category: Service['category']): void {
  if (!servicesGrid) return;

  const heading = document.getElementById('services-list-heading');
  if (heading) {
    heading.textContent = CATEGORIES.find(cat => cat.key === category)?.heading ?? 'Послуги';
  }

  const filtered = filterServices(category);
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Clear with animation
  if (!prefersReducedMotion) {
    servicesGrid.style.opacity = '0';
    servicesGrid.style.transform = 'translateY(0.5rem)';
  }

  setTimeout(
    () => {
      if (filtered.length === 0) {
        servicesGrid!.innerHTML = createEmptyState(category);
      } else {
        servicesGrid!.innerHTML = filtered
          .map((s, i) =>
            createServiceCard(s).replace('animation-delay: 0ms;', `animation-delay: ${i * 60}ms;`)
          )
          .join('');
      }

      // Re-observe scroll reveal
      const scrollReveal = window.app?.scrollReveal;
      if (scrollReveal) {
        servicesGrid!.querySelectorAll('.scroll-reveal').forEach(el => {
          scrollReveal.observe(el as HTMLElement);
        });
      }

      // Animate in
      if (!prefersReducedMotion) {
        requestAnimationFrame(() => {
          servicesGrid!.style.opacity = '1';
          servicesGrid!.style.transform = 'translateY(0)';
        });
      }

      // Bind book buttons
      bindBookButtons();
    },
    prefersReducedMotion ? 0 : 150
  );
}

function updateActiveTab(category: Service['category']): void {
  if (!tabsContainer) return;

  tabsContainer.querySelectorAll('.category-tab').forEach(btn => {
    const isActive = btn.getAttribute('data-category') === category;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });
}

function bindTabClicks(): void {
  tabsContainer?.querySelectorAll('.category-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-category') as Service['category'];
      if (cat && cat !== currentCategory) {
        currentCategory = cat;
        updateActiveTab(cat);
        renderServices(cat);
      }
    });
  });
}

function bindBookButtons(): void {
  servicesGrid?.querySelectorAll('[data-book-service]').forEach(btn => {
    btn.addEventListener('click', () => {
      window.location.assign('/contact#booking');
    });
  });
}

// ============================================================================
// Main Render
// ============================================================================

export function renderServicesPage(): HTMLElement {
  const section = document.createElement('section');
  section.className = 'bg-primary services-page';

  section.innerHTML = `
    <!-- PAGE HEADER -->
    <header class="section section-sm bg-dark border-b border-dark services-hero">
      <div class="container">
        <div class="section-header section-header-dark" style="text-align: left; max-width: none; margin: 0;">
          <span class="section-badge">Каталог</span>
          <h1 class="section-title" style="font-size: var(--text-display-md);">
            Знайдіть свій<br><span class="display-italic">ритуал</span>
          </h1>
          <p class="section-description" style="max-width: 48rem;">
            Догляд за обличчям і тілом, масаж та манікюр — оберіть напрямок, щоб переглянути
            послуги, тривалість і орієнтовну вартість. Остаточну суму уточнимо перед записом.
          </p>
        </div>
      </div>
    </header>

    <!-- CATEGORY TABS -->
    <div class="section section-sm bg-primary services-categories">
      <div class="container">
        <div class="services-categories-header">
          <div>
            <span class="section-badge">Оберіть напрямок</span>
            <h2 class="services-categories-title">Догляд, який пасує вам</h2>
          </div>
          <p>Чотири способи приділити час собі — від щоденних ритуалів до повного перезавантаження.</p>
        </div>
        ${createCategoryTabs(currentCategory)}
      </div>
    </div>

    <!-- SERVICES GRID -->
    <section class="section section-lg bg-primary services-catalog" aria-labelledby="services-list-heading">
      <div class="container">
        <div class="services-catalog-header">
          <h2 id="services-list-heading">${CATEGORIES.find(cat => cat.key === currentCategory)?.heading}</h2>
          <p>Вартість орієнтовна — точну суму узгодимо перед записом.</p>
        </div>
        <div
          class="services-grid"
          id="services-grid"
          role="list"
          aria-label="Послуги категорії; вартість орієнтовна"
        >
          ${filterServices(currentCategory)
            .map((s, i) =>
              createServiceCard(s).replace('animation-delay: 0ms;', `animation-delay: ${i * 60}ms;`)
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section section-lg bg-elevated" aria-labelledby="cta-heading">
      <div class="container" style="text-align: center; max-width: 48rem;">
        <h2 id="cta-heading" class="section-title">Не знаєте,<br><span class="display-italic">з чого почати?</span></h2>
        <p class="section-description" style="margin-bottom: var(--space-10);">
          Розкажіть нам про свої побажання — допоможемо зорієнтуватися в послугах і вибрати
          зручний час для візиту.
        </p>
        <a href="/contact#booking" class="btn btn-primary btn-lg"
           style="background-color: var(--color-accent); border-color: var(--color-accent); color: var(--color-ink-900); font-weight: var(--weight-semibold); box-shadow: 0 4px 16px -4px rgb(201 168 108 / 0.3);">
          Обговорити свій візит
          <span class="btn-icon" aria-hidden="true">${SERVICE_ICONS.arrowRight}</span>
        </a>
      </div>
    </section>
  `;

  return section;
}

// ============================================================================
// Page Initialization
// ============================================================================

export function initServicesPage(): void {
  window.app?.setPageTitle('Послуги та ціни');
  window.app?.setHeaderDarkMode(false);

  const main = document.getElementById('main');
  if (!main) return;

  main.innerHTML = '';
  main.appendChild(renderServicesPage());

  // Cache DOM refs
  servicesGrid = document.getElementById('services-grid');
  tabsContainer = document.querySelector('.category-tabs');

  // Bind events
  bindTabClicks();
  bindBookButtons();

  // Re-observe scroll reveal
  const scrollReveal = window.app?.scrollReveal;
  if (scrollReveal && servicesGrid) {
    servicesGrid.querySelectorAll('.scroll-reveal').forEach(el => {
      scrollReveal.observe(el as HTMLElement);
    });
  }
  if (scrollReveal && tabsContainer) {
    tabsContainer.querySelectorAll('.scroll-reveal').forEach(el => {
      scrollReveal.observe(el as HTMLElement);
    });
  }
}

// Auto-init if this is the services page
if (window.location.pathname === '/services') {
  document.addEventListener('DOMContentLoaded', initServicesPage);
}
