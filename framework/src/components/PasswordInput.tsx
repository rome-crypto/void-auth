import { useState } from 'react';

type PasswordInputProps = {
  value: string;
  error: string;
  readOnly: boolean;
  onChange: (value: string) => void;
};

function PasswordInput({
  value,
  error,
  readOnly,
  onChange,
}: PasswordInputProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="form-field">
      <label htmlFor="password">Пароль</label>

      <div className="password-wrapper">
        <input
          id="password"
          name="password"
          type={isVisible ? 'text' : 'password'}
          autoComplete="current-password"
          value={value}
          readOnly={readOnly}
          minLength={8}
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
          {isVisible ? 'Скрыть' : 'Показать'}
        </button>
      </div>

      <span className="form-error" id="password-error" aria-live="polite">
        {error}
      </span>
    </div>
  );
}

export default PasswordInput;
