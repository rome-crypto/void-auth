import "./style.css";

import { authenticate, STORAGE_KEY, validateEmail, validatePassword } from "./auth";

function getElement<T extends Element>(selector: string): T {
  const element = document.querySelector<T>(selector);

  if (!element) {
    throw new Error(`Element not found: ${selector}`);
  }

  return element;
}

const authForm = getElement<HTMLFormElement>("#auth-form");
const emailInput = getElement<HTMLInputElement>("#email");
const passwordInput = getElement<HTMLInputElement>("#password");
const rememberInput = getElement<HTMLInputElement>("#remember");

const passwordToggle = getElement<HTMLButtonElement>(".password-toggle");
const submitButton = getElement<HTMLButtonElement>(".submit-button");
const formMessage = getElement<HTMLParagraphElement>("#form-message");

const emailError = getElement<HTMLSpanElement>("#email-error");
const passwordError = getElement<HTMLSpanElement>("#password-error");

const savedEmail = localStorage.getItem(STORAGE_KEY);

if (savedEmail) {
  emailInput.value = savedEmail;
  rememberInput.checked = true;
}

function showError(
  input: HTMLInputElement,
  errorElement: HTMLElement,
  message: string,
): void {
  errorElement.textContent = message;
  input.setAttribute("aria-invalid", "true");
}

function clearError(input: HTMLInputElement, errorElement: HTMLElement): void {
  errorElement.textContent = "";
  input.removeAttribute("aria-invalid");
}

function showMessage(message: string, isSuccess = false): void {
  formMessage.textContent = message;
  formMessage.style.color = isSuccess ? "var(--secondary)" : "var(--danger)";
}

function validateForm(): boolean {
  let isValid = true;

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  clearError(emailInput, emailError);
  clearError(passwordInput, passwordError);

  if (!email) {
    showError(emailInput, emailError, "Введите электронную почту.");
    isValid = false;
  } else if (!validateEmail(email)) {
    showError(emailInput, emailError, "Введите корректный email.");
    isValid = false;
  }

  if (!password) {
    showError(passwordInput, passwordError, "Введите пароль.");
    isValid = false;
  } else if (!validatePassword(password)) {
    showError(
      passwordInput,
      passwordError,
      "Пароль должен содержать минимум 8 символов.",
    );
    isValid = false;
  }

  return isValid;
}

function saveEmail(email: string): void {
  if (rememberInput.checked) {
    localStorage.setItem(STORAGE_KEY, email);
  } else {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function setLoading(isLoading: boolean): void {
  submitButton.disabled = isLoading;

  const label = submitButton.querySelector<HTMLSpanElement>("span:first-child");
  const arrow = submitButton.querySelector<HTMLSpanElement>("span:last-child");

  if (!label || !arrow) {
    throw new Error("Submit button markup is invalid.");
  }

  label.textContent = isLoading ? "Проверка данных..." : "Войти в систему";
  arrow.textContent = isLoading ? "..." : "→";
}

function delay(milliseconds: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

async function handleLogin(event: SubmitEvent): Promise<void> {
  event.preventDefault();
  formMessage.textContent = "";

  if (!validateForm()) {
    showMessage("Проверьте правильность заполнения формы.");
    return;
  }

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  setLoading(true);

  await delay(1000);

  if (authenticate(email, password)) {
    saveEmail(email);
    showMessage("Авторизация успешна. Добро пожаловать!", true);
  } else {
    showError(passwordInput, passwordError, "Неверная электронная почта или пароль.");

    showMessage("Не удалось выполнить вход.");
  }

  setLoading(false);
}

passwordToggle.addEventListener("click", () => {
  const isHidden = passwordInput.type === "password";

  passwordInput.type = isHidden ? "text" : "password";
  passwordToggle.setAttribute("aria-pressed", String(isHidden));
  passwordToggle.setAttribute(
    "aria-label",
    isHidden ? "Скрыть пароль" : "Показать пароль",
  );
});

emailInput.addEventListener("input", () => {
  clearError(emailInput, emailError);
  formMessage.textContent = "";
});

passwordInput.addEventListener("input", () => {
  clearError(passwordInput, passwordError);
  formMessage.textContent = "";
});

authForm.addEventListener("submit", (event) => {
  void handleLogin(event);
});

document.querySelectorAll<HTMLButtonElement>(".social-button").forEach((button) => {
  button.addEventListener("click", () => {
    showMessage("Демонстрационный вход через соцсети недоступен.");
  });
});

getElement<HTMLAnchorElement>(".logo").addEventListener("click", (event) => {
  event.preventDefault();
  showMessage("WELCOME TO THE VOID.", true);
});
