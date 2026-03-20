const pageRegistry = {
  newtab: {
    title: 'Новая вкладка',
    kind: 'Start page',
    icon: '✦',
    accent: 'Fast and elegant',
    keywords: ['home', 'start', 'new tab', 'dashboard'],
  },
  workspace: {
    title: 'Workspace',
    kind: 'Productivity',
    icon: '▣',
    accent: 'Workspaces and side tools',
    keywords: ['workspace', 'board', 'projects'],
  },
  media: {
    title: 'Media Hub',
    kind: 'Entertainment',
    icon: '▶',
    accent: 'Video, audio, creators',
    keywords: ['media', 'video', 'music'],
  },
  history: {
    title: 'History',
    kind: 'Timeline',
    icon: '🕘',
    accent: 'Recent pages',
    keywords: ['history', 'recent'],
  },
  downloads: {
    title: 'Downloads',
    kind: 'Manager',
    icon: '⇩',
    accent: 'Files and progress',
    keywords: ['downloads', 'files'],
  },
  settings: {
    title: 'Settings',
    kind: 'System',
    icon: '⚙',
    accent: 'Customization and control',
    keywords: ['settings', 'preferences', 'theme'],
  },
  design: {
    title: 'Design System',
    kind: 'Visual',
    icon: '◈',
    accent: 'Browser brand language',
    keywords: ['design', 'brand', 'ui'],
  },
  docs: {
    title: 'Docs',
    kind: 'Reference',
    icon: '☰',
    accent: 'How ZBrowser works',
    keywords: ['docs', 'documentation', 'help'],
  },
};

const bookmarks = [
  { page: 'newtab', label: 'Домой' },
  { page: 'workspace', label: 'Workspace' },
  { page: 'media', label: 'Media' },
  { page: 'design', label: 'Design' },
  { page: 'docs', label: 'Docs' },
];

const quickActions = [
  {
    id: 'open-workspace',
    title: 'Открыть workspace',
    description: 'Рабочее пространство с карточками, метриками и быстрыми действиями.',
    icon: '▣',
    action: () => navigateTo('workspace'),
  },
  {
    id: 'open-media',
    title: 'Открыть media hub',
    description: 'Красивый раздел с развлекательным контентом и коллекциями.',
    icon: '▶',
    action: () => navigateTo('media'),
  },
  {
    id: 'open-downloads',
    title: 'Показать downloads',
    description: 'Менеджер загрузок с прогрессом, форматами и статусами.',
    icon: '⇩',
    action: () => navigateTo('downloads'),
  },
  {
    id: 'open-settings',
    title: 'Открыть settings',
    description: 'Темы, приватность, layout и пользовательские настройки.',
    icon: '⚙',
    action: () => navigateTo('settings'),
  },
  {
    id: 'toggle-focus',
    title: 'Переключить focus mode',
    description: 'Скрывает лишние панели и оставляет только контент.',
    icon: '◐',
    action: () => toggleFocusMode(),
  },
];

const downloadsData = [
  { title: 'ZBrowser_UI_Kit.fig', meta: '42 MB • synced just now', progress: 'Ready', icon: '◈' },
  { title: 'Community_Brand_Guide.pdf', meta: '8 MB • verified', progress: 'Downloaded', icon: '☰' },
  { title: 'Roadmap_Q2.csv', meta: '128 KB • background sync', progress: 'Syncing 82%', icon: '▣' },
];

const searchCollections = [
  {
    title: 'Community dashboard',
    description: 'Пульс проекта: релизы, обсуждения, roadmap и командные процессы.',
    tag: 'Workspace',
  },
  {
    title: 'Design vault',
    description: 'Компоненты, токены интерфейса, бренд-система и варианты темы.',
    tag: 'Design',
  },
  {
    title: 'Media collection',
    description: 'Галерея, подборки, creator-плейлисты и персонализированные ленты.',
    tag: 'Media',
  },
];

const state = {
  tabs: [
    { id: crypto.randomUUID(), page: 'newtab' },
    { id: crypto.randomUUID(), page: 'workspace' },
    { id: crypto.randomUUID(), page: 'media' },
  ],
  activeTabId: null,
  history: ['newtab'],
  forward: [],
  activity: ['Browser upgraded to realistic mode'],
  focusMode: false,
  rightPanelOpen: true,
};

state.activeTabId = state.tabs[0].id;

const elements = {
  appShell: document.querySelector('.app-shell'),
  tabStrip: document.getElementById('tabStrip'),
  bookmarksBar: document.getElementById('bookmarksBar'),
  pageTitle: document.getElementById('pageTitle'),
  pageBadges: document.getElementById('pageBadges'),
  contentPanel: document.getElementById('contentPanel'),
  sessionList: document.getElementById('sessionList'),
  activityList: document.getElementById('activityList'),
  statusText: document.getElementById('statusText'),
  addressForm: document.getElementById('addressForm'),
  addressInput: document.getElementById('addressInput'),
  backButton: document.getElementById('backButton'),
  forwardButton: document.getElementById('forwardButton'),
  refreshButton: document.getElementById('refreshButton'),
  homeButton: document.getElementById('homeButton'),
  addTabButton: document.getElementById('addTabButton'),
  openDownloadsButton: document.getElementById('openDownloadsButton'),
  openSettingsButton: document.getElementById('openSettingsButton'),
  toggleRightPanelButton: document.getElementById('toggleRightPanelButton'),
  toggleFocusButton: document.getElementById('toggleFocusButton'),
  togglePaletteButton: document.getElementById('togglePaletteButton'),
  rightPanel: document.getElementById('rightPanel'),
  paletteBackdrop: document.getElementById('paletteBackdrop'),
  commandPalette: document.getElementById('commandPalette'),
  paletteList: document.getElementById('paletteList'),
};

function getActiveTab() {
  return state.tabs.find((tab) => tab.id === state.activeTabId) ?? state.tabs[0];
}

function getPage(pageKey) {
  return pageRegistry[pageKey] ?? pageRegistry.newtab;
}

function setStatus(text) {
  elements.statusText.textContent = text;
}

function recordActivity(message) {
  state.activity.unshift(message);
  state.activity = state.activity.slice(0, 8);
  renderActivity();
}

function pushHistory(pageKey) {
  state.history.push(pageKey);
  state.forward = [];
}

function updateRailState(pageKey) {
  document.querySelectorAll('.rail-button').forEach((button) => {
    button.classList.toggle('active', button.dataset.page === pageKey);
  });
}

function renderTabs() {
  elements.tabStrip.innerHTML = '';

  state.tabs.forEach((tab) => {
    const page = getPage(tab.page);
    const button = document.createElement('button');
    button.className = `tab ${tab.id === state.activeTabId ? 'active' : ''}`;
    button.innerHTML = `
      <span class="tab-icon">${page.icon}</span>
      <span class="tab-title">${page.title}</span>
      <span class="tab-close" data-close-tab="${tab.id}">×</span>
    `;
    button.addEventListener('click', () => activateTab(tab.id));
    elements.tabStrip.appendChild(button);
  });

  elements.tabStrip.querySelectorAll('[data-close-tab]').forEach((closeControl) => {
    closeControl.addEventListener('click', (event) => {
      event.stopPropagation();
      closeTab(closeControl.dataset.closeTab);
    });
  });
}

function renderBookmarks() {
  elements.bookmarksBar.innerHTML = '';

  bookmarks.forEach((bookmark) => {
    const button = document.createElement('button');
    button.className = 'bookmark-chip';
    const page = getPage(bookmark.page);
    button.innerHTML = `<span class="bookmark-icon">${page.icon}</span><span>${bookmark.label}</span>`;
    button.addEventListener('click', () => navigateTo(bookmark.page));
    elements.bookmarksBar.appendChild(button);
  });
}

function renderSessionList() {
  elements.sessionList.innerHTML = '';

  state.tabs.forEach((tab) => {
    const page = getPage(tab.page);
    const item = document.createElement('div');
    item.className = 'mini-item';
    item.innerHTML = `
      <div class="mini-icon">${page.icon}</div>
      <div>
        <strong>${page.title}</strong>
        <div class="mini-text">${page.kind}</div>
      </div>
    `;
    item.addEventListener('click', () => activateTab(tab.id));
    elements.sessionList.appendChild(item);
  });
}

function renderActivity() {
  elements.activityList.innerHTML = '';

  state.activity.forEach((entry, index) => {
    const item = document.createElement('div');
    item.className = 'mini-item';
    item.innerHTML = `
      <div class="mini-icon">${index + 1}</div>
      <div>
        <strong>${entry}</strong>
        <div class="activity-meta">${index === 0 ? 'just now' : `${index + 1} actions ago`}</div>
      </div>
    `;
    elements.activityList.appendChild(item);
  });
}

function renderBadges(page) {
  elements.pageBadges.innerHTML = `
    <span class="tag">${page.kind}</span>
    <span class="inline-pill">${page.accent}</span>
  `;
}

function renderNewTab() {
  const tabCount = state.tabs.length;
  elements.contentPanel.innerHTML = `
    <section class="hero-grid">
      <article class="hero-card">
        <p class="eyebrow">Welcome back</p>
        <h2>Очень удобный и красивый браузер, как настоящий.</h2>
        <p class="hero-copy">
          ZBrowser теперь ощущается как полноценный продукт: реалистичная chrome-зона, bookmarks bar,
          управление вкладками, command palette, downloads, history и pages для разных сценариев.
        </p>
        <div class="hero-actions">
          <button class="primary-button" data-nav="workspace">Открыть workspace</button>
          <button class="secondary-button" data-nav="media">Открыть media hub</button>
          <button class="secondary-button" data-command="palette">Команды</button>
        </div>
      </article>

      <article class="section-card">
        <p class="eyebrow">Live session</p>
        <div class="metrics-grid">
          <div class="metric-card">
            <span>Вкладок</span>
            <strong class="metric-value">${tabCount}</strong>
          </div>
          <div class="metric-card">
            <span>Закладок</span>
            <strong class="metric-value">${bookmarks.length}</strong>
          </div>
          <div class="metric-card">
            <span>Actions</span>
            <strong class="metric-value">${state.activity.length}</strong>
          </div>
        </div>
      </article>
    </section>

    <section class="section-card">
      <div class="section-header">
        <div>
          <p class="eyebrow">Quick access</p>
          <h2>Что открыть дальше</h2>
        </div>
      </div>
      <div class="quick-grid">
        ${['workspace', 'media', 'design', 'docs']
          .map((key) => {
            const page = getPage(key);
            return `
              <article class="quick-card">
                <span class="tag">${page.kind}</span>
                <h3>${page.title}</h3>
                <p>${page.accent}</p>
                <div class="inline-actions">
                  <button class="primary-button" data-nav="${key}">Открыть</button>
                </div>
              </article>
            `;
          })
          .join('')}
      </div>
    </section>

    <section class="section-card">
      <div class="section-header">
        <div>
          <p class="eyebrow">Quick actions</p>
          <h2>Сценарии, как в реальном браузере</h2>
        </div>
      </div>
      <div class="actions-grid">
        <article class="action-card">
          <h3>Новая вкладка</h3>
          <p>Открывай новые страницы одним кликом и держи рабочую сессию под рукой.</p>
        </article>
        <article class="action-card">
          <h3>Bookmarks bar</h3>
          <p>Частые страницы доступны сразу под адресной строкой — как в настоящих браузерах.</p>
        </article>
        <article class="action-card">
          <h3>Command palette</h3>
          <p>Быстрые команды помогают переключаться по разделам почти без мыши.</p>
        </article>
      </div>
    </section>
  `;
}

function renderWorkspace() {
  elements.contentPanel.innerHTML = `
    <section class="section-card">
      <div class="section-header">
        <div>
          <p class="eyebrow">Workspace</p>
          <h2>Рабочее пространство браузера</h2>
        </div>
        <div class="inline-actions">
          <button class="primary-button" data-nav="docs">Открыть docs</button>
          <button class="secondary-button" data-nav="design">Открыть design</button>
        </div>
      </div>
      <p class="section-copy">
        Здесь собраны карточки, метрики и быстрые действия — так вкладка ощущается как стартовый рабочий хаб,
        а не просто пустая страница.
      </p>
      <div class="details-grid">
        <article class="detail-card">
          <h3>Projects</h3>
          <p>Design refresh, browser polish, community hub, theme customization.</p>
        </article>
        <article class="detail-card">
          <h3>Notifications</h3>
          <p>4 обновления интерфейса, 2 изменения в branding, 1 новый сценарий navigation.</p>
        </article>
        <article class="detail-card">
          <h3>Today focus</h3>
          <p>Сделать браузер удобным, быстрым и визуально зрелым — как настоящий desktop browser.</p>
        </article>
      </div>
    </section>
  `;
}

function renderMedia() {
  elements.contentPanel.innerHTML = `
    <section class="section-card">
      <div class="section-header">
        <div>
          <p class="eyebrow">Media Hub</p>
          <h2>Развлекательная вкладка с premium feel</h2>
        </div>
      </div>
      <div class="quick-grid">
        <article class="quick-card">
          <span class="tag">Curated</span>
          <h3>Creator playlists</h3>
          <p>Подборки контента, подбор музыки и новых релизов в одном месте.</p>
        </article>
        <article class="quick-card">
          <span class="tag">Live</span>
          <h3>Streams</h3>
          <p>Блок быстрых переходов к live-категориям, клипам и избранным каналам.</p>
        </article>
        <article class="quick-card">
          <span class="tag">Saved</span>
          <h3>Watch later</h3>
          <p>Личный список отложенного контента прямо внутри браузерного пространства.</p>
        </article>
      </div>
    </section>
  `;
}

function renderHistory() {
  const items = [...state.history].reverse();
  elements.contentPanel.innerHTML = `
    <section class="section-card">
      <div class="section-header">
        <div>
          <p class="eyebrow">History</p>
          <h2>Недавние переходы</h2>
        </div>
      </div>
      <div class="downloads-grid">
        ${items
          .map((key, index) => {
            const page = getPage(key);
            return `
              <article class="download-item">
                <h3>${index + 1}. ${page.title}</h3>
                <p>${page.kind} • ${page.accent}</p>
                <div class="inline-actions">
                  <button class="secondary-button" data-nav="${key}">Открыть снова</button>
                </div>
              </article>
            `;
          })
          .join('')}
      </div>
    </section>
  `;
}

function renderDownloads() {
  elements.contentPanel.innerHTML = `
    <section class="section-card">
      <div class="section-header">
        <div>
          <p class="eyebrow">Downloads</p>
          <h2>Менеджер загрузок</h2>
        </div>
      </div>
      <div class="downloads-grid">
        ${downloadsData
          .map(
            (item) => `
              <article class="download-item">
                <span class="tag">${item.progress}</span>
                <h3>${item.title}</h3>
                <p>${item.meta}</p>
                <div class="inline-actions">
                  <span class="inline-pill">${item.icon} Ready</span>
                </div>
              </article>
            `,
          )
          .join('')}
      </div>
    </section>
  `;
}

function renderSettings() {
  elements.contentPanel.innerHTML = `
    <section class="section-card">
      <div class="section-header">
        <div>
          <p class="eyebrow">Settings</p>
          <h2>Настройки браузера</h2>
        </div>
        <button class="secondary-button" data-command="focus">Toggle focus mode</button>
      </div>
      <div class="settings-grid">
        <article class="detail-card">
          <h3>Appearance</h3>
          <ul class="settings-list">
            <li>Glass chrome с мягкими скруглениями.</li>
            <li>Premium dark theme с акцентом blue → violet.</li>
            <li>Чёткая иерархия toolbar / bookmarks / content.</li>
          </ul>
        </article>
        <article class="detail-card">
          <h3>Navigation</h3>
          <ul class="settings-list">
            <li>Back / forward / refresh / home.</li>
            <li>Реалистичные tabs с кнопкой закрытия.</li>
            <li>Address bar с поиском и быстрыми командами.</li>
          </ul>
        </article>
        <article class="detail-card">
          <h3>Product feel</h3>
          <ul class="settings-list">
            <li>Command palette.</li>
            <li>Правая activity-панель.</li>
            <li>Downloads и history как отдельные страницы.</li>
          </ul>
        </article>
      </div>
    </section>
  `;
}

function renderDesign() {
  elements.contentPanel.innerHTML = `
    <section class="section-card">
      <div class="section-header">
        <div>
          <p class="eyebrow">Design System</p>
          <h2>Фирменная система ZBrowser</h2>
        </div>
      </div>
      <div class="details-grid">
        <article class="detail-card">
          <h3>Brand logo</h3>
          <p>Знак объединяет букву Z, форму браузерной вкладки и орбиту скорости.</p>
        </article>
        <article class="detail-card">
          <h3>Layout</h3>
          <p>Три слоя chrome: titlebar, toolbar, bookmarks bar — чтобы браузер ощущался настоящим.</p>
        </article>
        <article class="detail-card">
          <h3>Motion</h3>
          <p>Hover, active states и мягкие тени добавляют ощущение polished product UI.</p>
        </article>
      </div>
    </section>
  `;
}

function renderDocs() {
  elements.contentPanel.innerHTML = `
    <section class="section-card">
      <div class="section-header">
        <div>
          <p class="eyebrow">Docs</p>
          <h2>Как пользоваться ZBrowser</h2>
        </div>
      </div>
      <div class="results-grid">
        <article class="search-result">
          <h3>1. Tabs</h3>
          <p>Переключайся между вкладками сверху, закрывай ненужные и добавляй новые через ＋.</p>
        </article>
        <article class="search-result">
          <h3>2. Address bar</h3>
          <p>Введи <code>workspace</code>, <code>media</code>, <code>downloads</code>, <code>settings</code>, <code>docs</code>, <code>design</code> или любой поисковый запрос.</p>
        </article>
        <article class="search-result">
          <h3>3. Command palette</h3>
          <p>Открой через кнопку ⌘ или сочетание Ctrl/Cmd + K и запусти нужный сценарий.</p>
        </article>
      </div>
    </section>
  `;
}

function renderSearch(query) {
  const normalized = query.trim().toLowerCase();
  const matchingPages = Object.entries(pageRegistry).filter(([, page]) => {
    return page.title.toLowerCase().includes(normalized) || page.keywords.some((keyword) => keyword.includes(normalized));
  });

  const fallbackResults = searchCollections.filter((item) => {
    const haystack = `${item.title} ${item.description} ${item.tag}`.toLowerCase();
    return haystack.includes(normalized);
  });

  elements.contentPanel.innerHTML = `
    <section class="section-card">
      <div class="section-header">
        <div>
          <p class="eyebrow">Search</p>
          <h2>Результаты по запросу: “${query}”</h2>
        </div>
      </div>
      <div class="results-grid">
        ${matchingPages
          .map(([key, page]) => {
            return `
              <article class="search-result">
                <span class="tag">Internal page</span>
                <h3>${page.title}</h3>
                <p>${page.accent}</p>
                <div class="inline-actions">
                  <button class="primary-button" data-nav="${key}">Открыть страницу</button>
                </div>
              </article>
            `;
          })
          .join('')}
        ${fallbackResults
          .map(
            (item) => `
              <article class="search-result">
                <span class="tag">${item.tag}</span>
                <h3>${item.title}</h3>
                <p>${item.description}</p>
              </article>
            `,
          )
          .join('')}
        ${!matchingPages.length && !fallbackResults.length
          ? `
            <article class="search-result">
              <span class="tag">Suggestion</span>
              <h3>Ничего точного не найдено</h3>
              <p>Попробуй: workspace, media, downloads, settings, docs или design.</p>
            </article>
          `
          : ''}
      </div>
    </section>
  `;
}

function renderPage(pageKey) {
  const page = getPage(pageKey);
  elements.pageTitle.textContent = page.title;
  renderBadges(page);
  updateRailState(pageKey);
  elements.addressInput.value = pageKey;

  switch (pageKey) {
    case 'newtab':
      renderNewTab();
      break;
    case 'workspace':
      renderWorkspace();
      break;
    case 'media':
      renderMedia();
      break;
    case 'history':
      renderHistory();
      break;
    case 'downloads':
      renderDownloads();
      break;
    case 'settings':
      renderSettings();
      break;
    case 'design':
      renderDesign();
      break;
    case 'docs':
      renderDocs();
      break;
    default:
      renderSearch(pageKey);
      elements.pageTitle.textContent = `Search: ${pageKey}`;
      elements.pageBadges.innerHTML = `<span class="tag">Search</span><span class="inline-pill">Internal discovery</span>`;
  }

  wireContentInteractions();
  renderTabs();
  renderSessionList();
  renderNavigationButtons();
}

function activateTab(tabId, options = {}) {
  const tab = state.tabs.find((item) => item.id === tabId);
  if (!tab) return;

  state.activeTabId = tabId;
  if (!options.fromHistory) {
    pushHistory(tab.page);
  }

  renderPage(tab.page);
  setStatus(`Opened ${getPage(tab.page).title}`);
}

function navigateTo(pageKey, options = {}) {
  const activeTab = getActiveTab();
  activeTab.page = pageRegistry[pageKey] ? pageKey : pageKey.trim().toLowerCase();
  activateTab(activeTab.id, options);
  recordActivity(`Opened ${pageRegistry[pageKey]?.title ?? `search for ${pageKey}`}`);
}

function addTab(pageKey = 'newtab') {
  const tab = { id: crypto.randomUUID(), page: pageKey };
  state.tabs.push(tab);
  state.activeTabId = tab.id;
  pushHistory(pageKey);
  renderPage(pageKey);
  recordActivity(`Created new tab for ${getPage(pageKey).title}`);
}

function closeTab(tabId) {
  if (state.tabs.length === 1) {
    state.tabs[0].page = 'newtab';
    activateTab(state.tabs[0].id);
    recordActivity('Reset the last tab to New Tab');
    return;
  }

  const closingIndex = state.tabs.findIndex((tab) => tab.id === tabId);
  const [removed] = state.tabs.splice(closingIndex, 1);

  if (state.activeTabId === tabId) {
    const fallbackTab = state.tabs[Math.max(0, closingIndex - 1)] ?? state.tabs[0];
    state.activeTabId = fallbackTab.id;
    renderPage(fallbackTab.page);
  } else {
    renderTabs();
    renderSessionList();
  }

  recordActivity(`Closed tab ${getPage(removed.page).title}`);
  setStatus('Tab closed');
}

function renderNavigationButtons() {
  elements.backButton.disabled = state.history.length <= 1;
  elements.forwardButton.disabled = state.forward.length === 0;
}

function goBack() {
  if (state.history.length <= 1) return;
  const current = state.history.pop();
  state.forward.push(current);
  const previous = state.history[state.history.length - 1];
  const activeTab = getActiveTab();
  activeTab.page = previous;
  renderPage(previous);
  recordActivity(`Went back to ${getPage(previous).title}`);
}

function goForward() {
  if (!state.forward.length) return;
  const next = state.forward.pop();
  pushHistory(next);
  const activeTab = getActiveTab();
  activeTab.page = next;
  renderPage(next);
  recordActivity(`Went forward to ${getPage(next).title}`);
}

function toggleFocusMode() {
  state.focusMode = !state.focusMode;
  document.body.classList.toggle('focus-mode', state.focusMode);
  setStatus(state.focusMode ? 'Focus mode enabled' : 'Focus mode disabled');
  recordActivity(state.focusMode ? 'Enabled focus mode' : 'Disabled focus mode');
}

function toggleRightPanel(forceValue) {
  state.rightPanelOpen = typeof forceValue === 'boolean' ? forceValue : !state.rightPanelOpen;
  elements.rightPanel.classList.toggle('hidden', !state.rightPanelOpen);
  setStatus(state.rightPanelOpen ? 'Right panel visible' : 'Right panel hidden');
}

function openPalette() {
  elements.paletteBackdrop.classList.remove('hidden');
  elements.commandPalette.classList.remove('hidden');
  setStatus('Command palette opened');
}

function closePalette() {
  elements.paletteBackdrop.classList.add('hidden');
  elements.commandPalette.classList.add('hidden');
  setStatus('Ready');
}

function renderPalette() {
  elements.paletteList.innerHTML = '';
  quickActions.forEach((item) => {
    const button = document.createElement('button');
    button.className = 'palette-item';
    button.innerHTML = `
      <span class="result-icon">${item.icon}</span>
      <span>
        <strong>${item.title}</strong>
        <div class="activity-meta">${item.description}</div>
      </span>
      <span class="kbd">Enter</span>
    `;
    button.addEventListener('click', () => {
      item.action();
      closePalette();
    });
    elements.paletteList.appendChild(button);
  });
}

function resolveAddressInput(value) {
  const normalized = value.trim().toLowerCase();
  if (!normalized) {
    navigateTo('newtab');
    return;
  }

  const directPage = Object.keys(pageRegistry).find((key) => {
    const page = pageRegistry[key];
    return key === normalized || page.title.toLowerCase() === normalized || page.keywords.includes(normalized);
  });

  if (directPage) {
    navigateTo(directPage);
    return;
  }

  navigateTo(normalized);
}

function wireContentInteractions() {
  elements.contentPanel.querySelectorAll('[data-nav]').forEach((button) => {
    button.addEventListener('click', () => navigateTo(button.dataset.nav));
  });

  elements.contentPanel.querySelectorAll('[data-command]').forEach((button) => {
    button.addEventListener('click', () => {
      if (button.dataset.command === 'palette') openPalette();
      if (button.dataset.command === 'focus') toggleFocusMode();
    });
  });
}

function registerGlobalEvents() {
  elements.addressForm.addEventListener('submit', (event) => {
    event.preventDefault();
    resolveAddressInput(elements.addressInput.value);
  });

  elements.backButton.addEventListener('click', goBack);
  elements.forwardButton.addEventListener('click', goForward);
  elements.refreshButton.addEventListener('click', () => {
    renderPage(getActiveTab().page);
    setStatus('Page refreshed');
  });
  elements.homeButton.addEventListener('click', () => navigateTo('newtab'));
  elements.addTabButton.addEventListener('click', () => addTab('newtab'));
  elements.openDownloadsButton.addEventListener('click', () => navigateTo('downloads'));
  elements.openSettingsButton.addEventListener('click', () => navigateTo('settings'));
  elements.toggleRightPanelButton.addEventListener('click', () => toggleRightPanel());
  elements.toggleFocusButton.addEventListener('click', toggleFocusMode);
  elements.togglePaletteButton.addEventListener('click', openPalette);
  elements.paletteBackdrop.addEventListener('click', closePalette);

  document.querySelectorAll('.rail-button').forEach((button) => {
    button.addEventListener('click', () => navigateTo(button.dataset.page));
  });

  document.addEventListener('keydown', (event) => {
    const isMac = navigator.platform.toUpperCase().includes('MAC');
    const paletteShortcut = isMac ? event.metaKey && event.key.toLowerCase() === 'k' : event.ctrlKey && event.key.toLowerCase() === 'k';

    if (paletteShortcut) {
      event.preventDefault();
      openPalette();
    }

    if (event.key === 'Escape') {
      closePalette();
    }
  });
}

function init() {
  renderBookmarks();
  renderPalette();
  renderActivity();
  renderSessionList();
  registerGlobalEvents();
  renderPage(getActiveTab().page);
  setStatus('Browser ready');
}

init();
