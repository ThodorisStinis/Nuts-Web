import useAuth from "../../../shared/auth-type/useAuth";

function CreateNewAccount() {
  const { setUserChoice } = useAuth();

  function CreateAccount() {
    return;
  }

  return (
    <div className="created-container">
      <h1 className="created-label">Δημιουργία Λογαριασμού</h1>
      <form onSubmit={CreateAccount} className="created-form-container">
        <input
          className="create-input"
          type="text"
          placeholder="Όνομα*"
          required
        />
        <input
          className="create-input"
          type="text"
          placeholder="Επώνυμο*"
          required
        />
        <input
          className="create-input"
          type="text"
          placeholder="Username*"
          required
        />
        <input
          className="create-input"
          type="email"
          placeholder="Email*"
          required
        />
        <input
          className="create-input"
          type="password"
          placeholder="Password*"
          required
        />
        <button
          type="submit"
          className="button-create-account"
          onClick={() => {
            setUserChoice("create-account");
            alert(
              " ~~~~~~> Your account has been successfully created! <~~~~~~ ",
            );
          }}
        >
          Create Account
        </button>
      </form>
    </div>
  );
}

export default CreateNewAccount;
