import Header from "../../core/header/header";
import ShowProductList from "../../shared/components/product-list/showProductList";
import storePhoto from "../../shared/photos/shops/store-photo.png";
import Footer from "../../core/footer/footer";

function CompanyPage() {
  function getUserInfo() {
    return;
  }

  return (
    <>
      <Header sectionName="ΕΤΑΙΡΙΑ" />
      <main className="company-container ">
        <div className="initial-form-container">
          <form onSubmit={getUserInfo} className="form-container">
            <input
              type="text"
              placeholder="Search..."
              className="company-form-input"
            />
            <button type="submit" className="company-form-button">
              🔍
            </button>
          </form>
        </div>

        <div className="main-company-container">
          <div>
            <img src={storePhoto} alt="store" className="storePhoto" />
          </div>
          <div className="company-products-container">
            <ShowProductList />
          </div>
        </div>
        <Footer />
      </main>
    </>
  );
}

export default CompanyPage;
