const pages = {
  home: {
    title: 'Главная',
    kind: 'start page',
    summary: 'Стартовая страница ZBrowser с быстрым доступом к разделам.',
  },
  discover: {
    title: 'Каталог сайтов',
    kind: 'hub',
    summary: 'Подборка страниц и направлений, которые можно открыть в концепте браузера.',
  },
  docs: {
    title: 'Документация',
    kind: 'docs',
    summary: 'Страница с возможностями, структурой и следующими шагами проекта.',
  },
  design: {
    title: 'Дизайн-система',
    kind: 'design',
    summary: 'Цвета, стеклянные панели, вкладки и поведение UI.',
  },
  history: {
    title: 'История',
    kind: 'log',
    summary: 'Список последних открытых страниц и действий пользователя.',
  },
  about: {
    title: 'О браузере',
    kind: 'product',
    summary: 'Ключевые особенности ZBrowser и идея фирменного логотипа.',
  },
};

const discoverItems = [
  {
    id: 'docs',
    label: 'Документация',
    description: 'Архитектура концепта, стек и идеи для дальнейшего развития.',
  },
  {
    id: 'design',
    label: 'Дизайн-система',
    description: 'Визуальные токены, стеклянные панели, логика вкладок и темизация.',
  },
  {
    id: 'about',
    label: 'О продукте',
    description: 'Манифест браузера, преимущества и позиционирование.',
  },
];

const quickLinks = ['discover', 'docs', 'design', 'about'];
const bookmarks = ['home', 'docs', 'design'];
const tabs = ['home', 'discover', 'about'];
let activePage = 'home';
let historyStack = ['home'];
let forwardStack = [];

const contentPanel = document.getElementById('contentPanel');
const tabsContainer = document.getElementById('tabs');
const bookmarkList = document.getElementById('bookmarkList');
const addressForm = document.getElementById('addressForm');
const addressInput = document.getElementById('addressInput');
const backButton = document.getElementById('backButton');
const forwardButton = document.getElementById('forwardButton');
const refreshButton = document.getElementById('refreshButton');

function renderTabs() {
  tabsContainer.innerHTML = '';

  tabs.forEach((tabId) => {
    const button = document.createElement('button');
    button.className = `tab ${tabId === activePage ? 'active' : ''}`;
    button.textContent = pages[tabId].title;
    button.addEventListener('click', () => openPage(tabId));
    tabsContainer.appendChild(button);
  });
}

function renderBookmarks() {
  bookmarkList.innerHTML = '';

  bookmarks.forEach((bookmarkId) => {
    const button = document.createElement('button');
    button.className = 'bookmark-link';
    button.textContent = pages[bookmarkId].title;
    button.addEventListener('click', () => openPage(bookmarkId));
    bookmarkList.appendChild(button);
  });
}

function renderHome() {
  const template = document.getElementById('homeTemplate');
  const fragment = template.content.cloneNode(true);
  const quickLinksContainer = fragment.getElementById('quickLinks');

  quickLinks.forEach((pageId) => {
    const card = document.createElement('article');
    card.className = 'page-card';
    card.innerHTML = `
      <span class="page-meta">${pages[pageId].kind}</span>
      <h3>${pages[pageId].title}</h3>
      <p>${pages[pageId].summary}</p>
      <button class="quick-link" data-page-id="${pageId}">Открыть</button>
    `;
    quickLinksContainer.appendChild(card);
  });

  contentPanel.innerHTML = '';
  contentPanel.appendChild(fragment);

  contentPanel.querySelectorAll('[data-open-page], [data-page-id]').forEach((button) => {
    button.addEventListener('click', () => openPage(button.dataset.openPage || button.dataset.pageId));
  });
}

function renderDiscover() {
  contentPanel.innerHTML = `
    <section class="content-page">
      <p class="eyebrow">Discover</p>
      <h2>Каталог внутренних страниц</h2>
      <p>Это концепт браузера, поэтому вместо небезопасного встраивания чужих сайтов мы показываем собственные демо-страницы с логикой вкладок и историей.</p>
      <div class="page-grid">
        ${discoverItems
          .map(
            (item) => `
          <article class="page-card">
            <span class="page-meta">${pages[item.id].kind}</span>
            <h3>${item.label}</h3>
            <p>${item.description}</p>
            <div class="inline-actions">
              <button class="inline-button" data-open-page="${item.id}">Открыть страницу</button>
            </div>
          </article>`,
          )
          .join('')}
      </div>
    </section>
  `;

  contentPanel.querySelectorAll('[data-open-page]').forEach((button) => {
    button.addEventListener('click', () => openPage(button.dataset.openPage));
  });
}

function renderDocs() {
  contentPanel.innerHTML = `
    <section class="content-page">
      <p class="eyebrow">Docs</p>
      <h2>Что уже есть в ZBrowser</h2>
      <ul class="feature-list">
        <li>Верхняя панель окна с фирменным брендингом.</li>
        <li>Вкладки и активное состояние текущей страницы.</li>
        <li>Адресная строка с переходами по ключевым словам.</li>
        <li>История навигации с кнопками назад и вперёд.</li>
        <li>Избранное в боковой панели.</li>
      </ul>
    </section>
  `;
}

function renderDesign() {
  contentPanel.innerHTML = `
    <section class="content-page">
      <p class="eyebrow">Design</p>
      <h2>Дизайн-система и логотип</h2>
      <p>Основа интерфейса — тёмная палитра, стеклянные панели, мягкие скругления и градиент из синего в фиолетовый.</p>
      <p>Логотип объединяет букву Z с орбитой браузерной вкладки: это создаёт ощущение движения, скорости и современной цифровой экосистемы.</p>
      <div class="page-card">
        <span class="page-meta">Brand</span>
        <h3>Логотип работает в двух ролях</h3>
        <p>Большая версия используется в шапке интерфейса, а компактная — как favicon браузерной вкладки.</p>
      </div>
    </section>
  `;
}

function renderAbout() {
  contentPanel.innerHTML = `
    <section class="content-page">
      <p class="eyebrow">About</p>
      <h2>Зачем нужен этот браузер</h2>
      <p>ZBrowser демонстрирует, как может выглядеть собственный браузерный интерфейс для сообщества: быстрый доступ к страницам, узнаваемый бренд и понятная визуальная структура.</p>
      <p>Этот MVP легко расширить до полноценного приложения на React/Vue/Electron, если понадобится реальный движок вкладок и загрузка внешних ресурсов.</p>
    </section>
  `;
}

function renderHistory() {
  const uniqueEntries = [...historyStack].reverse();

  contentPanel.innerHTML = `
    <section class="content-page">
      <p class="eyebrow">History</p>
      <h2>Последние переходы</h2>
      <div class="history-list">
        ${uniqueEntries
          .map(
            (pageId, index) => `
              <article class="history-item">
                <span class="page-meta">#${index + 1}</span>
                <h3>${pages[pageId].title}</h3>
                <p>${pages[pageId].summary}</p>
              </article>`,
          )
          .join('')}
      </div>
    </section>
  `;
}

function updateNavState() {
  document.querySelectorAll('.nav-link').forEach((button) => {
    button.classList.toggle('active', button.dataset.page === activePage);
  });

  addressInput.value = activePage;
  backButton.disabled = historyStack.length <= 1;
  forwardButton.disabled = forwardStack.length === 0;
}

function renderActivePage() {
  switch (activePage) {
    case 'home':
      renderHome();
      break;
    case 'discover':
      renderDiscover();
      break;
    case 'docs':
      renderDocs();
      break;
    case 'design':
      renderDesign();
      break;
    case 'history':
      renderHistory();
      break;
    case 'about':
      renderAbout();
      break;
    default:
      contentPanel.innerHTML = `
        <div class="empty-state">
          <div>
            <h2>Страница не найдена</h2>
            <p>Попробуйте команды: home, discover, docs, design, history, about.</p>
          </div>
        </div>
      `;
  }
}

function openPage(pageId, options = {}) {
  const normalized = String(pageId || '').trim().toLowerCase();
  const nextPage = pages[normalized] ? normalized : null;

  if (!nextPage) {
    activePage = normalized;
    renderTabs();
    renderActivePage();
    updateNavState();
    return;
  }

  activePage = nextPage;

  if (!tabs.includes(nextPage)) {
    tabs.push(nextPage);
  }

  if (!options.fromHistory) {
    historyStack.push(nextPage);
    forwardStack = [];
  }

  renderTabs();
  renderActivePage();
  updateNavState();
}

addressForm.addEventListener('submit', (event) => {
  event.preventDefault();
  openPage(addressInput.value);
});

backButton.addEventListener('click', () => {
  if (historyStack.length <= 1) return;
  const current = historyStack.pop();
  forwardStack.push(current);
  const previous = historyStack[historyStack.length - 1];
  openPage(previous, { fromHistory: true });
});

forwardButton.addEventListener('click', () => {
  if (!forwardStack.length) return;
  const next = forwardStack.pop();
  historyStack.push(next);
  openPage(next, { fromHistory: true });
});

refreshButton.addEventListener('click', () => {
  renderActivePage();
  updateNavState();
});

document.querySelectorAll('.nav-link').forEach((button) => {
  button.addEventListener('click', () => openPage(button.dataset.page));
});

renderBookmarks();
renderTabs();
renderActivePage();
updateNavState();
