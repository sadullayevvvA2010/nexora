// ============================================
// NEXORA - AUTH (frontend demo only)
// NOT production-secure. Data stored in localStorage.
// ============================================

import { Storage } from './storage.js';
import { CONFIG } from './config.js';
import { Utils, showToast } from './utils.js';

const USERS_KEY = CONFIG.STORAGE_KEYS.USERS;
const SESSION_KEY = CONFIG.STORAGE_KEYS.USER;

export const Auth = {
  getUsers() { return Storage.get(USERS_KEY, []); },
  saveUsers(users) { Storage.set(USERS_KEY, users); },

  getCurrent() { return Storage.get(SESSION_KEY, null); },
  isLoggedIn() { return !!this.getCurrent(); },

  register({ fullName, username, email, password }) {
    const users = this.getUsers();
    if (users.some(u => u.email === email)) {
      return { ok: false, error: 'email_exists' };
    }
    const user = {
      id: Utils.uid(),
      fullName,
      username,
      email,
      // NOTE: plain text password for demo only. Never do this in production.
      password,
      bio: '',
      avatarColor: '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0'),
      role: 'user',
      createdAt: new Date().toISOString()
    };
    users.push(user);
    this.saveUsers(users);
    this.setSession(user);
    return { ok: true, user };
  },

  login(email, password, remember = false) {
    const users = this.getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return { ok: false, error: 'invalid_credentials' };
    this.setSession(user, remember);
    return { ok: true, user };
  },

  setSession(user, remember = false) {
    const safe = { ...user };
    delete safe.password;
    Storage.set(SESSION_KEY, safe);
    if (remember) Storage.set('nexora_remember', true);
  },

  logout() {
    Storage.remove(SESSION_KEY);
  },

  requireAuth() {
    if (!this.isLoggedIn()) {
      window.location.href = 'login.html';
      return false;
    }
    return true;
  },

  updateProfile(patch) {
    const current = this.getCurrent();
    if (!current) return { ok: false };
    const updated = { ...current, ...patch };
    Storage.set(SESSION_KEY, updated);
    // update users list too
    const users = this.getUsers();
    const idx = users.findIndex(u => u.id === current.id);
    if (idx >= 0) {
      users[idx] = { ...users[idx], ...patch };
      this.saveUsers(users);
    }
    return { ok: true, user: updated };
  }
};