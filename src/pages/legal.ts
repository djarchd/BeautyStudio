/* ==========================================================================
   LEGAL PAGES — BeautyStudio
   ========================================================================== */

import type { App } from '../main';

declare global {
  interface Window {
    app: App;
  }
}

interface LegalSection {
  heading: string;
  paragraphs: string[];
}

interface LegalDocument {
  path: string;
  title: string;
  lead: string;
  sections: LegalSection[];
}

const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    path: '/privacy',
    title: 'Політика конфіденційності',
    lead: 'Пояснюємо, які дані можуть оброблятися під час користування сайтом.',
    sections: [
      {
        heading: 'Статус цього документа',
        paragraphs: [
          'BeautyStudio зараз є демонстраційним вебсайтом. Цей текст описує його поточну роботу й слугує шаблоном, а не юридичною консультацією. Перед реальним запуском власник сайту має зазначити свої дані, контакти та правові підстави обробки інформації.',
        ],
      },
      {
        heading: 'Дані у формі запису',
        paragraphs: [
          'Форма на сторінці контактів є демонстраційною: введені ім’я, номер телефону, напрямок послуги та коментар не надсилаються на сервер і не зберігаються сайтом. Після натискання кнопки з’являється повідомлення, що запит не надіслано.',
          'Не вводьте у форму реальні персональні чи чутливі дані. Для дзвінків за номером телефону браузер або пристрій може використати відповідний застосунок.',
        ],
      },
      {
        heading: 'Технічні запити та сторонні сервіси',
        paragraphs: [
          'Для відображення сторінок браузер обмінюється технічними запитами з вебсервером. Сайт також підключає вебшрифти Google Fonts; під час такого запиту провайдер може отримати технічні дані відповідно до власних умов і політики конфіденційності.',
          'На сайті є посилання на сторонні платформи. Після переходу на них діють правила відповідних сервісів. У поточному коді не виявлено підключення рекламних пікселів чи систем вебаналітики.',
        ],
      },
      {
        heading: 'Зберігання та ваш вибір',
        paragraphs: [
          'Поточна версія сайту не записує введені у форму дані в локальне сховище браузера. Ви можете не заповнювати демонстраційну форму та керувати завантаженням сторонніх ресурсів у налаштуваннях браузера.',
        ],
      },
    ],
  },
  {
    path: '/terms',
    title: 'Умови використання',
    lead: 'Правила користування демонстраційним сайтом BeautyStudio.',
    sections: [
      {
        heading: 'Демонстраційний характер сайту',
        paragraphs: [
          'Сайт створений для демонстрації дизайну та структури сайту салону краси. Опис послуг, ціни, розклад, контакти й інші приклади можуть бути умовними та не підтверджують наявність реальних послуг або запису.',
          'Інформація на сторінках не є публічною офертою. Перед реальним візитом необхідно окремо підтвердити актуальні послуги, вартість, адресу та доступний час.',
        ],
      },
      {
        heading: 'Форма та запис',
        paragraphs: [
          'Форма запису наразі не передає дані та не створює бронювання. Натискання кнопки не підтверджує запис і не створює зобов’язань для користувача чи власника сайту.',
        ],
      },
      {
        heading: 'Користування матеріалами',
        paragraphs: [
          'Просимо користуватися сайтом законно та не намагатися порушити його роботу, обійти технічні обмеження або завантажити шкідливий код.',
          'Тексти, дизайн та матеріали сайту наведені для цього демо. Права на сторонні ресурси належать їхнім відповідним правовласникам.',
        ],
      },
      {
        heading: 'Сторонні ресурси та оновлення',
        paragraphs: [
          'Посилання на сторонні вебсайти ведуть за межі BeautyStudio; їхній вміст і правила контролюються відповідними власниками. Умови цього демонстраційного сайту можуть змінюватися разом із його функціональністю.',
          'Перед використанням цього тексту для реального бізнесу його потрібно адаптувати до фактичної діяльності та перевірити з юридичним фахівцем.',
        ],
      },
    ],
  },
  {
    path: '/cookies',
    title: 'Політика використання файлів cookie',
    lead: 'Що сайт зберігає у браузері та які зовнішні ресурси підключає.',
    sections: [
      {
        heading: 'Файли cookie та сховище браузера',
        paragraphs: [
          'У поточному коді BeautyStudio не встановлюються власні файли cookie та не використовуються localStorage чи sessionStorage для відстеження відвідувачів. Сайт також не містить підключеної системи аналітики або рекламних трекерів.',
        ],
      },
      {
        heading: 'Зовнішні шрифти',
        paragraphs: [
          'Сайт запитує шрифти у Google Fonts. Це може передавати технічні дані запиту сторонньому провайдеру; обробка таких даних регулюється його власною політикою. Якщо зовнішні шрифти заблоковані, сайт використовує доступні системні шрифти.',
        ],
      },
      {
        heading: 'Налаштування браузера',
        paragraphs: [
          'Ви можете керувати файлами cookie та блокуванням сторонніх ресурсів у налаштуваннях браузера. Блокування зовнішніх шрифтів не повинно перешкоджати основній роботі демонстраційних сторінок.',
        ],
      },
      {
        heading: 'Зміни політики',
        paragraphs: [
          'Якщо до сайту буде додано аналітику, інтеграції чи інші технології зберігання даних, цей документ потрібно оновити до їх використання. Для реального запуску перевірте вимоги законодавства та налаштуйте необхідні механізми згоди.',
        ],
      },
    ],
  },
];

const LEGAL_NAVIGATION = [
  { path: '/privacy', label: 'Конфіденційність' },
  { path: '/terms', label: 'Умови використання' },
  { path: '/cookies', label: 'Файли cookie' },
];

function renderLegalPage(legalDocument: LegalDocument): HTMLElement {
  const section = document.createElement('section');
  section.className = 'legal-page bg-primary';

  const navigation = LEGAL_NAVIGATION.map(
    item => `
      <a href="${item.path}"${item.path === legalDocument.path ? ' aria-current="page"' : ''}>
        ${item.label}
      </a>
    `
  ).join('');

  const sections = legalDocument.sections
    .map(
      (item, index) => `
        <section class="legal-section" aria-labelledby="legal-section-${index + 1}">
          <h2 id="legal-section-${index + 1}">${item.heading}</h2>
          ${item.paragraphs.map(paragraph => `<p>${paragraph}</p>`).join('')}
        </section>
      `
    )
    .join('');

  section.innerHTML = `
    <header class="section section-sm bg-dark legal-hero" aria-labelledby="legal-page-title">
      <div class="container">
        <span class="section-badge">Правова інформація</span>
        <h1 id="legal-page-title" class="section-title">${legalDocument.title}</h1>
        <p class="legal-hero-lead">${legalDocument.lead}</p>
        <p class="legal-updated"><time datetime="2026-12-01">Оновлено: 1 грудня 2026 року</time> · Демонстраційний шаблон</p>
      </div>
    </header>

    <div class="section section-lg bg-primary">
      <div class="container legal-content">
        <nav class="legal-navigation" aria-label="Правові документи">
          ${navigation}
        </nav>
        <article class="legal-document" aria-labelledby="legal-page-title">
          ${sections}
          <aside class="legal-demo-note">
            Цей текст підготовлено для демо-сайту. Перед використанням у реальному бізнесі
            перевірте його відповідність фактичним процесам і законодавству.
          </aside>
        </article>
      </div>
    </div>
  `;

  return section;
}

export function initLegalPage(): void {
  const page = LEGAL_DOCUMENTS.find(item => item.path === window.location.pathname);

  if (!page) {
    console.error(`No legal page content for path: ${window.location.pathname}`);
    return;
  }

  window.app?.setPageTitle(page.title);
  window.app?.setHeaderDarkMode(false);

  const main = document.getElementById('main');
  if (!main) return;

  main.innerHTML = '';
  main.appendChild(renderLegalPage(page));
}
