// ============================================
// NEXORA - PROFILE MODULE
// ============================================
import { Auth } from './auth.js';
import { Tasks } from './tasks.js';
import { Projects } from './projects.js';

export const Profile = {
  get() { return Auth.getCurrent(); },

  stats() {
    const t = Tasks.stats();
    const projects = Projects.getAll();
    return {
      projects: projects.length,
      completed: t.done,
      active: t.active
    };
  },

  update(patch) {
    return Auth.updateProfile(patch);
  }
};