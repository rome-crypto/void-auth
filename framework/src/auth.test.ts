import { describe, expect, it } from 'vitest';
import {
  authenticate,
  DEMO_USER,
  validateEmail,
  validatePassword,
} from './auth';

describe('validateEmail', () => {
  it('accepts a valid email', () => {
    expect(validateEmail('user@example.com')).toBe(true);
  });

  it.each(['', 'user', 'user@', '@example.com', 'user@example'])(
    'rejects invalid email: %s',
    (email) => {
      expect(validateEmail(email)).toBe(false);
    },
  );
});

describe('validatePassword', () => {
  it('accepts passwords with at least 8 characters', () => {
    expect(validatePassword('password123')).toBe(true);
  });

  it('rejects passwords shorter than 8 characters', () => {
    expect(validatePassword('short')).toBe(false);
  });
});

describe('authenticate', () => {
  it('accepts the demo credentials', () => {
    expect(authenticate(DEMO_USER.email, DEMO_USER.password)).toBe(true);
  });

  it('ignores email letter case', () => {
    expect(authenticate('DEMO@VOID.SYSTEM', DEMO_USER.password)).toBe(true);
  });

  it('rejects incorrect credentials', () => {
    expect(authenticate(DEMO_USER.email, 'wrong-password')).toBe(false);
  });
});
