// ============================================
// NEXORA - CALENDAR MODULE
// ============================================
import { Storage } from './storage.js';
import { CONFIG } from './config.js';
import { Utils } from './utils.js';

const KEY = CONFIG.STORAGE_KEYS.EVENTS;

export const Calendar = {
  getAll() { return Storage.get(KEY, []); },
  save(list) { Storage.set(KEY, list); },

  create(data) {
    const list = this.getAll();
    const ev = {
      id: Utils.uid(),
      title: data.title,
      date: data.date,
      time: data.time || '',
      remind: !!data.remind,
      createdAt: new Date().toISOString()
    };
    list.push(ev);
    this.save(list);
    return ev;
  },

  update(id, patch) {
    const list = this.getAll();
    const idx = list.findIndex(e => e.id === id);
    if (idx < 0) return null;
    list[idx] = { ...list[idx], ...patch };
    this.save(list);
    return list[idx];
  },

  delete(id) {
    const list = this.getAll();
    this.save(list.filter(e => e.id !== id));
  },

  byDate(dateStr) {
    return this.getAll().filter(e => e.date === dateStr);
  },

  byMonth(year, month) {
    const prefix = `${year}-${String(month + 1).padStart(2, '0')}`;
    return this.getAll().filter(e => e.date.startsWith(prefix));
  },

  // Task deadlines shown in calendar
  deadlinesFor(dateStr) {
    const tasks = Storage.get(CONFIG.STORAGE_KEYS.TASKS, []);
    return tasks.filter(t => t.deadline === dateStr);
  }
};