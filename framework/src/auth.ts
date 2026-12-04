export const DEMO_USER = {
  email: 'demo@void.system',
  password: 'VoidAccess2026!',
} as const;

export const STORAGE_KEY = 'void-remembered-email';

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validatePassword(password: string): boolean {
  return password.length >= 8;
}

export function authenticate(email: string, password: string): boolean {
  return email.toLowerCase() === DEMO_USER.email && password === DEMO_USER.password;
}
