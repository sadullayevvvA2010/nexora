// ============================================
// NEXORA - ACTIVITY LOGGER
// Central logging helper used across modules.
// ============================================
import { Storage } from './storage.js';
import { CONFIG } from './config.js';
import { Utils } from './utils.js';

export const ActivityLog = {
  log(type, text) {
    const list = Storage.get(CONFIG.STORAGE_KEYS.ACTIVITY, []);
    list.unshift({
      id: Utils.uid(),
      type, text,
      at: new Date().toISOString()
    });
    Storage.set(CONFIG.STORAGE_KEYS.ACTIVITY, list.slice(0, 200));
  },

  all(limit = 100) {
    return Storage.get(CONFIG.STORAGE_KEYS.ACTIVITY, []).slice(0, limit);
  },

  clear() {
    Storage.set(CONFIG.STORAGE_KEYS.ACTIVITY, []);
  }
};