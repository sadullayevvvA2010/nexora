// ============================================
// NEXORA - BOOTSTRAP
// Auto-init common features on every app page.
// ============================================
import { initApp, initPublic } from './app.js';
import { Keyboard } from './keyboard.js';
import { seedIfEmpty } from './seed.js';
import { Router } from './router.js';

export function bootstrapApp({ requireAuth = true } = {}) {
  if (requireAuth) {
    if (!initApp()) return false;
  } else {
    initPublic();
  }
  seedIfEmpty();
  Keyboard.init();
  return true;
}

export function bootstrapPublic() {
  initPublic();
  Keyboard.init();
}