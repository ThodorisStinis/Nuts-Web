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
import ChocoCandyCategory from "./pages/products/components/categories/chocolates-candies-category.tsx";
import DrinksCategory from "./pages/products/components/categories/drinks.tsx";
import BiologicalCategory from "./pages/products/components/categories/biological.tsx";
import PrivacyPage from "./pages/privacy/privacy.tsx";
import DeliveryMethodsPage from "./pages/delivery-methods/delivery-methods.tsx";
import PaymentMethodsPage from "./pages/payment-methods/payment-methods.tsx";
import TermsAndConditionsPage from "./pages/terms-conditions/terms-conditions.tsx";
import CommonQuestionsPage from "./pages/common-questions/common-questions.tsx";
import "./pages/company/company.css";
import "./pages/contact/contact.css";
import "./pages/home/home.css";
import "./pages/products/products.css";
import "./pages/stores/stores.css";
import "./pages/login/login.css";
import "./pages/cart/cart.css";
import "./pages/search/search.css";
import "./pages/products/components/categories/general.css";
import "./shared/components/product-list/showProdcutList.css";
import "./pages/privacy/privacy.css";
import "./pages/delivery-methods/delivery-methods.css";
import "./pages/payment-methods/payment-methods.css";
import "./pages/terms-conditions/terms-conditions.css";
import "./pages/common-questions/common-questions.css";
import "./pages/products/show-current-produc.css";
import { AuthProvider } from "./shared/auth-type/authProvider.tsx";
import ShowMoreInfoAboutProducts from "./pages/products/show-current-product.tsx";

function App() {
  return (
    <>
      <AuthProvider>
        <Routes>
          <Route path="/company" element={<CompanyPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/stores" element={<StorePage />} />
          <Route path="/products" element={<ProductPage />} />
          <Route path="/account" element={<LoginPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/products/nuts" element={<NutsCategory />} />
          <Route path="/products/dry-fruits" element={<DryFruitsCategory />} />
          <Route path="/products/chocolates" element={<ChocoCandyCategory />} />
          <Route path="/products/drinks" element={<DrinksCategory />} />
          <Route path="/products/biological" element={<BiologicalCategory />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/shipping" element={<DeliveryMethodsPage />} />
          <Route path="/payment-methodes" element={<PaymentMethodsPage />} />
          <Route path="/terms" element={<TermsAndConditionsPage />} />
          <Route path="/questions" element={<CommonQuestionsPage />} />
          <Route
            path="/products/:category/:productName"
            element={<ShowMoreInfoAboutProducts />}
          ></Route>
        </Routes>
      </AuthProvider>
    </>
  );
}

export default App;
