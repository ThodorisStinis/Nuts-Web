import aleimata from "../../shared/photos/category-icons/aleimmata-meli.jpg";
import apoxiramena from "../../shared/photos/category-icons/apoxiramena.jpg";
import bio from "../../shared/photos/category-icons/bio.jpg";
import epoxiaka from "../../shared/photos/category-icons/epoxiaka.jpg";
import flakes from "../../shared/photos/category-icons/flakes-bars.jpg";
import ksiroiKarpoi from "../../shared/photos/category-icons/ksiroi_karpoi.jpg";
import mix from "../../shared/photos/category-icons/mix.jpg";
import mpaharika from "../../shared/photos/category-icons/mpaharika.jpg";
import rofimata from "../../shared/photos/category-icons/rofimata.jpg";
import sokolates from "../../shared/photos/category-icons/sokolates-zaharodi.jpg";
import superfoods from "../../shared/photos/category-icons/superfoods.jpg";
import syntheseis from "../../shared/photos/category-icons/syntheseis.jpg";
import Header from "../../core/header/header";
import Footer from "../../core/footer/footer";
import { Link } from "react-router-dom";

function ProductPage() {
  function createCategory(
    categoryIcon: string,
    containerName: string,
    fetchURL = "/not-ready-yet",
  ) {
    return (
      <div
        className="product-icons-container"
        style={{
          backgroundImage: `url(${categoryIcon})`,
          backgroundSize: "contain",
        }}
      >
        <div className="inner-category-container">
          <div className="inner-header">{containerName}</div>

          <Link className="inner-more-product-button" to={fetchURL}>
            Περισσότερα
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="product-container">
      <Header sectionName="ΠΡΟΪΟΝΤΑ" />

      <div className="food-category-container">
        {createCategory(aleimata, "Αλλείματα")}
        {createCategory(
          apoxiramena,
          "Αποξηραμένα",
          "αποξηραμένοι-ξηροί-καρποί",
        )}
        {createCategory(flakes, "Δημητριακά", "βιολογικά")}
        {createCategory(bio, "Βιολογικά", "βιολογικά")}
        {createCategory(epoxiaka, "Εποχιακά")}
        {createCategory(ksiroiKarpoi, "Ξηροί Καρποί", "ξηροί-καρποί")}
        {createCategory(mix, "Μιξ", "ξηροί-καρποί")}
        {createCategory(mpaharika, "Μπαχαρικά")}
        {createCategory(rofimata, "Ροφήματα", "ροφήματα")}
        {createCategory(sokolates, "Σοκολάτες", "σοκολάτες-ζαχαρώδη")}
        {createCategory(superfoods, "Superfoods")}
        {createCategory(syntheseis, "Συνθέσεις Δώρων")}
      </div>
      <Footer />
    </main>
  );
}

export default ProductPage;
