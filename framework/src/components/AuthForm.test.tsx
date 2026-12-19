import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { DEMO_USER, STORAGE_KEY } from '../auth';
import { useAuthStore } from '../store/authStore';
import AuthForm from './AuthForm';

describe('AuthForm', () => {
  beforeEach(() => {
    localStorage.clear();
    useAuthStore.setState({
      isLoading: false,
      message: '',
      isSuccess: false,
    });
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders the authentication form', () => {
    render(<AuthForm />);

    expect(
      screen.getByRole('heading', { name: 'Вход в систему' }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Электронная почта')).toBeInTheDocument();
    expect(screen.getByLabelText('Пароль')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /войти в систему/i }),
    ).toBeInTheDocument();
  });

  it('shows validation errors for empty fields', () => {
    render(<AuthForm />);

    fireEvent.click(screen.getByRole('button', { name: /войти в систему/i }));

    expect(screen.getByText('Введите электронную почту.')).toBeInTheDocument();
    expect(screen.getByText('Введите пароль.')).toBeInTheDocument();
    expect(screen.getByLabelText('Электронная почта')).toHaveFocus();
  });

  it('shows an error for an invalid email', () => {
    render(<AuthForm />);

    fireEvent.change(screen.getByLabelText('Электронная почта'), {
      target: { value: 'invalid-email' },
    });
    fireEvent.change(screen.getByLabelText('Пароль'), {
      target: { value: 'password123' },
    });
    fireEvent.click(screen.getByRole('button', { name: /войти в систему/i }));

    expect(screen.getByText('Введите корректный email.')).toBeInTheDocument();
  });

  it('fills only the public demo credentials and clears validation feedback', () => {
    render(<AuthForm />);
    fireEvent.click(screen.getByRole('button', { name: /войти в систему/i }));
    fireEvent.click(
      screen.getByRole('button', { name: 'Подставить демоданные' }),
    );

    expect(screen.getByLabelText('Электронная почта')).toHaveValue(
      DEMO_USER.email,
    );
    expect(screen.getByLabelText('Пароль')).toHaveValue(DEMO_USER.password);
    expect(screen.getByLabelText('Электронная почта')).toHaveFocus();
    expect(screen.queryByText('Введите пароль.')).not.toBeInTheDocument();
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it('toggles password visibility', () => {
    render(<AuthForm />);

    const passwordInput = screen.getByLabelText('Пароль');
    expect(passwordInput).toHaveAttribute('type', 'password');

    fireEvent.click(screen.getByRole('button', { name: 'Показать пароль' }));

    expect(passwordInput).toHaveAttribute('type', 'text');
    expect(
      screen.getByRole('button', { name: 'Скрыть пароль' }),
    ).toHaveAttribute('aria-pressed', 'true');
  });

  it('authenticates with demo credentials and remembers email', async () => {
    vi.useFakeTimers();
    render(<AuthForm />);

    fireEvent.change(screen.getByLabelText('Электронная почта'), {
      target: { value: DEMO_USER.email },
    });
    fireEvent.change(screen.getByLabelText('Пароль'), {
      target: { value: DEMO_USER.password },
    });
    fireEvent.click(
      screen.getByLabelText('Запомнить почту на этом устройстве'),
    );
    fireEvent.click(screen.getByRole('button', { name: /войти в систему/i }));

    expect(screen.getByText('Проверка данных...')).toBeInTheDocument();

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
    });

    expect(
      screen.getByText('Авторизация успешна. Добро пожаловать!'),
    ).toBeInTheDocument();
    expect(localStorage.getItem(STORAGE_KEY)).toBe(DEMO_USER.email);
  });

  it('rejects incorrect credentials', async () => {
    vi.useFakeTimers();
    render(<AuthForm />);

    fireEvent.change(screen.getByLabelText('Электронная почта'), {
      target: { value: DEMO_USER.email },
    });
    fireEvent.change(screen.getByLabelText('Пароль'), {
      target: { value: 'wrong-password' },
    });
    fireEvent.click(screen.getByRole('button', { name: /войти в систему/i }));

    await act(async () => {
      await vi.advanceTimersByTimeAsync(1000);
    });

    expect(
      screen.getByText('Неверная электронная почта или пароль.'),
    ).toBeInTheDocument();
    expect(localStorage.getItem(STORAGE_KEY)).toBeNull();
  });

  it('restores a previously remembered email', () => {
    localStorage.setItem(STORAGE_KEY, DEMO_USER.email);

    render(<AuthForm />);

    expect(screen.getByLabelText('Электронная почта')).toHaveValue(
      DEMO_USER.email,
    );
    expect(
      screen.getByLabelText('Запомнить почту на этом устройстве'),
    ).toBeChecked();
  });

  it('shows a message when social login is selected', () => {
    render(<AuthForm />);

    fireEvent.click(screen.getByRole('button', { name: /google/i }));

    expect(
      screen.getByText('Демонстрационный вход через соцсети недоступен.'),
    ).toBeInTheDocument();
  });
});
