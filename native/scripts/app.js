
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

const emailError = document.querySelector('#email-error');
const passwordError = document.querySelector('#password-error');

// Storage
const STORAGE_KEY = 'void-remembered-email';

// Restore remembered email
const savedEmail = localStorage.getItem(STORAGE_KEY);

if (savedEmail) {
  emailInput.value = savedEmail;
  rememberInput.checked = true;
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
  if (rememberInput.checked) {
    localStorage.setItem(STORAGE_KEY, email);
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function showMessage(message, isSuccess = false) {
  formMessage.textContent = message;
  formMessage.style.color = isSuccess
    ? 'var(--secondary)'
    : 'var(--danger)';
}

function setLoading(isLoading) {
  submitButton.disabled = isLoading;

  submitButton.querySelector('span:first-child').textContent = isLoading
    ? 'Проверка данных...'
    : 'Войти в систему';

  submitButton.querySelector('span:last-child').textContent = isLoading
    ? '...'
    : '→';
}

async function handleLogin(event) {
  event.preventDefault();

  formMessage.textContent = '';

  if (!validateForm()) {
    showMessage('Проверьте правильность заполнения формы.');
    return;
  }

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  setLoading(true);

  // Simulate server response
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (authenticate(email, password)) {
    saveEmail(email);
    showMessage('Авторизация успешна. Добро пожаловать!', true);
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
    showMessage('Демонстрационный вход через соцсети недоступен.');
  });
});

// Easter egg
document.querySelector('.logo').addEventListener('click', (event) => {
  event.preventDefault();
  showMessage('WELCOME TO THE VOID.', true);
});
