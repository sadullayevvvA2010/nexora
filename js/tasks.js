// ============================================
// NEXORA - TASKS MODULE
// ============================================
import { Storage } from './storage.js';
import { CONFIG } from './config.js';
import { Utils } from './utils.js';
import { Projects } from './projects.js';

const KEY = CONFIG.STORAGE_KEYS.TASKS;

export const Tasks = {
  getAll() { return Storage.get(KEY, []); },
  save(list) { Storage.set(KEY, list); },

  create(data) {
    const list = this.getAll();
    const task = {
      id: Utils.uid(),
      title: data.title,
      projectId: data.projectId || '',
      priority: data.priority || 'medium',
      status: data.status || 'todo',
      deadline: data.deadline || '',
      completed: data.status === 'done',
      completedAt: data.status === 'done' ? new Date().toISOString() : null,
      createdAt: new Date().toISOString()
    };
    list.push(task);
    this.save(list);
    Projects.syncAllProgress();
    return task;
  },

  update(id, patch) {
    const list = this.getAll();
    const idx = list.findIndex(t => t.id === id);
    if (idx < 0) return null;
    const wasCompleted = list[idx].completed;
    const nowCompleted = patch.status === 'done' || patch.completed;
    list[idx] = {
      ...list[idx], ...patch,
      completed: !!nowCompleted,
      completedAt: nowCompleted
        ? (wasCompleted ? list[idx].completedAt : new Date().toISOString())
        : null
    };
    this.save(list);
    Projects.syncAllProgress();
    return list[idx];
  },

  delete(id) {
    const list = this.getAll();
    this.save(list.filter(t => t.id !== id));
    Projects.syncAllProgress();
  },

  toggle(id) {
    const task = this.getAll().find(t => t.id === id);
    if (!task) return null;
    return this.update(id, {
      completed: !task.completed,
      status: task.completed ? 'todo' : 'done'
    });
  },

  filter({ term = '', status = 'all', projectId = '', priority = '' } = {}) {
    let list = this.getAll();
    if (term) {
      const t = term.toLowerCase();
      list = list.filter(x => x.title.toLowerCase().includes(t));
    }
    if (status !== 'all') list = list.filter(x => x.status === status);
    if (projectId) list = list.filter(x => x.projectId === projectId);
    if (priority) list = list.filter(x => x.priority === priority);
    return list;
  },

  stats() {
    const all = this.getAll();
    return {
      total: all.length,
      active: all.filter(t => !t.completed).length,
      done: all.filter(t => t.completed).length,
      overdue: all.filter(t => !t.completed && t.deadline && new Date(t.deadline) < new Date()).length
    };
  },

  byProject(projectId) {
    return this.getAll().filter(t => t.projectId === projectId);
  },

  // For analytics: completed count per day for the last N days
  completionHistory(days = 7) {
    const all = this.getAll();
    const counts = Array(days).fill(0);
    all.forEach(t => {
      if (!t.completedAt) return;
      const diff = Math.floor((Date.now() - new Date(t.completedAt).getTime()) / 864e5);
      if (diff >= 0 && diff < days) counts[days - 1 - diff]++;
    });
    return counts;
  }
};