// ============================================
// NEXORA - CORE APP (i18n, sidebar, common UI)
// ============================================

import { translations } from './translations.js';
import { Storage } from './storage.js';
import { CONFIG } from './config.js';
import { Theme } from './theme.js';
import { Auth } from './auth.js';
import { Icon, showToast } from './utils.js';
import { seedIfEmpty } from './seed.js';

const LANG_KEY = CONFIG.STORAGE_KEYS.LANGUAGE;
let currentLang = Storage.get(LANG_KEY, CONFIG.DEFAULT_LANGUAGE);

// --- i18n ---
export const I18n = {
  get lang() { return currentLang; },
  t(key) {
    const dict = translations[currentLang] || translations.en;
    return dict[key] || translations.en[key] || key;
  },
  setLang(lang) {
    if (!CONFIG.LANGUAGES.includes(lang)) return;
    currentLang = lang;
    Storage.set(LANG_KEY, lang);
    applyTranslations();
    document.documentElement.setAttribute('lang', lang);
    window.dispatchEvent(new CustomEvent('nexora:lang-changed', { detail: lang }));
  },
  languages: CONFIG.LANGUAGES
};

// Global for quick access
window.NexoraI18n = I18n;

export function t(key) { return I18n.t(key); }

// Apply translations to all [data-i18n] and [data-i18n-placeholder] elements
export function applyTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    el.textContent = t(key);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    el.title = t(el.dataset.i18nTitle);
  });
}

// --- Language switcher UI ---
function injectLanguageSwitcher() {
  document.querySelectorAll('[data-lang-switcher]').forEach(container => {
    container.innerHTML = `
      <div class="lang-switcher" style="display:flex;gap:4px;align-items:center">
        ${CONFIG.LANGUAGES.map(l => `
          <button class="btn btn-ghost btn-sm ${l === currentLang ? 'active' : ''}"
            data-lang="${l}"
            style="${l === currentLang ? 'background:rgba(124,92,255,0.15);color:var(--accent-primary)' : ''}">
            ${l.toUpperCase()}
          </button>`).join('')}
      </div>`;
    container.querySelectorAll('[data-lang]').forEach(btn => {
      btn.onclick = () => {
        I18n.setLang(btn.dataset.lang);
        injectLanguageSwitcher();
        renderUserMenu && renderUserMenu();
      };
    });
  });
}

// --- Sidebar for app pages ---
const SIDEBAR_ITEMS = [
  { section: 'menu_main' },
  { href: 'dashboard.html', icon: 'dashboard', key: 'nav_dashboard' },
  { href: 'assistant.html', icon: 'sparkles', key: 'nav_assistant' },
  { section: 'menu_workspace' },
  { href: 'projects.html', icon: 'folder', key: 'nav_projects' },
  { href: 'tasks.html', icon: 'check', key: 'nav_tasks' },
  { href: 'calendar.html', icon: 'calendar', key: 'nav_calendar' },
  { href: 'documents.html', icon: 'file', key: 'nav_documents' },
  { href: 'files.html', icon: 'upload', key: 'nav_files' },
  { href: 'analytics.html', icon: 'chart', key: 'nav_analytics' },
  { section: 'menu_manage' },
  { href: 'team.html', icon: 'users', key: 'nav_team' },
  { href: 'chat.html', icon: 'chat', key: 'nav_chat' },
  { href: 'notifications.html', icon: 'bell', key: 'nav_notifications' },
  { href: 'settings.html', icon: 'settings', key: 'nav_settings' },
  { href: 'pricing.html', icon: 'tag', key: 'nav_pricing' }
];

export function renderSidebar() {
  const sidebar = document.querySelector('.sidebar');
  if (!sidebar) return;
  const current = location.pathname.split('/').pop() || 'dashboard.html';
  const user = Auth.getCurrent();

  sidebar.innerHTML = `
    <div class="sidebar-header">
      <a href="dashboard.html" class="logo">
        <span class="logo-icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5">
            <path d="M4 20V4l16 16V4"/>
          </svg>
        </span>
        <span>${t('app_name')}</span>
      </a>
    </div>
    <nav class="sidebar-nav">
      ${SIDEBAR_ITEMS.map(item => {
        if (item.section) {
          return `<div class="sidebar-label">${t(item.section)}</div>`;
        }
        const active = current === item.href ? 'active' : '';
        return `<a href="${item.href}" class="sidebar-link ${active}">
          ${Icon[item.icon] || ''}
          <span>${t(item.key)}</span>
        </a>`;
      }).join('')}
      ${user && user.role === 'admin' ? `
        <div class="sidebar-label">Admin</div>
        <a href="admin.html" class="sidebar-link ${current === 'admin.html' ? 'active' : ''}">
          ${Icon.shield}<span>${t('nav_admin')}</span>
        </a>` : ''}
    </nav>
    <div class="sidebar-footer">
      <button class="sidebar-link" id="logoutBtn" style="width:100%">
        ${Icon.logOut}<span>${t('logout')}</span>
      </button>
    </div>`;

  const logoutBtn = sidebar.querySelector('#logoutBtn');
  if (logoutBtn) {
    logoutBtn.onclick = () => {
      Auth.logout();
      window.location.href = 'login.html';
    };
  }
}

// --- Topbar user menu ---
export function renderUserMenu() {
  const container = document.querySelector('.topbar-right');
  if (!container) return;
  const user = Auth.getCurrent();
  if (!user) return;
  const initials = (user.fullName || user.email || 'U')
    .split(' ').map(s => s[0]).slice(0, 2).join('').toUpperCase();

  container.innerHTML = `
    <div data-lang-switcher></div>
    <button class="btn btn-icon btn-ghost" id="themeToggle" title="Theme">${Icon.sun}</button>
    <div class="user-menu">
      <button class="user-menu-btn">
        <div class="avatar" style="background:${user.avatarColor || 'var(--accent-gradient)'}">${initials}</div>
        <div style="text-align:left;line-height:1.2">
          <div style="font-size:13px;font-weight:600">${user.fullName || 'User'}</div>
          <div style="font-size:11px;color:var(--text-tertiary)">${user.email}</div>
        </div>
      </button>
      <div class="user-dropdown">
        <a href="profile.html" class="dropdown-item">${Icon.user}<span>${t('nav_profile')}</span></a>
        <a href="settings.html" class="dropdown-item">${Icon.settings}<span>${t('nav_settings')}</span></a>
        <div class="dropdown-divider"></div>
        <button class="dropdown-item" id="dropdownLogout">${Icon.logOut}<span>${t('logout')}</span></button>
      </div>
    </div>`;

  injectLanguageSwitcher();

  // toggle dropdown
  const userMenuBtn = container.querySelector('.user-menu-btn');
  const dropdown = container.querySelector('.user-dropdown');
  userMenuBtn.onclick = (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('active');
  };
  document.addEventListener('click', () => dropdown.classList.remove('active'));

  // theme toggle
  container.querySelector('#themeToggle').onclick = () => {
    Theme.toggle();
    container.querySelector('#themeToggle').innerHTML =
      Theme.current === 'dark' ? Icon.sun : Icon.moon;
  };
  // init icon
  container.querySelector('#themeToggle').innerHTML =
    Theme.current === 'dark' ? Icon.sun : Icon.moon;

  // logout
  container.querySelector('#dropdownLogout').onclick = () => {
    Auth.logout();
    window.location.href = 'login.html';
  };
}

// --- Mobile sidebar toggle ---
function setupMobileSidebar() {
  const topbarLeft = document.querySelector('.topbar-left');
  if (topbarLeft) {
    const btn = document.createElement('button');
    btn.className = 'btn btn-icon btn-ghost mobile-toggle';
    btn.innerHTML = Icon.menu;
    btn.onclick = () => {
      document.querySelector('.sidebar')?.classList.toggle('mobile-open');
    };
    topbarLeft.insertBefore(btn, topbarLeft.firstChild);
  }
}

// --- Init app for authenticated pages ---
export function initApp() {
  Theme.init();
  document.documentElement.setAttribute('lang', currentLang);
  if (!Auth.requireAuth()) return false;

  seedIfEmpty();
  renderSidebar();
  renderUserMenu();
  setupMobileSidebar();
  applyTranslations();

  // language changed listener → re-render dynamic parts
  window.addEventListener('nexora:lang-changed', () => {
    renderSidebar();
    renderUserMenu();
    applyTranslations();
  });

  return true;
}

// --- Init for public pages (landing, login) ---
export function initPublic() {
  Theme.init();
  document.documentElement.setAttribute('lang', currentLang);
  applyTranslations();
  injectLanguageSwitcher();

  window.addEventListener('nexora:lang-changed', () => {
    applyTranslations();
    injectLanguageSwitcher();
  });
}

// Expose globally
window.Nexora = { I18n, t, initApp, initPublic, showToast };