// ============================================
// NEXORA - CHAT MODULE (local demo)
// ============================================
import { Storage } from './storage.js';
import { CONFIG } from './config.js';
import { Utils } from './utils.js';

const KEY = CONFIG.STORAGE_KEYS.CHAT;

export const Chat = {
  getAll() { return Storage.get(KEY, []); },
  save(list) { Storage.set(KEY, list); },

  create(name = 'General') {
    const list = this.getAll();
    const c = {
      id: Utils.uid(),
      name,
      messages: [],
      createdAt: new Date().toISOString()
    };
    list.unshift(c);
    this.save(list);
    return c;
  },

  get(id) { return this.getAll().find(c => c.id === id); },

  addMessage(chatId, role, text) {
    const list = this.getAll();
    const c = list.find(x => x.id === chatId);
    if (!c) return;
    c.messages.push({ role, text, at: new Date().toISOString() });
    this.save(list);
  },

  remove(id) {
    this.save(this.getAll().filter(c => c.id !== id));
  },

  // Reserved for future real-time backend (WebSocket / Socket.io etc.)
  // This is a placeholder architecture for real multi-user chat.
  connectRealtime(_chatId) {
    console.warn('[NEXORA] Realtime chat requires a backend WebSocket server.');
    return null;
  }
};