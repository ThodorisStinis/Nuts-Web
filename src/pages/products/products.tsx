import Header from "../../core/header/header";
import Footer from "../../core/footer/footer";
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

function ProductPage() {
  function createCategory(categoryIcon: string, containerName: string) {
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

          <button className="inner-more-product-button">Περισσότερα</button>
        </div>
      </div>
    );
  }

  return (
    <main className="product-container">
      <Header sectionName="ΠΡΟΪΟΝΤΑ" />

      <div className="food-category-container">
        {createCategory(aleimata, "Αλλείματα")}
        {createCategory(apoxiramena, "Αποξηραμένα")}
        {createCategory(flakes, "Δημητριακά")}
        {createCategory(bio, "Βιολογικά")}
        {createCategory(epoxiaka, "Εποχιακά")}
        {createCategory(ksiroiKarpoi, "Ξηροί Καρποί")}
        {createCategory(mix, "Μιξ")}
        {createCategory(mpaharika, "Μπαχαρικά")}
        {createCategory(rofimata, "Ροφήματα")}
        {createCategory(sokolates, "Σοκολάτες")}
        {createCategory(superfoods, "Superfoods")}
        {createCategory(syntheseis, "Συνθέσεις Δώρων")}
      </div>
      <Footer />
    </main>
  );
}

export default ProductPage;
