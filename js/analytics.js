// ============================================
// NEXORA - ANALYTICS MODULE
// ============================================
import { Tasks } from './tasks.js';
import { Projects } from './projects.js';
import { Storage } from './storage.js';
import { CONFIG } from './config.js';

export const Analytics = {
  overview() {
    const s = Tasks.stats();
    const projects = Projects.getAll();
    const rate = s.total ? Math.round(s.done / s.total * 100) : 0;
    return {
      totalTasks: s.total,
      completed: s.done,
      active: s.active,
      overdue: s.overdue,
      projects: projects.length,
      completedProjects: projects.filter(p => p.status === 'done').length,
      productivityRate: rate
    };
  },

  weeklyCompletion() {
    return Tasks.completionHistory(7);
  },

  monthlyCompletion() {
    return Tasks.completionHistory(30);
  },

  completionByProject() {
    const projects = Projects.getAll();
    const tasks = Tasks.getAll();
    return projects.map(p => {
      const linked = tasks.filter(t => t.projectId === p.id);
      const done = linked.filter(t => t.completed).length;
      return {
        id: p.id,
        name: p.title,
        total: linked.length,
        done,
        pct: linked.length ? Math.round(done / linked.length * 100) : 0
      };
    });
  },

  activityLast(days = 7) {
    const acts = Storage.get(CONFIG.STORAGE_KEYS.ACTIVITY, []);
    const counts = Array(days).fill(0);
    acts.forEach(a => {
      const diff = Math.floor((Date.now() - new Date(a.at).getTime()) / 864e5);
      if (diff >= 0 && diff < days) counts[days - 1 - diff]++;
    });
    return counts;
  }
};