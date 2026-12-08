// ============================================
// NEXORA - DOCUMENTS MODULE
// ============================================
import { Storage } from './storage.js';
import { CONFIG } from './config.js';
import { Utils } from './utils.js';

const KEY = CONFIG.STORAGE_KEYS.DOCUMENTS;

export const Documents = {
  getAll() { return Storage.get(KEY, []); },
  save(list) { Storage.set(KEY, list); },

  get(id) { return this.getAll().find(d => d.id === id); },

  create(data) {
    const list = this.getAll();
    const doc = {
      id: Utils.uid(),
      title: data.title,
      content: data.content || '',
      folder: data.folder || '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    list.push(doc);
    this.save(list);
    return doc;
  },

  update(id, patch) {
    const list = this.getAll();
    const idx = list.findIndex(d => d.id === id);
    if (idx < 0) return null;
    list[idx] = { ...list[idx], ...patch, updatedAt: new Date().toISOString() };
    this.save(list);
    return list[idx];
  },

  delete(id) {
    this.save(this.getAll().filter(d => d.id !== id));
  },

  search(term) {
    if (!term) return this.getAll();
    const t = term.toLowerCase();
    return this.getAll().filter(d =>
      d.title.toLowerCase().includes(t) ||
      (d.content || '').toLowerCase().includes(t)
    );
  },

  exportTxt(id) {
    const doc = this.get(id);
    if (!doc) return;
    const blob = new Blob([doc.content || ''], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${doc.title || 'document'}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  },

  print(id) {
    const doc = this.get(id);
    if (!doc) return;
    const w = window.open('', '_blank');
    w.document.write(`
      <!DOCTYPE html><html><head>
      <title>${Utils.escapeHtml(doc.title)}</title>
      <style>body{font-family:system-ui,sans-serif;max-width:800px;margin:40px auto;padding:20px;line-height:1.6;color:#111}
      h1{font-size:24px;margin-bottom:24px}pre{white-space:pre-wrap;font-family:inherit}</style>
      </head><body><h1>${Utils.escapeHtml(doc.title)}</h1><pre>${Utils.escapeHtml(doc.content || '')}</pre></body></html>
    `);
    w.document.close();
    setTimeout(() => w.print(), 300);
  }
};