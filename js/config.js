// ============================================
// NEXORA - CONFIGURATION
// ============================================

export const CONFIG = {
  APP_NAME: 'NEXORA',
  VERSION: '1.0.0',

  // Storage keys
  STORAGE_KEYS: {
    THEME: 'nexora_theme',
    LANGUAGE: 'nexora_language',
    USER: 'nexora_user',
    USERS: 'nexora_users',
    PROJECTS: 'nexora_projects',
    TASKS: 'nexora_tasks',
    EVENTS: 'nexora_events',
    DOCUMENTS: 'nexora_documents',
    TEAM: 'nexora_team',
    NOTIFICATIONS: 'nexora_notifications',
    CHAT: 'nexora_chat',
    CONVERSATIONS: 'nexora_conversations',
    SETTINGS: 'nexora_settings',
    ACTIVITY: 'nexora_activity',
    SUBSCRIPTION: 'nexora_subscription'
  },

  // AI API integration layer
  // IMPORTANT: Never put real API keys here - they would be exposed to the browser.
  // This must point to YOUR OWN backend proxy that holds the secret key server-side.
  AI: {
    ENDPOINT: null, // e.g. '/api/ai/chat' — your backend proxy
    DEMO_MODE: true // When true, clearly indicate demo, never fake AI as real
  },

  // Plan limits
  PLANS: {
    free: { projects: 5, storage: 50, aiMessages: 20 },
    premium: { projects: 100, storage: 5000, aiMessages: 1000 }
  },

  DEFAULT_LANGUAGE: 'uz',
  LANGUAGES: ['uz', 'ru', 'en'],
  DEFAULT_THEME: 'dark'
};      