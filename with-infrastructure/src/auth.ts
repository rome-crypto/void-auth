export interface DemoUser {
  email: string;
  password: string;
}

export const DEMO_USER: DemoUser = {
  email: "demo@void.system",
  password: "VoidAccess2026!",
};

export const STORAGE_KEY = "void-remembered-email";

export function validateEmail(email: string): boolean {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}

export function validatePassword(password: string): boolean {
  return password.length >= 8;
}

export function authenticate(email: string, password: string): boolean {
  return email.toLowerCase() === DEMO_USER.email && password === DEMO_USER.password;
}
