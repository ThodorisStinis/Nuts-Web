import Header from "../../core/header/header";
import Footer from "../../core/footer/footer";
import { useParams } from "react-router-dom";
import { allProducts } from "./components/categories/PRODUCTS";
import { CartButtonsManager } from "./components/categories/general";
import { CalculatePrice } from "./components/categories/general";
import useAuth from "../../shared/auth-type/useAuth";
import ShowProductList from "../../shared/components/product-list/showProductList";

function ShowMoreInfoAboutProducts() {
  const { category, productName } = useParams();
  const { quantityPrice, setQuantityPrice } = useAuth();

  const selectedProduct = allProducts.find(
    (product) => product.category === category && product.name === productName,
  );

  if (!selectedProduct) {
    return <h1>Το προϊόν δεν βρέθηκε</h1>;
  }

  return (
    <>
      <Header sectionName="Πληροφορίες" />
      <main className="main-product-container">
        <div className="image-container">
          <img
            src={selectedProduct!.image}
            alt={selectedProduct!.name}
            className="product-image"
          />
        </div>
        <div className="more-info-container">
          <h1 className="header-info">{selectedProduct!.name}</h1>
          <div className="about-price">
            <p className="price-kg">
              Τιμή Κιλού: {selectedProduct!.price.toFixed(2)} €/kg
            </p>
            <p>
              <span className="current-price">
                {(
                  quantityPrice[selectedProduct.name] ?? selectedProduct.price
                ).toFixed(2)}
              </span>
              <span> € με Φ.Π.Α</span>
            </p>
          </div>
          <select
            className="select-measurement"
            onChange={(e) =>
              CalculatePrice(
                selectedProduct!.name,
                Number(e.target.value),
                selectedProduct!.price,
                setQuantityPrice,
              )
            }
          >
            <option value={150}>150 gr</option>
            <option value={250}>250 gr</option>
            <option value={500}>500 gr</option>
            <option value={1000}>1000 gr</option>
          </select>
          <CartButtonsManager
            name={selectedProduct.name}
            price={selectedProduct.price}
            productQuantity={1}
          />
          <div className="contact-container">
            <p>Τηλεφωνικές Παραγγελείες:</p>
            <p>(+30) 2310 766 269</p>
          </div>
        </div>
        <div className="show-product-list">
          <ShowProductList />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default ShowMoreInfoAboutProducts;
