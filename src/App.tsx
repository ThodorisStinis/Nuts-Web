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
// import CategoryProducts from "./pages/products/components/initial-product-category/initial-product-category.tsx";
import "./pages/company/company.css";
import "./pages/contact/contact.css";
import "./pages/home/home.css";
import "./pages/products/products.css";
import "./pages/stores/stores.css";
import "./pages/login/login.css";
import "./pages/cart/cart.css";
import "./pages/search/search.css";
import "./pages/products/components/initial-product-category/initial-product-category.css";
import "./pages/products/components/categories/general.css";
import { AuthProvider } from "./shared/auth-type/authProvider.tsx";
import "./shared/components/styles/showProdcutList.css";

function App() {
  return (
    <>
      <AuthProvider>
        <Routes>
          <Route path="/company" element={<CompanyPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/" element={<HomePage />} />
          <Route path="/stores" element={<StorePage />} />
          <Route path="/products" element={<ProductPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/search" element={<SearchPage />} />
          {/* <Route path="/products/category" element={<CategoryProducts />} /> */}
          <Route
            path="/products/category/Ξηροί-Καρποί"
            element={<NutsCategory />}
          />
          <Route
            path="/products/category/Αποξηραμένοι-Ξηροί-Καρποί"
            element={<DryFruitsCategory />}
          />
          <Route
            path="/products/category/Σοκολάτες-Ζαχαρώδη"
            element={<ChocolatesCandiesCategory />}
          />
          <Route
            path="/products/category/Ροφήματα"
            element={<DrinksCategory />}
          />
        </Routes>
      </AuthProvider>
    </>
  );
}

export default App;
