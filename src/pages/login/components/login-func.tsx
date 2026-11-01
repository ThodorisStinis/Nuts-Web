import useAuth from "../../../shared/auth-type/useAuth";

function Login() {
  const { setUserChoice } = useAuth();

  return (
    <div className="created-container">
      <h1 className="created-label">Σύνδεση</h1>
      <form onSubmit={Login} className="login-form-container">
        <input type="text" className="login-input" placeholder="Όνομα χρήστη" />
        <input type="password" className="login-input" placeholder="Κωδικός" />
        <div>
          <button className="created-button" type="submit">
            Login →
          </button>
          <button
            className="created-button"
            onClick={() => {
              setUserChoice("login");
              alert(" ~~~~~~> You have successfully logged in! <~~~~~~ ");
            }}
          >
            Sign Up →
          </button>
        </div>
      </form>
    </div>
  );
}

export default Login;
