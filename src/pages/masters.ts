// ============================================================================
// MASTERS PAGE — BeautyStudio
// Майстри салону: фільтри за спеціалізаціями, редакційні картки, запис
// ============================================================================

// ============================================================================
// Types & Data
// ============================================================================

type MasterCategory = 'face' | 'body' | 'massage' | 'nails' | 'all';

interface Master {
  id: string;
  name: string;
  specialization: string[];
  category: MasterCategory;
  description: string;
  experience: number;
  photo: string;
  popular: boolean;
  services: string[];
}

const MASTER_CATEGORIES: {
  key: MasterCategory;
  label: string;
  icon: string;
  description: string;
}[] = [
  {
    key: 'all',
    label: 'Усі майстри',
    icon: '★',
    description: 'Повний склад команди',
  },
  {
    key: 'face',
    label: 'Обличчя',
    icon: '✦',
    description: 'Догляд за обличчям і бровами',
  },
  {
    key: 'body',
    label: 'Тіло',
    icon: '⬢',
    description: 'Догляд за тілом',
  },
  {
    key: 'massage',
    label: 'Масаж',
    icon: '≈',
    description: 'Різні техніки масажу',
  },
  {
    key: 'nails',
    label: 'Нігті',
    icon: '✦',
    description: 'Манікюр і педикюр',
  },
];

const MASTERS: Master[] = [
  {
    id: 'm1',
    name: 'Олена Волкова',
    specialization: ['Догляд за обличчям', 'Макіяж', 'Брови'],
    category: 'face',
    description:
      'Допомагає вибудувати зрозумілий догляд за шкірою — від першого знайомства до щоденних звичок. Уважно вислухає ваші побажання та підкаже, з чого почати.',
    experience: 15,
    photo: '/images/masters/m1.webp',
    popular: true,
    services: ['s1', 's2', 's3', 's4'],
  },
  {
    id: 'm2',
    name: 'Анастасія Козлова',
    specialization: ['Апаратний масаж', 'Догляд за тілом', 'RF-процедури'],
    category: 'body',
    description:
      'Працює з доглядом за тілом і апаратними процедурами. Допоможе зорієнтуватися в можливостях та підібрати комфортний формат візиту.',
    experience: 9,
    photo: '/images/masters/m2.webp',
    popular: true,
    services: ['s5', 's6', 's7', 's8'],
  },
  {
    id: 'm3',
    name: 'Дмитро Соколов',
    specialization: ['Спортивний масаж', 'Лімфодренажний масаж', 'Міофасціальний масаж'],
    category: 'massage',
    description:
      'Поєднує класичні техніки масажу з м’якою роботою з напругою. Допоможе обрати ритм і зони уваги відповідно до ваших відчуттів.',
    experience: 12,
    photo: '/images/masters/m3.webp',
    popular: false,
    services: ['s9', 's10', 's11', 's12'],
  },
  {
    id: 'm4',
    name: 'Вікторія Морозова',
    specialization: ['Апаратний манікюр', 'Моделювання нігтів', 'Дизайн', 'SPA-догляд'],
    category: 'nails',
    description:
      'Створює охайний манікюр і допомагає визначитися з формою та відтінком. У роботі цінує акуратність і комфорт.',
    experience: 8,
    photo: '/images/masters/m4.webp',
    popular: true,
    services: ['s13', 's14', 's15', 's16'],
  },
  {
    id: 'm5',
    name: 'Ольга Петрова',
    specialization: ['Пілінг', 'Зволоження', 'Естетичний догляд'],
    category: 'face',
    description:
      'Працює з естетичними процедурами для обличчя та допомагає підібрати догляд відповідно до стану й потреб шкіри.',
    experience: 18,
    photo: '/images/masters/m5.webp',
    popular: true,
    services: ['s1', 's17', 's18', 's19'],
  },
  {
    id: 'm6',
    name: 'Сергій Іванов',
    specialization: ['Розслаблювальний масаж', 'Аромадогляд'],
    category: 'massage',
    description:
      'Проводить розслаблювальні масажі в уважному, спокійному ритмі. Допоможе зробити паузу, відпочити та побути наодинці зі своїми думками.',
    experience: 11,
    photo: '/images/masters/m6.webp',
    popular: false,
    services: ['s20', 's21', 's22'],
  },
  {
    id: 'm7',
    name: 'Марія Смирнова',
    specialization: ['Обгортання', 'Ритуали для тіла', 'Апаратний догляд'],
    category: 'body',
    description:
      'Любить ритуали догляду за тілом і допоможе обрати процедуру для приємного перезавантаження. Пояснює кожен етап і дбає про ваш комфорт.',
    experience: 7,
    photo: '/images/masters/m7.webp',
    popular: false,
    services: ['s5', 's23', 's24', 's25'],
  },
  {
    id: 'm8',
    name: 'Анна Козіна',
    specialization: ['Оформлення брів', 'Ламінування', 'Архітектура брів'],
    category: 'face',
    description:
      'Підбирає форму брів з урахуванням ваших рис і побажань. Пояснить варіанти оформлення, щоб результат виглядав природно саме для вас.',
    experience: 6,
    photo: '/images/masters/m8.webp',
    popular: true,
    services: ['s26', 's27', 's28'],
  },
];

// ============================================================================
// Icons
// ============================================================================

const MASTER_ICONS = {
  experience: '🕐',
  star: '★',
  book: '📅',
  arrowRight: '→',
  check: '✓',
  quote: '"',
} as const;

// ============================================================================
// Utility
// ============================================================================

function formatExperience(years: number): string {
  const lastDigit = years % 10;
  const lastTwoDigits = years % 100;
  let word = 'років';
  if (lastTwoDigits < 10 || lastTwoDigits > 20) {
    if (lastDigit === 1) word = 'рік';
    else if (lastDigit >= 2 && lastDigit <= 4) word = 'роки';
  }
  return years + ' ' + word;
}

function formatServiceCount(count: number): string {
  const lastDigit = count % 10;
  const lastTwoDigits = count % 100;
  const word =
    lastTwoDigits >= 11 && lastTwoDigits <= 14
      ? 'послуг'
      : lastDigit === 1
        ? 'послуга'
        : lastDigit >= 2 && lastDigit <= 4
          ? 'послуги'
          : 'послуг';
  return `${count} ${word}`;
}

// ============================================================================
// Render Functions
// ============================================================================

function createCategoryTabs(activeKey: MasterCategory): string {
  return `
    <div class="category-tabs category-tabs--masters" role="tablist" aria-label="Спеціалізації майстрів">
      ${MASTER_CATEGORIES.map(
        (cat, i) => `
        <button
          role="tab"
          id="master-tab-${cat.key}"
          data-category="${cat.key}"
          class="category-tab ${cat.key === activeKey ? 'is-active' : ''}"
          aria-selected="${cat.key === activeKey}"
          aria-controls="masters-grid"
          style="animation-delay: ${i * 50}ms;"
        >
          <span class="category-tab-icon" aria-hidden="true">${cat.icon}</span>
          <span class="category-tab-label">${cat.label}</span>
        </button>
      `
      ).join('')}
    </div>
  `;
}

function createMasterCard(master: Master, index: number): string {
  const popularBadge = master.popular
    ? '<span class="master-popular-badge" aria-label="Вибір клієнтів">Вибір клієнтів</span>'
    : '';

  const specTags = master.specialization
    .map(s => '<span class="master-spec-tag">' + s + '</span>')
    .join('');

  return `
    <article class="master-card scroll-reveal"
             data-master-id="${master.id}"
             data-category="${master.category}"
             style="animation-delay: ${index * 60}ms;">
      ${popularBadge}
      <div class="master-photo" aria-hidden="true">
        <img src="${master.photo}" alt="" loading="lazy" width="400" height="500">
        <div class="master-photo-overlay"></div>
      </div>
      <div class="master-content">
        <div class="master-header">
          <h3 class="master-name">${master.name}</h3>
          <div class="master-specialization">
            ${specTags}
          </div>
        </div>
        <p class="master-description">${master.description}</p>
        <div class="master-meta">
          <span class="master-experience" aria-label="Стаж роботи">
            <span class="master-meta-icon" aria-hidden="true">${MASTER_ICONS.experience}</span>
            <span class="master-meta-value">${formatExperience(master.experience)}</span>
          </span>
          <span class="master-services-count" aria-label="Кількість послуг у профілі">
            <span class="master-meta-icon" aria-hidden="true">${MASTER_ICONS.check}</span>
            <span class="master-meta-value">${formatServiceCount(master.services.length)}</span>
          </span>
        </div>
        <div class="master-action">
          <button
            type="button"
            class="btn btn-primary btn-fill"
            data-book-master="${master.id}"
            aria-label="Записатися: ${master.name}"
          >
            Записатися до майстра
            <span class="btn-icon" aria-hidden="true">${MASTER_ICONS.arrowRight}</span>
          </button>
          <button
            type="button"
            class="btn btn-ghost btn-sm master-services-link"
            data-master-services="${master.id}"
            aria-label="Послуги майстра: ${master.name}"
          >
            Послуги майстра
            <span class="btn-icon" aria-hidden="true">${MASTER_ICONS.arrowRight}</span>
          </button>
        </div>
      </div>
    </article>
  `;
}

function createEmptyState(categoryKey: MasterCategory): string {
  const cat = MASTER_CATEGORIES.find(c => c.key === categoryKey);
  const label = cat?.label || categoryKey;
  const icon = cat?.icon || '';

  return `
    <div class="empty-state scroll-reveal" role="status" aria-live="polite">
      <div class="empty-state-icon" aria-hidden="true">${icon}</div>
      <h3 class="empty-state-title">У спеціалізації «${label}» поки немає майстрів</h3>
      <p class="empty-state-text">Ми шукаємо найкращих фахівців. Поверніться пізніше або оберіть іншу категорію.</p>
      <button type="button" class="btn btn-secondary empty-state-reset" data-reset-filter>Показати всіх майстрів</button>
    </div>
  `;
}

// ============================================================================
// Main Page Render
// ============================================================================

export function renderMastersPage(): HTMLElement {
  const section = document.createElement('section');
  section.className = 'bg-primary';

  section.innerHTML = `
    <!-- PAGE HEADER -->
    <header class="section section-sm bg-dark border-b border-dark">
      <div class="container">
        <div class="section-header-masters section-header-dark">
          <span class="section-badge">Знайомство</span>
          <h1 class="section-title" style="font-size: var(--text-display-md);">
            Майстри<br><span class="display-italic">BeautyStudio</span>
          </h1>
          <p class="section-description" style="max-width: 48rem;">
            Наша команда працює з обличчям, тілом, масажем і нігтями. Оберіть напрямок, який вас цікавить, — і знайдіть майстра для свого наступного візиту.
          </p>
        </div>
      </div>
    </header>

    <!-- CATEGORY TABS -->
    <div class="section section-sm bg-primary" style="padding-top: var(--space-8);">
      <div class="container">
        <div id="master-tabs">
          ${createCategoryTabs(currentCategory)}
        </div>
      </div>
    </div>

    <!-- MASTERS GRID -->
    <section class="section section-lg bg-dark" aria-labelledby="masters-list-heading">
      <div class="container">
        <h2 id="masters-list-heading" class="sr-only">Список майстрів</h2>
        <div
          class="masters-grid"
          id="masters-grid"
          role="list"
          aria-label="Майстри категорії"
        >
          ${filterMasters(currentCategory)
            .map((m, i) =>
              createMasterCard(m, i).replace(
                'animation-delay: 0ms;',
                'animation-delay: ' + i * 60 + 'ms;'
              )
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section section-lg bg-elevated" aria-labelledby="cta-heading">
      <div class="container" style="text-align: center; max-width: 48rem;">
        <h2 id="cta-heading" class="section-title">Допомогти<br><span class="display-italic">з вибором?</span></h2>
        <p class="section-description" style="margin-bottom: var(--space-10);">
          Розкажіть, який догляд вам цікавий, — підкажемо, до кого звернутися та яку послугу переглянути.
        </p>
        <div class="flex flex-wrap justify-center gap-4">
          <button type="button" class="btn btn-primary btn-lg" data-open-booking
                  style="background-color: var(--color-accent); border-color: var(--color-accent); color: var(--color-ink-900); font-weight: var(--weight-semibold); box-shadow: 0 4px 16px -4px rgb(201 168 108 / 0.3);">
            Підібрати майстра
            <span class="btn-icon" aria-hidden="true">${MASTER_ICONS.arrowRight}</span>
          </button>
          <a href="/contact#booking" class="btn btn-secondary btn-lg">
            Запитати нас
            <span class="btn-icon" aria-hidden="true">📞</span>
          </a>
        </div>
      </div>
    </section>
  `;

  return section;
}

// ============================================================================
// Page Controller
// ============================================================================

let currentCategory: MasterCategory = 'all';
let mastersGrid: HTMLElement | null = null;
let tabsContainer: HTMLElement | null = null;

function filterMasters(category: MasterCategory): Master[] {
  if (category === 'all') return MASTERS;
  return MASTERS.filter(m => m.category === category);
}

function renderMasters(category: MasterCategory): void {
  if (!mastersGrid) return;

  const filtered = filterMasters(category);
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!prefersReducedMotion) {
    mastersGrid.style.opacity = '0';
    mastersGrid.style.transform = 'translateY(0.5rem)';
  }

  setTimeout(
    () => {
      if (filtered.length === 0) {
        mastersGrid!.innerHTML = createEmptyState(category);
      } else {
        mastersGrid!.innerHTML = filtered
          .map((m, i) =>
            createMasterCard(m, i).replace(
              'animation-delay: 0ms;',
              'animation-delay: ' + i * 60 + 'ms;'
            )
          )
          .join('');
      }

      const scrollReveal = window.app?.scrollReveal;
      if (scrollReveal) {
        // Observe each new scroll-reveal element
        mastersGrid!.querySelectorAll('.scroll-reveal, .scroll-reveal-slow').forEach(el => {
          scrollReveal.observe(el as HTMLElement);
        });
      }

      if (!prefersReducedMotion) {
        requestAnimationFrame(() => {
          if (mastersGrid) {
            mastersGrid.style.opacity = '1';
            mastersGrid.style.transform = 'translateY(0)';
          }
        });
      }

      bindCardActions();
    },
    prefersReducedMotion ? 0 : 150
  );
}

function updateActiveTab(category: MasterCategory): void {
  if (!tabsContainer) return;
  tabsContainer.querySelectorAll('.category-tab').forEach(btn => {
    const isActive = btn.getAttribute('data-category') === category;
    btn.classList.toggle('is-active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });
}

function bindTabEvents(): void {
  if (!tabsContainer) return;
  tabsContainer.querySelectorAll('.category-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      const category = btn.getAttribute('data-category') as MasterCategory;
      if (category && category !== currentCategory) {
        currentCategory = category;
        updateActiveTab(category);
        renderMasters(category);
      }
    });
  });
}

function bindCardActions(): void {
  if (!mastersGrid) return;

  mastersGrid.querySelectorAll('[data-book-master]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const masterId = (btn as HTMLElement).getAttribute('data-book-master');
      const master = MASTERS.find(m => m.id === masterId);
      if (master) {
        window.location.assign('/contact#booking');
      }
    });
  });

  mastersGrid.querySelectorAll('[data-master-services]').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const masterId = (btn as HTMLElement).getAttribute('data-master-services');
      const master = MASTERS.find(m => m.id === masterId);
      if (master && window.app?.toast) {
        window.app.toast.info(
          'Послуги ' + master.name + ': ' + master.services.length + ' позицій',
          'Послуги майстра'
        );
      }
    });
  });

  mastersGrid.querySelectorAll('.master-card').forEach(card => {
    card.addEventListener('click', e => {
      if ((e.target as HTMLElement).closest('button')) return;
      const masterId = card.getAttribute('data-master-id');
      const master = MASTERS.find(m => m.id === masterId);
      if (master && window.app?.toast) {
        window.app.toast.info(master.name + ' — ' + master.specialization[0]);
      }
    });
  });
}

function bindCTAButtons(): void {
  const openBookingBtn = document.querySelector('[data-open-booking]');
  if (openBookingBtn) {
    openBookingBtn.addEventListener('click', () => {
      window.location.assign('/contact#booking');
    });
  }
}

// ============================================================================
// Page Initialization
// ============================================================================

export function initMastersPage(): void {
  window.app?.setPageTitle('Майстри');
  window.app?.setHeaderDarkMode(false);

  const main = document.getElementById('main');
  if (!main) return;

  main.innerHTML = '';
  main.appendChild(renderMastersPage());

  // Cache DOM refs
  mastersGrid = document.getElementById('masters-grid');
  tabsContainer = document.querySelector('#master-tabs');

  if (!mastersGrid || !tabsContainer) {
    console.warn('Masters page containers not found');
    return;
  }

  // Bind events
  bindTabEvents();
  bindCardActions();
  bindCTAButtons();

  // Re-observe scroll reveal elements
  const scrollReveal = window.app?.scrollReveal;
  if (scrollReveal && mastersGrid) {
    mastersGrid.querySelectorAll('.scroll-reveal, .scroll-reveal-slow').forEach(el => {
      scrollReveal.observe(el as HTMLElement);
    });
  }
  if (scrollReveal && tabsContainer) {
    tabsContainer.querySelectorAll('.scroll-reveal, .scroll-reveal-slow').forEach(el => {
      scrollReveal.observe(el as HTMLElement);
    });
  }
}

// Auto-init if this is the masters page
if (window.location.pathname === '/masters') {
  document.addEventListener('DOMContentLoaded', initMastersPage);
}

export { MASTERS, MASTER_CATEGORIES };
export type { Master, MasterCategory };
