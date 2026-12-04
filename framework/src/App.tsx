import AuthForm from './components/AuthForm';
import { useAuthStore } from './store/authStore';

function App() {
  const setMessage = useAuthStore((state) => state.setMessage);

  return (
    <div className="page">
      <header className="header">
        <a
          className="logo"
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            setMessage('WELCOME TO THE VOID.', true);
          }}
          aria-label="VOID — на главную"
        >
          VOID<span className="logo__dot">.</span>
        </a>

        <div className="header__status">
          <span className="status-indicator" aria-hidden="true" />
          SYSTEM ONLINE
        </div>
      </header>

      <main className="main">
        <AuthForm />
      </main>

      <footer className="footer">
        <span>© 2026 VOID SYSTEMS</span>
        <span>SECURE ACCESS PROTOCOL</span>
      </footer>
    </div>
  );
}

export default App;
