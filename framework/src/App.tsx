import AuthForm from './components/AuthForm';

function App() {
  return (
    <>
      <header className="header">
        <strong className="logo">VOID</strong>
        <span>Учебный проект</span>
      </header>

      <main className="main">
        <AuthForm />
      </main>
    </>
  );
}

export default App;
