// ============================================
// NEXORA - KEYBOARD SHORTCUTS
// ============================================
export const Keyboard = {
  init() {
    document.addEventListener('keydown', (e) => {
      // Ctrl/Cmd + K → focus search
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const search = document.querySelector('.search-box input');
        if (search) search.focus();
      }
      // Esc → close any open modal
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay.active').forEach(m => m.classList.remove('active'));
      }
    });
  }
};