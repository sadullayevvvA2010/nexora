// ============================================
// NEXORA - NOTIFICATIONS MODULE
// ============================================
import { Storage } from './storage.js';
import { CONFIG } from './config.js';
import { Utils } from './utils.js';

const KEY = CONFIG.STORAGE_KEYS.NOTIFICATIONS;

export const Notifications = {
  getAll() { return Storage.get(KEY, []); },
  save(list) { Storage.set(KEY, list); },

  add({ type = 'system', title, text }) {
    const list = this.getAll();
    list.unshift({
      id: Utils.uid(),
      type, title, text,
      read: false,
      at: new Date().toISOString()
    });
    this.save(list.slice(0, 100));
  },

  markRead(id) {
    const list = this.getAll();
    const item = list.find(n => n.id === id);
    if (item) { item.read = true; this.save(list); }
  },

  markAllRead() {
    const list = this.getAll();
    list.forEach(n => n.read = true);
    this.save(list);
  },

  remove(id) {
    this.save(this.getAll().filter(n => n.id !== id));
  },

  unreadCount() {
    return this.getAll().filter(n => !n.read).length;
  }
};