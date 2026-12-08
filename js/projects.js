// ============================================
// NEXORA - PROJECTS MODULE
// ============================================
import { Storage } from './storage.js';
import { CONFIG } from './config.js';
import { Utils } from './utils.js';

const KEY = CONFIG.STORAGE_KEYS.PROJECTS;

export const Projects = {
  getAll() { return Storage.get(KEY, []); },
  save(list) { Storage.set(KEY, list); },

  get(id) { return this.getAll().find(p => p.id === id); },

  create(data) {
    const list = this.getAll();
    const project = {
      id: Utils.uid(),
      title: data.title,
      description: data.description || '',
      category: data.category || '',
      priority: data.priority || 'medium',
      status: 'todo',
      progress: 0,
      deadline: data.deadline || '',
      createdAt: new Date().toISOString()
    };
    list.push(project);
    this.save(list);
    return project;
  },

  update(id, patch) {
    const list = this.getAll();
    const idx = list.findIndex(p => p.id === id);
    if (idx < 0) return null;
    list[idx] = { ...list[idx], ...patch };
    this.save(list);
    return list[idx];
  },

  delete(id) {
    const list = this.getAll();
    this.save(list.filter(p => p.id !== id));
  },

  archive(id) {
    return this.update(id, { status: 'archived' });
  },

  search(term, status = 'all') {
    let list = this.getAll();
    if (term) {
      const t = term.toLowerCase();
      list = list.filter(p =>
        p.title.toLowerCase().includes(t) ||
        (p.description || '').toLowerCase().includes(t)
      );
    }
    if (status !== 'all') list = list.filter(p => p.status === status);
    return list;
  },

  // progress is computed from linked tasks
  computeProgress(projectId) {
    const tasks = Storage.get(CONFIG.STORAGE_KEYS.TASKS, []);
    const linked = tasks.filter(t => t.projectId === projectId);
    if (linked.length === 0) return 0;
    const done = linked.filter(t => t.completed).length;
    return Math.round(done / linked.length * 100);
  },

  syncAllProgress() {
    const projects = this.getAll();
    projects.forEach(p => { p.progress = this.computeProgress(p.id); });
    this.save(projects);
  }
};