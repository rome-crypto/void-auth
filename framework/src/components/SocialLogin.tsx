type SocialLoginProps = {
  onLogin: () => void;
};

function SocialLogin({ onLogin }: SocialLoginProps) {
  return (
    <div className="social-auth">
      <button className="social-button" type="button" onClick={onLogin}>
        <span aria-hidden="true">G</span>
        Google
      </button>

      <button className="social-button" type="button" onClick={onLogin}>
        <span aria-hidden="true">GH</span>
        GitHub
      </button>
    </div>
  );
}

export default SocialLogin;
