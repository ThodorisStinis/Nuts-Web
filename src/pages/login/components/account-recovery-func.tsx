import useAuth from "../../../shared/auth-type/useAuth";

function AccountRecovery() {
  const { setUserChoice } = useAuth();

  return (
    <div className="created-container">
      <h1 className="created-label">Ανάκτηση Λογαριασμού</h1>
      <p className="recovery-paragraph">
        Enter the email address or phone number you use to sign in to Google.
      </p>
      <form className="recovery-form-container">
        <input
          type="text"
          placeholder="Enter Email or Phone number"
          className="recovery-input"
        />
        <button
          type="submit"
          className="button-verify"
          onClick={() => {
            setUserChoice("recovery");
            alert(" ~~~~~~> The password has been restored! <~~~~~~~ ");
          }}
        >
          Sent
        </button>
      </form>
    </div>
  );
}

export default AccountRecovery;
