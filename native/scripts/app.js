
'use strict';

// ==============================
// VOID — Authentication Logic
// ==============================

// Demo credentials
const DEMO_USER = {
  email: 'demo@void.system',
  password: 'VoidAccess2026!',
};

// DOM elements
const authForm = document.querySelector('#auth-form');
const emailInput = document.querySelector('#email');
const passwordInput = document.querySelector('#password');
const rememberInput = document.querySelector('#remember');
const passwordToggle = document.querySelector('.password-toggle');
const submitButton = document.querySelector('.submit-button');
const formMessage = document.querySelector('#form-message');
const demoFill = document.querySelector('.demo-fill');

const emailError = document.querySelector('#email-error');
const passwordError = document.querySelector('#password-error');

// Storage
const STORAGE_KEY = 'void-remembered-email';

// Restore remembered email
try {
  const savedEmail = localStorage.getItem(STORAGE_KEY);
  if (savedEmail) {
    emailInput.value = savedEmail;
    rememberInput.checked = true;
  }
} catch {
  // Storage is optional for the demo.
}

// ==============================
// Validation
// ==============================

function validateEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

function validatePassword(password) {
  return password.length >= 8;
}

function showError(input, errorElement, message) {
  errorElement.textContent = message;
  input.setAttribute('aria-invalid', 'true');
}

function clearError(input, errorElement) {
  errorElement.textContent = '';
  input.removeAttribute('aria-invalid');
}

function validateForm() {
  let isValid = true;

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  clearError(emailInput, emailError);
  clearError(passwordInput, passwordError);

  if (!email) {
    showError(emailInput, emailError, 'Введите электронную почту.');
    isValid = false;
  } else if (!validateEmail(email)) {
    showError(emailInput, emailError, 'Введите корректный email.');
    isValid = false;
  }

  if (!password) {
    showError(passwordInput, passwordError, 'Введите пароль.');
    isValid = false;
  } else if (!validatePassword(password)) {
    showError(
      passwordInput,
      passwordError,
      'Пароль должен содержать минимум 8 символов.',
    );
    isValid = false;
  }

  return isValid;
}

// ==============================
// Password visibility
// ==============================

passwordToggle.addEventListener('click', () => {
  const isHidden = passwordInput.type === 'password';

  passwordInput.type = isHidden ? 'text' : 'password';
  passwordToggle.setAttribute('aria-pressed', String(isHidden));
  passwordToggle.textContent = isHidden ? 'Скрыть' : 'Показать';
  passwordToggle.setAttribute(
    'aria-label',
    isHidden ? 'Скрыть пароль' : 'Показать пароль',
  );
});

// ==============================
// Input events
// ==============================

emailInput.addEventListener('input', () => {
  clearError(emailInput, emailError);
  formMessage.textContent = '';
});

passwordInput.addEventListener('input', () => {
  clearError(passwordInput, passwordError);
  formMessage.textContent = '';
});

// ==============================
// Authentication
// ==============================

function authenticate(email, password) {
  return (
    email.toLowerCase() === DEMO_USER.email &&
    password === DEMO_USER.password
  );
}

function saveEmail(email) {
  try {
    if (rememberInput.checked) {
      localStorage.setItem(STORAGE_KEY, email);
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
    return true;
  } catch {
    return false;
  }
}

function showMessage(message, isSuccess = false) {
  formMessage.textContent = message;
  formMessage.classList.toggle('is-success', isSuccess);
}

function setLoading(isLoading) {
  submitButton.disabled = isLoading;
  rememberInput.disabled = demoFill.disabled = isLoading;
  emailInput.readOnly = passwordInput.readOnly = isLoading;
  submitButton.textContent = isLoading
    ? 'Проверка данных...'
    : 'Войти в систему';
}

async function handleLogin(event) {
  event.preventDefault();
  if (submitButton.disabled) return;

  formMessage.textContent = '';

  if (!validateForm()) {
    showMessage('Проверьте правильность заполнения формы.');
    authForm.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  setLoading(true);

  // Simulate server response
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (authenticate(email, password)) {
    const saved = saveEmail(email);
    showMessage(saved
      ? 'Авторизация успешна. Добро пожаловать!'
      : 'Авторизация успешна. Не удалось изменить сохранённую почту.', true);
  } else {
    showError(
      passwordInput,
      passwordError,
      'Неверная электронная почта или пароль.',
    );

    showMessage('Не удалось выполнить вход.');
  }

  setLoading(false);
}

// ==============================
// Form event
// ==============================

authForm.addEventListener('submit', handleLogin);

// ==============================
// Social buttons
// ==============================

document.querySelectorAll('.social-button').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelector('#provider-message').textContent =
      'Демонстрационный вход через соцсети недоступен.';
  });
});

demoFill.addEventListener('click', () => {
  emailInput.value = DEMO_USER.email;
  passwordInput.value = DEMO_USER.password;
  clearError(emailInput, emailError);
  clearError(passwordInput, passwordError);
  showMessage('');
  emailInput.focus();
});
