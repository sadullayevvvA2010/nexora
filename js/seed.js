// ============================================
// NEXORA - SEED DEMO DATA
// Idempotent: only seeds once if storage is empty.
// ============================================
import { Storage } from './storage.js';
import { CONFIG } from './config.js';
import { Utils } from './utils.js';

export function seedIfEmpty() {
  const K = CONFIG.STORAGE_KEYS;

  if (!Storage.get(K.PROJECTS)) {
    Storage.set(K.PROJECTS, [
      { id: 'p1', title: 'NEXORA v1.0', description: 'Asosiy platformani ishga tushirish', category: 'Product', priority: 'high', status: 'in_progress', progress: 65, deadline: new Date(Date.now()+7*864e5).toISOString().slice(0,10), createdAt: new Date().toISOString() },
      { id: 'p2', title: 'Marketing launch', description: 'Launch campaign', category: 'Marketing', priority: 'medium', status: 'in_progress', progress: 40, deadline: new Date(Date.now()+14*864e5).toISOString().slice(0,10), createdAt: new Date().toISOString() },
      { id: 'p3', title: 'Mobile app', description: 'iOS / Android', category: 'Product', priority: 'low', status: 'todo', progress: 10, deadline: new Date(Date.now()+30*864e5).toISOString().slice(0,10), createdAt: new Date().toISOString() }
    ]);
  }

  if (!Storage.get(K.TASKS)) {
    Storage.set(K.TASKS, [
      { id: 't1', title: 'Landing page dizayni', projectId: 'p1', priority: 'high', status: 'in_progress', deadline: new Date(Date.now()+3*864e5).toISOString().slice(0,10), completed: false, createdAt: new Date().toISOString(), completedAt: null },
      { id: 't2', title: 'API integratsiya', projectId: 'p1', priority: 'urgent', status: 'todo', deadline: new Date(Date.now()+5*864e5).toISOString().slice(0,10), completed: false, createdAt: new Date().toISOString(), completedAt: null },
      { id: 't3', title: 'Auth sahifalari', projectId: 'p1', priority: 'medium', status: 'done', deadline: new Date(Date.now()-1*864e5).toISOString().slice(0,10), completed: true, createdAt: new Date(Date.now()-2*864e5).toISOString(), completedAt: new Date().toISOString() }
    ]);
  }

  if (!Storage.get(K.EVENTS)) {
    Storage.set(K.EVENTS, [
      { id: 'e1', title: 'Jamoa uchrashuvi', date: new Date().toISOString().slice(0,10), time: '10:00', createdAt: new Date().toISOString() }
    ]);
  }

  if (!Storage.get(K.DOCUMENTS)) {
    Storage.set(K.DOCUMENTS, [
      { id: 'd1', title: 'Loyiha rejasi', content: '# NEXORA\n\n## Maqsad\nPlatformani 1 oyda ishga tushirish.\n\n## Vazifalar\n- Dizayn\n- Backend\n- Frontend\n- Test', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
    ]);
  }

  if (!Storage.get(K.TEAM)) {
    Storage.set(K.TEAM, [
      { id: 'm1', name: 'Aziz Karimov', email: 'aziz@nexora.uz', role: 'Developer', color: '#7c5cff' },
      { id: 'm2', name: 'Malika Yusupova', email: 'malika@nexora.uz', role: 'Designer', color: '#4f7cff' }
    ]);
  }

  if (!Storage.get(K.ACTIVITY)) {
    Storage.set(K.ACTIVITY, [
      { id: 'a1', type: 'project', text: 'NEXORA v1.0 yaratildi', at: new Date(Date.now()-2*3600e3).toISOString() },
      { id: 'a2', type: 'task', text: 'Vazifa yangilandi', at: new Date(Date.now()-5*3600e3).toISOString() }
    ]);
  }
}