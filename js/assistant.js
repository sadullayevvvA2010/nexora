// ============================================
// NEXORA - AI ASSISTANT MODULE
// Secure integration layer. Never expose API keys in browser.
// ============================================
import { Storage } from './storage.js';
import { CONFIG } from './config.js';
import { Utils } from './utils.js';

const KEY = CONFIG.STORAGE_KEYS.CONVERSATIONS;

export const Assistant = {
  getAll() { return Storage.get(KEY, []); },
  save(list) { Storage.set(KEY, list); },

  create() {
    const list = this.getAll();
    const conv = {
      id: Utils.uid(),
      title: 'New chat',
      messages: [],
      createdAt: new Date().toISOString()
    };
    list.unshift(conv);
    this.save(list);
    return conv;
  },

  get(id) { return this.getAll().find(c => c.id === id); },

  rename(id, title) {
    const list = this.getAll();
    const c = list.find(x => x.id === id);
    if (c) { c.title = title; this.save(list); }
  },

  remove(id) {
    this.save(this.getAll().filter(c => c.id !== id));
  },

  addMessage(convId, role, text) {
    const list = this.getAll();
    const c = list.find(x => x.id === convId);
    if (!c) return;
    c.messages.push({ role, text, at: new Date().toISOString() });
    if (role === 'user' && c.messages.length === 1) {
      c.title = text.slice(0, 40) + (text.length > 40 ? '...' : '');
    }
    this.save(list);
  },

  // --- Secure AI call ---
  // IMPORTANT:
  //  - CONFIG.AI.ENDPOINT must point to YOUR OWN backend proxy.
  //  - Never put OpenAI/Anthropic keys directly in browser code.
  //  - If ENDPOINT is null → demo mode, clearly labeled.
  async send(messages) {
    if (!CONFIG.AI.ENDPOINT) {
      return {
        demo: true,
        text: this._demoReply(messages[messages.length - 1]?.text || '')
      };
    }

    try {
      const res = await fetch(CONFIG.AI.ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      return { demo: false, text: data.reply || data.message || '' };
    } catch (err) {
      return { demo: false, error: err.message, text: '' };
    }
  },

  _demoReply(input) {
    const m = input.toLowerCase();
    if (/(salom|hello|hi|привет)/.test(m)) {
      return `Salom! Men **NEXORA demo AI** yordamchisiman.\n\n⚠️ Bu haqiqiy AI emas — javoblar oldindan belgilangan. Haqiqiy AI uchun backend proxy sozlang.`;
    }
    if (/(kod|code|javascript)/.test(m)) {
      return `Misol:\n\n\`\`\`js\nfunction hello(name) {\n  return \`Salom, \${name}!\`;\n}\n\`\`\`\n\n*Demo javob.*`;
    }
    return `Siz yozdingiz: "${input}"\n\n⚠️ **DEMO REJIM** — bu haqiqiy AI javobi emas.`;
  }
};