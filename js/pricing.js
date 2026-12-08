// ============================================
// NEXORA - PRICING / SUBSCRIPTION MODULE
// ============================================
import { Storage } from './storage.js';
import { CONFIG } from './config.js';

const KEY = CONFIG.STORAGE_KEYS.SUBSCRIPTION;

export const Pricing = {
  get() {
    return Storage.get(KEY, { plan: 'free', since: null });
  },

  setPlan(plan) {
    Storage.set(KEY, { plan, since: new Date().toISOString() });
    return this.get();
  },

  isPremium() {
    return this.get().plan === 'premium';
  },

  limits() {
    return this.isPremium() ? CONFIG.PLANS.premium : CONFIG.PLANS.free;
  },

  canCreateProject(currentCount) {
    return currentCount < this.limits().projects;
  }
};