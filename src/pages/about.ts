/* ==========================================================================
   ABOUT PAGE — BeautyStudio
   ========================================================================== */

import type { App } from '../main';

declare global {
  interface Window {
    app: App;
  }
}

export function renderAboutPage(): HTMLElement {
  const section = document.createElement('section');
  section.className = 'bg-primary about-page';
  section.innerHTML = `
    <section class="about-hero bg-dark" aria-labelledby="about-title">
      <div class="container about-hero-grid">
        <div class="about-hero-copy">
          <span class="section-badge">Про BeautyStudio</span>
          <h1 id="about-title" class="section-title">
            Місце, де можна<br>
            <span class="display-italic">видихнути</span>
          </h1>
          <p class="about-hero-description">
            Студія краси для тих, кому хочеться сповільнитися, подбати про себе
            й провести час у приємній атмосфері.
          </p>
          <a href="/services" class="btn btn-secondary btn-on-dark btn-lg">
            Познайомитися з послугами
            <span class="btn-icon" aria-hidden="true">→</span>
          </a>
        </div>
        <figure class="about-hero-image">
          <img
            src="/images/hero-beauty.webp"
            alt="Світлий кабінет BeautyStudio з кушеткою для догляду"
            width="1672"
            height="941"
          >
          <figcaption>BeautyStudio · простір турботи</figcaption>
        </figure>
      </div>
    </section>

    <section class="section section-lg bg-primary" aria-labelledby="about-story-title">
      <div class="container about-story-grid">
        <div class="about-story-copy">
          <span class="section-badge">Наша ідея</span>
          <h2 id="about-story-title" class="section-title">
            Турбота про себе —<br>
            <span class="display-italic">це теж важливо</span>
          </h2>
          <p>
            У щоденних справах легко відкласти себе на потім. Ми створили
            BeautyStudio, щоб у вас було місце для паузи — без поспіху,
            зайвих очікувань і нав’язаних рішень.
          </p>
          <p>
            Тут можна обрати догляд для обличчя чи тіла, масаж або манікюр,
            поставити запитання й разом із майстром знайти те, що підходить саме вам.
          </p>
        </div>
        <figure class="about-story-image">
          <img
            src="/images/services/body.webp"
            alt="Майстер проводить розслаблювальний масаж"
            loading="lazy"
            width="800"
            height="600"
          >
        </figure>
      </div>
    </section>

    <section class="section section-lg bg-dark" aria-labelledby="about-values-title">
      <div class="container">
        <header class="section-header section-header-dark about-values-header">
          <span class="section-badge">Наш підхід</span>
          <h2 id="about-values-title" class="section-title">
            У центрі всього —<br>
            <span class="display-italic">ваш комфорт</span>
          </h2>
          <p class="section-description">
            Кілька простих речей, які допомагають зробити кожен візит приємним.
          </p>
        </header>

        <div class="about-values-grid">
          <article class="about-value-card">
            <span class="about-value-number" aria-hidden="true">01</span>
            <h3>Уважно слухаємо</h3>
            <p>Спершу дізнаємося про ваші побажання, а тоді разом обираємо напрямок догляду.</p>
          </article>
          <article class="about-value-card">
            <span class="about-value-number" aria-hidden="true">02</span>
            <h3>Пояснюємо просто</h3>
            <p>Розкажемо, як проходить процедура, скільки вона триває та чого очікувати.</p>
          </article>
          <article class="about-value-card">
            <span class="about-value-number" aria-hidden="true">03</span>
            <h3>Поважаємо ваш темп</h3>
            <p>Створюємо спокійну атмосферу, де можна відпочити й зосередитися на собі.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section section-lg bg-elevated" aria-labelledby="about-visit-title">
      <div class="container">
        <header class="section-header about-visit-header">
          <span class="section-badge">Перший візит</span>
          <h2 id="about-visit-title" class="section-title">
            Усе починається<br>
            <span class="display-italic">з розмови</span>
          </h2>
        </header>
        <div class="about-visit-steps">
          <article>
            <span>Крок 1</span>
            <h3>Розкажіть, чого хочеться</h3>
            <p>Поділіться своїми побажаннями або запитайте про послуги, які вас зацікавили.</p>
          </article>
          <article>
            <span>Крок 2</span>
            <h3>Оберіть свій формат</h3>
            <p>Разом із майстром визначтеся з процедурою, тривалістю та зручним часом.</p>
          </article>
          <article>
            <span>Крок 3</span>
            <h3>Присвятіть час собі</h3>
            <p>Приходьте на свій ритуал і насолоджуйтеся спокійною атмосферою студії.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section section-lg bg-primary" aria-labelledby="about-team-title">
      <div class="container about-team-cta">
        <div>
          <span class="section-badge">Наша команда</span>
          <h2 id="about-team-title" class="section-title">
            Познайомтеся<br>
            <span class="display-italic">з майстрами</span>
          </h2>
          <p class="section-description">
            Кожен візит починається з уваги до вас. Знайдіть свого майстра та оберіть напрямок.
          </p>
        </div>
        <a href="/masters" class="btn btn-primary btn-lg">
          До команди
          <span class="btn-icon" aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  `;

  return section;
}

export function initAboutPage(): void {
  window.app?.setPageTitle('Про нас');
  window.app?.setHeaderDarkMode(false);

  const main = document.getElementById('main');
  if (!main) return;

  main.innerHTML = '';
  main.appendChild(renderAboutPage());

  const scrollReveal = window.app?.scrollReveal;
  if (scrollReveal) {
    main.querySelectorAll('.scroll-reveal, .scroll-reveal-slow').forEach(el => {
      scrollReveal.observe(el as HTMLElement);
    });
  }
}

if (window.location.pathname === '/about') {
  document.addEventListener('DOMContentLoaded', initAboutPage);
}
