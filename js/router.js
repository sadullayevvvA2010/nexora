// ============================================
// NEXORA - ROUTER HELPER
// Simple page navigation with auth guard.
// ============================================
import { Auth } from './auth.js';

export const Router = {
  go(page) {
    window.location.href = page;
  },

  current() {
    return location.pathname.split('/').pop() || 'index.html';
  },

  isAuthPage() {
    const cur = this.current();
    return cur === 'login.html' || cur === 'register.html' || cur === 'index.html';
  },

  guard() {
    if (!Auth.isLoggedIn() && !this.isAuthPage()) {
      this.go('login.html');
      return false;
    }
    return true;
  }
};