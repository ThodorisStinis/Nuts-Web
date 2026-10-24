import Header from "../../core/header/header";
import Footer from "../../core/footer/footer";
import ShowProductList from "../../shared/components/product-list/showProductList";

function SearchPage() {
  function Search() {
    return;
  }

  return (
    <>
      <Header sectionName="ΑΝΑΖΗΤΗΣΗ" />
      <main className="search-main-container">
        <form onSubmit={Search} className="search-form-container">
          <input
            type="text"
            placeholder="search. . ."
            className="search-form-input"
          />
          <button type="submit" className="search-form-button">
            Αναζήτηση
          </button>
        </form>
        <div className="search-product-list-container">
          <ShowProductList />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default SearchPage;
