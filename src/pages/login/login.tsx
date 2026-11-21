import Header from "../../core/header/header";
import Footer from "../../core/footer/footer";
import ShowProductList from "../../shared/components/product-list/showProductList";
import useAuth from "../../shared/auth-type/useAuth";
import CreateNewAccount from "./components/create-new-account-func";
import Login from "./components/login-func";
import AccountRecovery from "./components/account-recovery-func";

function LoginPage() {
  const { userChoice, setUserChoice } = useAuth();

  return (
    <>
      <Header sectionName="ΛΟΓΑΡΙΑΣΜΟΣ" />
      <main className="login-page-container">
        <div className="user-buttons-container">
          <button
            className="user-button"
            onClick={() => setUserChoice("create-account")}
          >
            Δημιουργία Λογαριασμού
          </button>
          <button
            className="user-button"
            onClick={() => setUserChoice("login")}
          >
            Είσοδος
          </button>
          <button
            className="user-button"
            onClick={() => setUserChoice("recovery")}
          >
            Ανάκτηση Λογαριασμού
          </button>
          <hr />
        </div>
        <div className="login-core-container">
          {userChoice === "login" ? (
            <Login />
          ) : userChoice === "create-account" ? (
            <CreateNewAccount />
          ) : userChoice === "recovery" ? (
            <AccountRecovery />
          ) : (
            "Loading"
          )}
          <div className="product-list-cont">
            <ShowProductList />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

export default LoginPage;
