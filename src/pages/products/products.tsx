import apoxiramena from "../../shared/photos/category-icons/apoxiramena.jpg";
import bio from "../../shared/photos/category-icons/bio.jpg";
import flakes from "../../shared/photos/category-icons/flakes-bars.jpg";
import ksiroiKarpoi from "../../shared/photos/category-icons/ksiroi_karpoi.jpg";
import rofimata from "../../shared/photos/category-icons/rofimata.jpg";
import sokolates from "../../shared/photos/category-icons/sokolates-zaharodi.jpg";
import Header from "../../core/header/header";
import Footer from "../../core/footer/footer";
import { Link } from "react-router-dom";

function ProductPage() {
  function createCategory(
    categoryIcon: string,
    containerName: string,
    fetchURL: string,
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
        {createCategory(apoxiramena, "Αποξηραμένα", "dry-fruits")}
        {createCategory(flakes, "Δημητριακά", "biological")}
        {createCategory(bio, "Βιολογικά", "biological")}
        {createCategory(ksiroiKarpoi, "Ξηροί Καρποί", "nuts")}
        {createCategory(rofimata, "Ροφήματα", "drinks")}
        {createCategory(sokolates, "Σοκολάτες", "chocolates")}
      </div>
      <Footer />
    </main>
  );
}

export default ProductPage;
