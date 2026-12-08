// ============================================
// NEXORA - ADMIN MODULE
// Demo only. Frontend check is NOT secure authorization.
// ============================================
import { Auth } from './auth.js';
import { Storage } from './storage.js';
import { CONFIG } from './config.js';
import { Tasks } from './tasks.js';
import { Projects } from './projects.js';

export const Admin = {
  isAdmin() {
    // DEMO ONLY: frontend-only role check.
    // In production, enforce this server-side.
    const u = Auth.getCurrent();
    return !!u && (u.role === 'admin' || u.email === 'admin@nexora.uz');
  },

  stats() {
    const users = Auth.getUsers();
    const tasks = Tasks.stats();
    const projects = Projects.getAll();
    const acts = Storage.get(CONFIG.STORAGE_KEYS.ACTIVITY, []);
    return {
      users: users.length,
      projects: projects.length,
      tasks: tasks.total,
      activity: acts.length
    };
  },

  users() {
    return Auth.getUsers().map(u => ({
      id: u.id,
      name: u.fullName,
      email: u.email,
      role: u.role || 'user',
      createdAt: u.createdAt
    }));
  },

  logs(limit = 30) {
    const acts = Storage.get(CONFIG.STORAGE_KEYS.ACTIVITY, []);
    return acts.slice(0, limit);
  },

  announce(text) {
    const list = Storage.get(CONFIG.STORAGE_KEYS.NOTIFICATIONS, []);
    list.unshift({
      id: 'ann_' + Date.now(),
      type: 'system',
      title: 'Announcement',
      text,
      read: false,
      at: new Date().toISOString()
    });
    Storage.set(CONFIG.STORAGE_KEYS.NOTIFICATIONS, list);
  }
};