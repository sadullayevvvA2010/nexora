// ============================================
// NEXORA - TEAM MODULE (local demo)
// ============================================
import { Storage } from './storage.js';
import { CONFIG } from './config.js';
import { Utils } from './utils.js';

const KEY = CONFIG.STORAGE_KEYS.TEAM;

export const Team = {
  getAll() { return Storage.get(KEY, []); },
  save(list) { Storage.set(KEY, list); },

  add({ name, email, role }) {
    const list = this.getAll();
    const member = {
      id: Utils.uid(),
      name, email, role,
      color: '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'),
      joinedAt: new Date().toISOString()
    };
    list.push(member);
    this.save(list);
    return member;
  },

  remove(id) {
    this.save(this.getAll().filter(m => m.id !== id));
  },

  update(id, patch) {
    const list = this.getAll();
    const idx = list.findIndex(m => m.id === id);
    if (idx < 0) return null;
    list[idx] = { ...list[idx], ...patch };
    this.save(list);
    return list[idx];
  }
};