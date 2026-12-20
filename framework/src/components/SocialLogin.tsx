import { useState } from 'react';

function SocialLogin() {
  const [message, setMessage] = useState('OAuth не подключён.');
  const explainProvider = () => {
    setMessage('Демонстрационный вход через соцсети недоступен.');
  };
  return (
    <div className="providers">
      <h2>Примеры внешних провайдеров</h2>
      <div className="social-auth">
        <button
          className="social-button"
          type="button"
          onClick={explainProvider}
        >
          Google
        </button>
        <button
          className="social-button"
          type="button"
          onClick={explainProvider}
        >
          GitHub
        </button>
      </div>
      <p id="provider-message" role="status">
        {message}
      </p>
    </div>
  );
}

export default SocialLogin;
