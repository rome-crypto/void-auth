import { useState } from 'react';

type PasswordInputProps = {
  value: string;
  error: string;
  onChange: (value: string) => void;
};

function PasswordInput({ value, error, onChange }: PasswordInputProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="form-field">
      <div className="password-label">
        <label htmlFor="password">Пароль</label>
        <a
          className="forgot-link"
          href="#forgot-password"
          onClick={(event) => event.preventDefault()}
        >
          Забыли пароль?
        </a>
      </div>

      <div className="password-wrapper">
        <input
          id="password"
          name="password"
          type={isVisible ? 'text' : 'password'}
          placeholder="Введите пароль"
          autoComplete="current-password"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby="password-error"
          required
        />

        <button
          className="password-toggle"
          type="button"
          aria-label={isVisible ? 'Скрыть пароль' : 'Показать пароль'}
          aria-pressed={isVisible}
          onClick={() => setIsVisible((visible) => !visible)}
        >
          {isVisible ? '◉' : '◎'}
        </button>
      </div>

      <span className="form-error" id="password-error" role="alert">
        {error}
      </span>
    </div>
  );
}

export default PasswordInput;
