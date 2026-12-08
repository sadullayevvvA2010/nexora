// ============================================
// NEXORA - FORM VALIDATORS
// ============================================
import { Utils } from './utils.js';
import { I18n } from './app.js';

export const Validator = {
  required(value) {
    return value && value.toString().trim().length > 0;
  },

  email(value) {
    return Utils.validateEmail(value);
  },

  minLength(value, min) {
    return value && value.length >= min;
  },

  match(a, b) {
    return a === b;
  },

  validateForm(form) {
    const errors = [];
    form.querySelectorAll('.form-error').forEach(el => el.classList.remove('visible'));
    form.querySelectorAll('[required]').forEach(field => {
      if (!this.required(field.value)) {
        errors.push({ field: field.name, message: I18n.t('required_field') });
        this._showError(field, I18n.t('required_field'));
      }
    });
    return errors.length === 0;
  },

  _showError(field, msg) {
    const errEl = document.querySelector(`[data-error-for="${field.name}"]`);
    if (errEl) {
      errEl.textContent = msg;
      errEl.classList.add('visible');
    }
    field.classList.add('error');
  }
};