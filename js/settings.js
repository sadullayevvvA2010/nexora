// ============================================
// NEXORA - SETTINGS MODULE
// ============================================
import { Storage } from './storage.js';
import { Theme } from './theme.js';
import { I18n } from './app.js';

const PREFS_KEY = 'nexora_prefs';

export const Settings = {
  getPrefs() { return Storage.get(PREFS_KEY, {}); },

  setPref(key, value) {
    const prefs = this.getPrefs();
    prefs[key] = value;
    Storage.set(PREFS_KEY, prefs);
  },

  getPref(key, fallback = null) {
    return this.getPrefs()[key] ?? fallback;
  },

  setTheme(mode) { Theme.set(mode); },
  setLanguage(lang) { I18n.setLang(lang); },

  exportData() {
    return Storage.exportAll();
  },

  importData(data) {
    Storage.importAll(data);
  },

  clearAll() {
    Storage.clearAll();
  }
};