// ============================================
// NEXORA - FILES MODULE (IndexedDB backed)
// ============================================
import { Storage } from './storage.js';
import { Utils } from './utils.js';

export const Files = {
  async all() {
    return await Storage.getAllFiles();
  },

  async upload(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const rec = {
            id: Utils.uid(),
            name: file.name,
            type: file.type,
            size: file.size,
            folder: '',
            data: reader.result,
            uploadedAt: new Date().toISOString()
          };
          await Storage.saveFile(rec);
          resolve(rec);
        } catch (e) { reject(e); }
      };
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(file);
    });
  },

  async delete(id) {
    await Storage.deleteFile(id);
  },

  async search(term) {
    const list = await this.all();
    if (!term) return list;
    const t = term.toLowerCase();
    return list.filter(f => f.name.toLowerCase().includes(t));
  },

  async download(id) {
    const list = await this.all();
    const file = list.find(f => f.id === id);
    if (!file) return;
    const a = document.createElement('a');
    a.href = file.data;
    a.download = file.name;
    a.click();
  },

  async totalSize() {
    const list = await this.all();
    return list.reduce((s, f) => s + (f.size || 0), 0);
  }
};