// ============================================
// NEXORA - THEME SYSTEM
// ============================================

import { Storage } from './storage.js';
import { CONFIG } from './config.js';

const KEY = CONFIG.STORAGE_KEYS.THEME;

export const Theme = {
  current: 'dark',

  init() {
    let saved = Storage.get(KEY, CONFIG.DEFAULT_THEME);
    if (saved === 'system') {
      saved = this.systemPref();
    }
    this.apply(saved);
    // listen system changes if in system mode
    const stored = Storage.get(KEY, CONFIG.DEFAULT_THEME);
    if (stored === 'system' && window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        this.apply(e.matches ? 'dark' : 'light');
      });
    }
  },

  systemPref() {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches) {
      return 'light';
    }
    return 'dark';
  },

  apply(theme) {
    this.current = theme;
    document.documentElement.setAttribute('data-theme', theme);
  },

  set(theme) {
    Storage.set(KEY, theme);
    if (theme === 'system') {
      this.apply(this.systemPref());
    } else {
      this.apply(theme);
    }
    window.dispatchEvent(new CustomEvent('nexora:theme-changed', { detail: theme }));
  },

  toggle() {
    this.set(this.current === 'dark' ? 'light' : 'dark');
  }
};