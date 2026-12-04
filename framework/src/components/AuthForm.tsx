import { useState, type FormEvent } from 'react';
import { STORAGE_KEY, validateEmail, validatePassword } from '../auth';
import { useAuthStore } from '../store/authStore';
import PasswordInput from './PasswordInput';
import SocialLogin from './SocialLogin';

function AuthForm() {
  const rememberedEmail = localStorage.getItem(STORAGE_KEY) ?? '';
  const [email, setEmail] = useState(rememberedEmail);
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(Boolean(rememberedEmail));
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const { isLoading, message, isSuccess, login, setMessage } = useAuthStore();

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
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
      return;
    }

    const authenticated = await login(normalizedEmail, password, remember);

    if (!authenticated) {
      setPasswordError('Неверная электронная почта или пароль.');
    }
  };

  const handleSocialLogin = () => {
    setMessage('Демонстрационный вход через соцсети недоступен.');
  };

  return (
    <section className="auth" aria-labelledby="auth-title">
      <div className="auth__heading">
        <span className="auth__eyebrow">WELCOME TO THE VOID</span>
        <h1 id="auth-title">Вход в систему</h1>
        <p>Введите данные для доступа к своему аккаунту</p>
      </div>

      <SocialLogin onLogin={handleSocialLogin} />
      <div className="divider">ИЛИ ЧЕРЕЗ ПОЧТУ</div>

      <form
        className="auth-form"
        id="auth-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="form-field">
          <label htmlFor="email">Электронная почта</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="name@example.com"
            autoComplete="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setEmailError('');
              setMessage('');
            }}
            aria-invalid={emailError ? true : undefined}
            aria-describedby="email-error"
            required
          />
          <span className="form-error" id="email-error" role="alert">
            {emailError}
          </span>
        </div>

        <PasswordInput
          value={password}
          error={passwordError}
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
            onChange={(event) => setRemember(event.target.checked)}
          />
          Сохранить сессию
        </label>

        <button className="submit-button" type="submit" disabled={isLoading}>
          <span>{isLoading ? 'Проверка данных...' : 'Войти в систему'}</span>
          <span aria-hidden="true">{isLoading ? '...' : '→'}</span>
        </button>

        <p
          className="form-message"
          role="status"
          aria-live="polite"
          style={{
            color: isSuccess ? 'var(--secondary)' : 'var(--danger)',
          }}
        >
          {message}
        </p>
      </form>

      <div className="auth__footer">
        Ещё нет аккаунта?
        <a
          href="#create-account"
          onClick={(event) => event.preventDefault()}
        >
          Создать аккаунт
        </a>
      </div>
    </section>
  );
}

export default AuthForm;
