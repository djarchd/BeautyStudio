/* ==========================================================================
   GIFT CARDS PAGE — BeautyStudio
   ========================================================================== */

import type { App } from '../main';

declare global {
  interface Window {
    app: App;
  }
}

interface GiftCardOption {
  amount: string;
  label: string;
  description: string;
  featured?: boolean;
}

const GIFT_CARD_OPTIONS: GiftCardOption[] = [
  {
    amount: '1 500 ₴',
    label: 'Знак уваги',
    description: 'Невеликий подарунок, щоб обрати приємний ритуал для себе.',
  },
  {
    amount: '3 000 ₴',
    label: 'Час на турботу',
    description: 'Більше простору для улюбленої процедури чи нового знайомства з доглядом.',
    featured: true,
  },
  {
    amount: 'На власний вибір',
    label: 'Особливий момент',
    description: 'Узгодьте суму з нами — підберемо сертифікат під ваш задум.',
  },
];

function createGiftCardOption(option: GiftCardOption): string {
  const amountKey = option.amount === 'На власний вибір' ? 'custom' : option.amount.replace(/\D/g, '');

  return `
    <article class="gift-option${option.featured ? ' gift-option-featured' : ''}">
      <span class="gift-option-label">${option.label}</span>
      <h3 class="gift-option-amount">${option.amount}</h3>
      <p>${option.description}</p>
      <a class="btn ${option.featured ? 'btn-primary' : 'btn-secondary'} gift-option-action"
         href="/contact?topic=gift-card&amount=${amountKey}#booking">
        Обговорити сертифікат
        <span class="btn-icon" aria-hidden="true">→</span>
      </a>
    </article>
  `;
}

export function renderGiftCardsPage(): HTMLElement {
  const section = document.createElement('section');
  section.className = 'gift-cards-page bg-primary';
  section.innerHTML = `
    <header class="gift-hero bg-dark" aria-labelledby="gift-title">
      <div class="container gift-hero-grid">
        <div class="gift-hero-copy">
          <span class="section-badge">Подарункові сертифікати</span>
          <h1 id="gift-title" class="section-title">
            Подаруйте<br><span class="display-italic">час для себе</span>
          </h1>
          <p>
            Трохи турботи, приємна пауза й можливість обрати свій ритуал —
            подарунок, у якому є місце для особистих бажань.
          </p>
          <div class="gift-hero-actions">
            <a href="#gift-options" class="btn btn-primary btn-lg">
              Обрати формат
              <span class="btn-icon" aria-hidden="true">↓</span>
            </a>
            <a href="/contact?topic=gift-card&amount=custom#booking" class="gift-hero-link">
              Запитати про сертифікат
              <span class="btn-icon" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <figure class="gift-hero-image">
          <img
            src="/images/rituals/silence.webp"
            alt="Затишний простір для відпочинку та догляду"
            fetchpriority="high"
          >
          <figcaption>Подарунок, що залишає час для себе</figcaption>
        </figure>
      </div>
    </header>

    <section id="gift-options" class="section section-lg bg-primary" aria-labelledby="gift-options-title">
      <div class="container">
        <header class="gift-section-header">
          <span class="section-badge">Оберіть формат</span>
          <h2 id="gift-options-title" class="section-title">
            Турбота, яку<br><span class="display-italic">приємно дарувати</span>
          </h2>
          <p>Номінали на сторінці — демонстраційні. Точну суму й послугу можна узгодити під час звернення.</p>
        </header>

        <div class="gift-options-grid">
          ${GIFT_CARD_OPTIONS.map(createGiftCardOption).join('')}
        </div>

        <p class="gift-demo-note">
          Онлайн-оплата та автоматичне оформлення сертифікатів наразі недоступні.
          Запит через форму не є покупкою або підтвердженням замовлення.
        </p>
      </div>
    </section>

    <section class="section section-lg bg-elevated" aria-labelledby="gift-steps-title">
      <div class="container">
        <header class="gift-section-header">
          <span class="section-badge">Без зайвого клопоту</span>
          <h2 id="gift-steps-title" class="section-title">
            Як це<br><span class="display-italic">працює</span>
          </h2>
        </header>
        <div class="gift-steps-grid">
          <article class="gift-step">
            <span class="gift-step-number">01</span>
            <h3>Оберіть ідею</h3>
            <p>Визначтеся з орієнтовним номіналом або залиште суму відкритою.</p>
          </article>
          <article class="gift-step">
            <span class="gift-step-number">02</span>
            <h3>Обговоріть деталі</h3>
            <p>Розкажіть нам про задум — допоможемо підібрати напрямок і формат.</p>
          </article>
          <article class="gift-step">
            <span class="gift-step-number">03</span>
            <h3>Подаруйте паузу</h3>
            <p>Умови, строк дії та спосіб отримання узгоджуються під час оформлення.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="section section-lg bg-primary" aria-labelledby="gift-cta-title">
      <div class="container gift-cta">
        <div>
          <span class="section-badge">Є запитання?</span>
          <h2 id="gift-cta-title" class="section-title">
            Допоможемо<br><span class="display-italic">обрати подарунок</span>
          </h2>
          <p>Залиште запит — підкажемо, який варіант пасуватиме саме вашій нагоді.</p>
        </div>
        <a href="/contact?topic=gift-card&amount=custom#booking" class="btn btn-primary btn-lg">
          Обговорити сертифікат
          <span class="btn-icon" aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  `;

  return section;
}

export function initGiftCardsPage(): void {
  window.app?.setPageTitle('Подарункові сертифікати');
  window.app?.setHeaderDarkMode(false);

  const main = document.getElementById('main');
  if (!main) return;

  main.innerHTML = '';
  main.appendChild(renderGiftCardsPage());
}
