/* ==========================================================================
   CONTACT PAGE — BeautyStudio
   ========================================================================== */

import type { App } from '../main';

declare global {
  interface Window {
    app: App;
  }
}

const CONTACT_ICONS = {
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`,
  location: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>`,
  arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>`,
};

export function renderContactPage(): HTMLElement {
  const section = document.createElement('section');
  section.className = 'bg-primary contact-page';
  section.innerHTML = `
    <header class="contact-hero bg-dark" aria-labelledby="contact-title">
      <div class="container contact-hero-grid">
        <div class="contact-hero-copy">
          <span class="section-badge">Контакти</span>
          <h1 id="contact-title" class="section-title">
            Почнімо з<br><span class="display-italic">розмови</span>
          </h1>
          <p class="contact-hero-description">
            Допоможемо обрати процедуру, відповімо на запитання та підкажемо,
            як підготуватися до першого візиту.
          </p>
          <a href="#booking" class="btn btn-secondary btn-on-dark btn-lg">
            Обговорити свій візит
            <span class="btn-icon" aria-hidden="true">${CONTACT_ICONS.arrowRight}</span>
          </a>
        </div>
        <figure class="contact-hero-image">
          <img
            src="/images/hero-spa.webp"
            alt="Спокійний інтер’єр кімнати для спа-догляду"
            fetchpriority="high"
          >
          <figcaption>BeautyStudio · час для себе</figcaption>
        </figure>
      </div>
    </header>

    <section class="section section-lg bg-primary" aria-labelledby="contact-details-title">
      <div class="container contact-content-grid">
        <div class="contact-details">
          <span class="section-badge">Ми на зв’язку</span>
          <h2 id="contact-details-title" class="section-title">
            Зручний спосіб<br><span class="display-italic">почати</span>
          </h2>
          <p class="contact-details-intro">
            Зателефонуйте або залиште запит — зорієнтуємо в послугах і допоможемо
            знайти зручний час.
          </p>

          <div class="contact-details-list">
            <article class="contact-detail">
              <span class="contact-detail-icon" aria-hidden="true">${CONTACT_ICONS.phone}</span>
              <div>
                <h3>Телефон для запису</h3>
                <a href="tel:+380900000000">+38 (090) 000-00-00</a>
              </div>
            </article>
            <article class="contact-detail">
              <span class="contact-detail-icon" aria-hidden="true">${CONTACT_ICONS.clock}</span>
              <div>
                <h3>Графік роботи</h3>
                <p>Щодня · 10:00–20:00</p>
              </div>
            </article>
            <article class="contact-detail" id="location">
              <span class="contact-detail-icon" aria-hidden="true">${CONTACT_ICONS.location}</span>
              <div>
                <h3>Як нас знайти</h3>
                <p>Центральна частина міста</p>
                <span class="contact-detail-note">Точну адресу надішлемо під час підтвердження візиту.</span>
              </div>
            </article>
          </div>
        </div>

        <div class="contact-form-card" id="booking" tabindex="-1">
          <div class="contact-form-heading">
            <span class="section-badge">Перший крок</span>
            <h2>Залиште запит</h2>
            <p>Розкажіть, що вас цікавить — і ми підкажемо, з чого почати.</p>
          </div>
          <form class="contact-form" id="contact-form">
            <div class="contact-form-fields">
              <div class="form-field">
                <label class="form-label" for="contact-name">Ваше ім’я</label>
                <input class="form-input" id="contact-name" name="name" autocomplete="name" placeholder="Наприклад, Олена" required>
              </div>
              <div class="form-field">
                <label class="form-label" for="contact-phone">Номер телефону</label>
                <input class="form-input" id="contact-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" placeholder="+38 (___) ___-__-__" required>
              </div>
              <div class="form-field contact-form-topic">
                <label class="form-label" for="contact-topic">Що вас цікавить?</label>
                <select class="form-select" id="contact-topic" name="topic">
                  <option value="">Оберіть напрямок</option>
                  <option value="face">Догляд за обличчям</option>
                  <option value="body">Догляд за тілом</option>
                  <option value="massage">Масаж</option>
                  <option value="nails">Манікюр і педикюр</option>
                  <option value="gift-card">Подарунковий сертифікат</option>
                  <option value="unsure">Поки не визначився / не визначилася</option>
                </select>
              </div>
              <div class="form-field contact-form-message">
                <label class="form-label" for="contact-message">Коментар <span>(необов’язково)</span></label>
                <textarea class="form-textarea" id="contact-message" name="message" rows="3" placeholder="Напишіть, якщо маєте запитання"></textarea>
              </div>
            </div>
            <button class="btn btn-primary btn-lg contact-submit" type="submit">
              Попросити передзвонити
              <span class="btn-icon" aria-hidden="true">${CONTACT_ICONS.arrowRight}</span>
            </button>
            <p class="contact-form-note">Демонстраційна форма: дані не надсилаються.</p>
          </form>
        </div>
      </div>
    </section>

    <section class="section section-lg bg-elevated" aria-labelledby="contact-location-title">
      <div class="container">
        <div class="contact-location-panel">
          <div class="contact-location-icon" aria-hidden="true">${CONTACT_ICONS.location}</div>
          <div class="contact-location-copy">
            <span class="section-badge">Як доїхати</span>
            <h2 id="contact-location-title" class="section-title">
              У центрі міста,<br><span class="display-italic">подалі від поспіху</span>
            </h2>
            <p>
              Студія розташована в центральній частині міста. Адресу та зручний маршрут
              надішлемо разом із підтвердженням вашого візиту.
            </p>
          </div>
          <a href="#booking" class="btn btn-secondary btn-on-dark">
            Запитати адресу
            <span class="btn-icon" aria-hidden="true">${CONTACT_ICONS.arrowRight}</span>
          </a>
        </div>
      </div>
    </section>
  `;

  return section;
}

export function initContactPage(): void {
  window.app?.setPageTitle('Контакти');
  window.app?.setHeaderDarkMode(false);

  const main = document.getElementById('main');
  if (!main) return;

  main.innerHTML = '';
  main.appendChild(renderContactPage());

  const searchParams = new URLSearchParams(window.location.search);
  const topicField = main.querySelector<HTMLSelectElement>('#contact-topic');
  const requestedTopic = searchParams.get('topic');
  if (topicField && requestedTopic && [...topicField.options].some(option => option.value === requestedTopic)) {
    topicField.value = requestedTopic;
  }

  const giftCardRequests: Record<string, string> = {
    '1500': 'Хочу дізнатися про подарунковий сертифікат на 1 500 грн.',
    '3000': 'Хочу дізнатися про подарунковий сертифікат на 3 000 грн.',
    custom: 'Хочу обговорити суму та оформлення подарункового сертифіката.',
  };
  const giftCardMessage = searchParams.get('amount');
  const messageField = main.querySelector<HTMLTextAreaElement>('#contact-message');
  if (messageField && giftCardMessage && giftCardRequests[giftCardMessage]) {
    messageField.value = giftCardRequests[giftCardMessage];
  }

  if (window.location.hash === '#booking') {
    requestAnimationFrame(() => {
      main.querySelector<HTMLElement>('#booking')?.scrollIntoView({ block: 'start' });
    });
  }

  main.querySelector<HTMLFormElement>('#contact-form')?.addEventListener('submit', event => {
    event.preventDefault();
    window.app?.toast.info(
      'Це демонстраційна форма. Щоб записатися, зателефонуйте за номером +38 (090) 000-00-00.',
      'Запит не надіслано'
    );
  });
}
