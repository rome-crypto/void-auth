import { useRef, useState, type FormEvent } from 'react';
import {
  DEMO_USER,
  STORAGE_KEY,
  validateEmail,
  validatePassword,
} from '../auth';
import { useAuthStore } from '../store/authStore';
import PasswordInput from './PasswordInput';
import SocialLogin from './SocialLogin';

function AuthForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [email, setEmail] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) ?? '';
    } catch {
      return '';
    }
  });
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(Boolean(email));
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const { isLoading, message, isSuccess, login, setMessage } = useAuthStore();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isLoading) return;
    setMessage('');

    const normalizedEmail = email.trim();

    const nextEmailError = !normalizedEmail
      ? 'Введите электронную почту.'
      : !validateEmail(normalizedEmail)
        ? 'Введите корректный email.'
        : '';

    const nextPasswordError = !password
      ? 'Введите пароль.'
      : !validatePassword(password)
        ? 'Пароль должен содержать минимум 8 символов.'
        : '';

    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);

    if (nextEmailError || nextPasswordError) {
      setMessage('Проверьте правильность заполнения формы.');
      formRef.current
        ?.querySelector<HTMLInputElement>(
          nextEmailError ? '#email' : '#password',
        )
        ?.focus();
      return;
    }

    const authenticated = await login(normalizedEmail, password, remember);

    if (!authenticated) {
      setPasswordError('Неверная электронная почта или пароль.');
    }
  };

  const handleDemoFill = () => {
    setEmail(DEMO_USER.email);
    setPassword(DEMO_USER.password);
    setEmailError('');
    setPasswordError('');
    setMessage('');
    formRef.current?.querySelector<HTMLInputElement>('#email')?.focus();
  };

  return (
    <section className="auth" aria-labelledby="auth-title">
      <div className="demo">
        <h1 id="auth-title">Вход в систему</h1>
        <p>
          Проверка проходит в браузере. В форму не нужно вводить личные данные.
        </p>
        <button
          className="demo-fill"
          type="button"
          onClick={handleDemoFill}
          disabled={isLoading}
        >
          Подставить демоданные
        </button>
      </div>
      <div className="auth-panel">
        <form
          className="auth-form"
          id="auth-form"
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="form-field">
            <label htmlFor="email">Электронная почта</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="username"
              value={email}
              readOnly={isLoading}
              onChange={(event) => {
                setEmail(event.target.value);
                setEmailError('');
                setMessage('');
              }}
              aria-invalid={emailError ? true : undefined}
              aria-describedby="email-error"
              required
            />
            <span className="form-error" id="email-error" aria-live="polite">
              {emailError}
            </span>
          </div>

          <PasswordInput
            value={password}
            error={passwordError}
            readOnly={isLoading}
            onChange={(value) => {
              setPassword(value);
              setPasswordError('');
              setMessage('');
            }}
          />

          <label className="remember">
            <input
              id="remember"
              name="remember"
              type="checkbox"
              checked={remember}
              disabled={isLoading}
              onChange={(event) => setRemember(event.target.checked)}
            />
            <span>Запомнить почту на этом устройстве</span>
          </label>

          <button className="submit-button" type="submit" disabled={isLoading}>
            {isLoading ? 'Проверка данных...' : 'Войти в систему'}
          </button>

          <p
            className={isSuccess ? 'form-message is-success' : 'form-message'}
            id="form-message"
            role="status"
          >
            {message}
          </p>
        </form>

        <SocialLogin />
      </div>
    </section>
  );
}

export default AuthForm;
