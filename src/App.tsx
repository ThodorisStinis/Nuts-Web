import "./core/header/header.css";
import "./styles.css";
import "./core/footer/footer.css";
import { Route, Routes } from "react-router-dom";
import ContactPage from "./pages/contact/contact";
import CompanyPage from "./pages/company/company";
import HomePage from "./pages/home/home";
import StorePage from "./pages/stores/stores";
import ProductPage from "./pages/products/products";
import LoginPage from "./pages/login/login";
import CartPage from "./pages/cart/cart.tsx";
import SearchPage from "./pages/search/search.tsx";
import NutsCategory from "./pages/products/components/categories/nuts.tsx";
import DryFruitsCategory from "./pages/products/components/categories/dry-fruits-category.tsx";
import ChocolatesCandiesCategory from "./pages/products/components/categories/chocolates-candies-category.tsx";
import DrinksCategory from "./pages/products/components/categories/drinks.tsx";
import BiologicalCategory from "./pages/products/components/categories/biological.tsx";
import PrivacyPage from "./pages/privacy/privacy.tsx";
import DeliveryMethodsPage from "./pages/delivery-methods/delivery-methods.tsx";
import PaymentMethodsPage from "./pages/payment-methods/payment-methods.tsx";
import TermsAndConditionsPage from "./pages/terms-conditions/terms-conditions.tsx";
import CommonQuestionsPage from "./pages/common-questions/common-questions.tsx";
import NotReadyYet from "./pages/NOT-READY-YET/test.tsx";
import "./pages/company/company.css";
import "./pages/contact/contact.css";
import "./pages/home/home.css";
import "./pages/products/products.css";
import "./pages/stores/stores.css";
import "./pages/login/login.css";
import "./pages/cart/cart.css";
import "./pages/search/search.css";
import "./pages/products/components/categories/general.css";
import "./shared/components/styles/showProdcutList.css";
import "./pages/privacy/privacy.css";
import "./pages/delivery-methods/delivery-methods.css";
import "./pages/payment-methods/payment-methods.css";
import "./pages/terms-conditions/terms-conditions.css";
import "./pages/common-questions/common-questions.css";
import { AuthProvider } from "./shared/auth-type/authProvider.tsx";
import NewTab from "./pages/NEW-TAB/new-tab.tsx";

function App() {
  return (
    <>
      <AuthProvider>
        <Routes>
          <Route path="/εταιρεία" element={<CompanyPage />} />
          <Route path="/επικοινωνία" element={<ContactPage />} />
          <Route path="/αρχική" element={<HomePage />} />
          <Route path="/καταστήματα" element={<StorePage />} />
          <Route path="/προϊόντα" element={<ProductPage />} />
          <Route path="/λογαριασμός" element={<LoginPage />} />
          <Route path="/καλάθι" element={<CartPage />} />
          <Route path="/αναζήτηση" element={<SearchPage />} />
          <Route path="/προϊόντα/ξηροί-καρποί" element={<NutsCategory />} />

          <Route
            path="/προϊόντα/αποξηραμένοι-ξηροί-καρποί"
            element={<DryFruitsCategory />}
          />
          <Route
            path="/προϊόντα/σοκολάτες-ζαχαρώδη"
            element={<ChocolatesCandiesCategory />}
          />
          <Route path="/προϊόντα/ροφήματα" element={<DrinksCategory />} />
          <Route path="/προϊόντα/βιολογικά" element={<BiologicalCategory />} />
          <Route path="/απόρρητο" element={<PrivacyPage />} />
          <Route path="/τρόποι-αποστολής" element={<DeliveryMethodsPage />} />
          <Route path="/τρόποι-πληρωμής" element={<PaymentMethodsPage />} />
          <Route path="/όροι-χρήσης" element={<TermsAndConditionsPage />} />
          <Route path="/συχνές-ερωτήσεις" element={<CommonQuestionsPage />} />
          <Route path="not-ready-yet" element={<NotReadyYet />} />
          <Route path="/newtab" element={<NewTab />} />
        </Routes>
      </AuthProvider>
    </>
  );
}

export default App;
