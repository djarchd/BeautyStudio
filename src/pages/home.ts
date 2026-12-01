/* ==========================================================================
   HOME PAGE — BeautyStudio
   Демонстрація застосування дизайн-системи
   ========================================================================== */

import type { App } from '../main';

// App instance is available on window.app after bootstrap
declare global {
  interface Window {
    app: App;
  }
}

// ============================================================================
// Page Content
// ============================================================================

export function renderHomePage(): HTMLElement {
  const section = document.createElement('section');
  section.className = 'bg-primary';
  section.innerHTML = `
    <!-- HERO -->
    <section class="hero" aria-labelledby="hero-title">
      <div
        class="hero-media parallax-slow will-change-transform"
        role="img"
        aria-label="Затишний інтер'єр BeautyStudio для спокійного відпочинку"
      ></div>
      <div class="hero-text-backing" aria-hidden="true"></div>

      <div class="container hero-content">
        <span class="hero-badge">BeautyStudio · простір турботи</span>
        <h1 id="hero-title" class="hero-title">
          Простір,<br>
          <span class="display-italic">де час</span><br>
          сповільнюється
        </h1>
        <p class="hero-description">
          Догляд за обличчям і тілом, масаж та манікюр — у спокійному ритмі й
          з увагою до ваших побажань. Оберіть свій ритуал і залиште щоденну метушню за дверима.
        </p>
        <div class="hero-actions">
          <a href="/contact#booking" class="btn btn-primary btn-lg">
            Запланувати візит
            <span class="btn-icon" aria-hidden="true">${ICONS.arrowRight}</span>
          </a>
          <a href="/services" class="btn btn-secondary btn-lg">Послуги та ціни</a>
        </div>
      </div>
    </section>

    <!-- PHILOSOPHY -->
    <section class="section section-lg bg-primary" aria-labelledby="philosophy-title">
      <div class="container">
        <header class="section-header" style="max-width: 48rem; margin-inline: auto; text-align: center; margin-bottom: var(--space-16);">
          <span class="section-badge">Наш підхід</span>
          <h2 id="philosophy-title" class="section-title">
            Краса починається<br>
            <span class="display-italic">з турботи</span>
          </h2>
          <p class="section-description">
            Для нас хороший догляд — це коли вам комфортно на кожному етапі.
            Ми вислухаємо ваші побажання, допоможемо зорієнтуватися в процедурах
            і подбаємо про атмосферу, в якій легко видихнути.
          </p>
        </header>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-reveal" style="max-width: var(--container-max); margin-inline: auto;">
          <article class="card card-padded card-interactive scroll-reveal">
            <div class="service-icon" aria-hidden="true">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="M12 6v6l4 2"></path></svg>
            </div>
            <h3 class="service-title">Ваш темп — наш орієнтир</h3>
            <p class="service-description">Без зайвої метушні: пояснимо кожен етап і залишимо простір для спокійного відпочинку.</p>
          </article>

          <article class="card card-padded card-interactive scroll-reveal" style="animation-delay: 100ms;">
            <div class="service-icon" aria-hidden="true">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
            </div>
            <h3 class="service-title">Увага до деталей</h3>
            <p class="service-description">Підкажемо, які засоби використовуємо, та допоможемо обрати комфортний формат догляду.</p>
          </article>

          <article class="card card-padded card-interactive scroll-reveal" style="animation-delay: 200ms;">
            <div class="service-icon" aria-hidden="true">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
            </div>
            <h3 class="service-title">Турбота без шаблонів</h3>
            <p class="service-description">Уважно ставимося до ваших побажань і підбираємо послугу під ваш настрій та запит.</p>
          </article>
        </div>
      </div>
    </section>

    <!-- SIGNATURE RITUALS -->
    <section class="section section-lg bg-dark" aria-labelledby="rituals-title">
      <div class="container">
        <header class="section-header section-header-dark">
          <span class="section-badge">Ритуали BeautyStudio</span>
          <h2 id="rituals-title" class="section-title">Оберіть час<br><span class="display-italic">для себе</span></h2>
          <p class="section-description">Догляд за обличчям і тілом, масаж або повне перезавантаження — знайдіть свій спосіб сповільнитися.</p>
        </header>

        <!-- Simple responsive grid: 1 col mobile, 2 col tablet+, featured cards span full width -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6" style="max-width: var(--container-max); margin-inline: auto;">
          <article class="service-card card-interactive scroll-reveal-up service-card--featured service-card--has-image" style="background-image: linear-gradient(rgba(19, 18, 18, 0.5), rgba(19, 18, 18, 0.7)), url('/images/rituals/awakening.webp'); background-size: cover; background-position: center;">
            <div class="service-icon" aria-hidden="true">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="M2 12h20"></path><path d="M12 2v20"></path></svg>
            </div>
            <h3 class="service-title">«Пробудження» — догляд для обличчя</h3>
            <p class="service-description">Делікатне очищення, зволоження та масаж обличчя — щоб освіжити шкіру й подарувати собі паузу.</p>
            <div class="service-meta">
              <span class="service-duration">${ICONS.clock} 120 хв</span>
              <span class="service-price tabular-nums">від 3 900 ₴</span>
            </div>
          </article>

          <article class="service-card card-interactive scroll-reveal-up service-card--has-image" style="animation-delay: 100ms; background-image: linear-gradient(rgba(19, 18, 18, 0.5), rgba(19, 18, 18, 0.7)), url('/images/rituals/breathing.webp'); background-size: cover; background-position: center;">
            <div class="service-icon" aria-hidden="true">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
            </div>
            <h3 class="service-title">«Глибоке дихання»</h3>
            <p class="service-description">М'який масаж і обгортання з морськими водоростями для відчуття легкості та відпочинку.</p>
            <div class="service-meta">
              <span class="service-duration">${ICONS.clock} 150 хв</span>
              <span class="service-price tabular-nums">від 3 400 ₴</span>
            </div>
          </article>

          <article class="service-card card-interactive scroll-reveal-up service-card--has-image" style="animation-delay: 200ms; background-image: linear-gradient(rgba(19, 18, 18, 0.5), rgba(19, 18, 18, 0.7)), url('/images/rituals/glow.webp'); background-size: cover; background-position: center;">
            <div class="service-icon" aria-hidden="true">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
            </div>
            <h3 class="service-title">«Сяйво» — зволоження та комфорт</h3>
            <p class="service-description">Зволожувальний догляд із маскою та сироваткою, підібраними відповідно до потреб шкіри.</p>
            <div class="service-meta">
              <span class="service-duration">${ICONS.clock} 90 хв</span>
              <span class="service-price tabular-nums">від 4 800 ₴</span>
            </div>
          </article>

          <article class="service-card card-interactive scroll-reveal-up service-card--featured service-card--has-image" style="animation-delay: 300ms; background-image: linear-gradient(rgba(19, 18, 18, 0.5), rgba(19, 18, 18, 0.7)), url('/images/rituals/silence.webp'); background-size: cover; background-position: center;">
            <div class="service-icon" aria-hidden="true">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="M12 6v6l4 2"></path></svg>
            </div>
            <h3 class="service-title">«Тиша» — ритуал повного спокою</h3>
            <p class="service-description">Розслаблювальний масаж, теплі олії та спокійна музика — три години, присвячені тільки собі.</p>
            <div class="service-meta">
              <span class="service-duration">${ICONS.clock} 180 хв</span>
              <span class="service-price tabular-nums">від 10 000 ₴</span>
            </div>
          </article>
        </div>

        <div style="text-align: center; margin-top: var(--space-12);">
          <a href="/services" class="btn btn-secondary btn-on-dark btn-lg">Переглянути послуги</a>
        </div>
      </div>
    </section>

    <!-- MASTERS PREVIEW -->
    <section class="section section-lg bg-elevated" aria-labelledby="masters-title">
      <div class="container">
        <header class="section-header">
          <span class="section-badge">Наша команда</span>
          <h2 id="masters-title" class="section-title">Знайомтеся<br><span class="display-italic">з майстрами</span></h2>
          <p class="section-description">Люди, які люблять свою справу й допоможуть зробити ваш візит приємним від першої хвилини.</p>
        </header>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" style="max-width: var(--container-max); margin-inline: auto;">
          ${[
            {
              name: 'Олена Волкова',
              role: 'Догляд за обличчям',
              exp: '15 років досвіду',
              photo: '/images/masters/placeholder.webp',
            },
            {
              name: 'Анастасія Козлова',
              role: 'Догляд за тілом',
              exp: '9 років досвіду',
              photo: '/images/masters/placeholder.webp',
            },
            {
              name: 'Дмитро Соколов',
              role: 'Масаж',
              exp: '12 років досвіду',
              photo: '/images/masters/placeholder.webp',
            },
            {
              name: 'Анна Козіна',
              role: 'Брови та естетика',
              exp: '6 років досвіду',
              photo: '/images/masters/placeholder.webp',
            },
          ]
            .map(
              (master, i) => `
            <article class="card scroll-reveal hover-lift" style="animation-delay: ${i * 100}ms;">
              <div class="card-media">
                <img src="${master.photo}" alt="${master.name}" loading="lazy" width="600" height="750" style="width:100%;height:100%;object-fit:cover;">
              </div>
              <div class="card-padded">
                <h3 class="service-title">${master.name}</h3>
                <p class="service-description text-muted" style="font-size: var(--text-body-sm); margin-bottom: var(--space-3);">${master.role}</p>
                <div class="overline text-accent">${master.exp}</div>
              </div>
            </article>
          `
            )
            .join('')}
        </div>

        <div style="text-align: center; margin-top: var(--space-12);">
          <a href="/masters" class="btn btn-primary btn-lg">Познайомитися з командою</a>
        </div>
      </div>
    </section>

    <!-- TESTIMONIALS -->
    <section class="section section-lg bg-dark" aria-labelledby="reviews-title">
      <div class="container">
        <header class="section-header section-header-dark">
          <span class="section-badge">Враження гостей</span>
          <h2 id="reviews-title" class="section-title">Моменти,<br><span class="display-italic">які залишаються</span></h2>
        </header>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6" style="max-width: var(--container-max); margin-inline: auto;">
          ${[
            {
              text: 'Тут легко видихнути й нарешті побути наодинці з собою. Дуже уважний майстер і приємна атмосфера — саме те, чого мені бракувало.',
              author: 'Ірина',
              role: 'Гостя BeautyStudio',
              photo: '/images/testimonials/t1.webp',
            },
            {
              text: 'Обрала масаж і залишилася дуже задоволена. Спокійний простір, турботливе ставлення та відчуття, ніби цей час справді належить тільки мені.',
              author: 'Софія',
              role: 'Гостя BeautyStudio',
              photo: '/images/testimonials/t2.webp',
            },
            {
              text: 'Подарунковий сертифікат став чудовим приводом познайомитися зі студією. Тепер планую наступний візит — хочеться повторити це відчуття спокою.',
              author: 'Марія',
              role: 'Гостя BeautyStudio',
              photo: '/images/testimonials/t3.webp',
            },
          ]
            .map(
              (review, i) => `
            <article class="testimonial-card scroll-reveal" style="animation-delay: ${i * 100}ms;">
              <div class="testimonial-text">${ICONS.quote}</div>
              <p class="testimonial-text" style="font-family: var(--font-display); font-style: italic;">${review.text}</p>
              <div class="testimonial-author">
                <img src="${review.photo}" alt="" class="testimonial-avatar" loading="lazy" width="200" height="200">
                <div>
                  <div class="testimonial-name">${review.author}</div>
                  <div class="testimonial-role">${review.role}</div>
                </div>
              </div>
            </article>
          `
            )
            .join('')}
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section section-lg bg-primary" aria-labelledby="cta-title">
      <div class="container" style="text-align: center; max-width: 48rem;">
        <h2 id="cta-title" class="section-title">Почніть свій<br>        <span class="display-italic">час для себе</span></h2>
        <p class="section-description" style="margin-bottom: var(--space-10);">
          Розкажіть, чого вам хочеться, а ми допоможемо обрати послугу та зручний час.
          Жодних складних рішень — просто почніть із розмови.
        </p>
        <div class="flex flex-wrap justify-center gap-4">
          <a href="/contact#booking" class="btn btn-primary btn-lg">
            Обрати свій ритуал
            <span class="btn-icon" aria-hidden="true">${ICONS.arrowRight}</span>
          </a>
          <a href="tel:+380900000000" class="btn btn-secondary btn-lg">
            ${ICONS.phone} +38 (090) 000-00-00
          </a>
        </div>
      </div>
    </section>
  `;

  return section;
}

// ============================================================================
// ICONS (duplicate from main.ts for standalone usage)
// ============================================================================

const ICONS: Record<string, string> = {
  arrowRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>`,
  clock: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
  phone: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,
  quote: `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 2v9c0 3 2.5 4.5 5 4.5z"></path><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 2v9c0 3 2.5 4.5 5 4.5z"></path></svg>`,
};

// ============================================================================
// Page Initialization
// ============================================================================

export function initHomePage(): void {
  window.app?.setPageTitle('Простір турботи про себе');
  window.app?.setHeaderDarkMode(false); // Header stays light on all pages

  const main = document.getElementById('main');
  if (main) {
    main.innerHTML = '';
    main.appendChild(renderHomePage());

    // Re-observe scroll reveal elements (all variants)
    const scrollReveal = window.app?.scrollReveal;
    if (scrollReveal) {
      main
        .querySelectorAll(
          '.scroll-reveal, .scroll-reveal-slow, .scroll-reveal-left, .scroll-reveal-right, .scroll-reveal-up'
        )
        .forEach(el => {
          scrollReveal.observe(el as HTMLElement);
        });
    }
  }
}

// Auto-init if this is the home page
if (window.location.pathname === '/' || window.location.pathname === '/index.html') {
  document.addEventListener('DOMContentLoaded', initHomePage);
}
