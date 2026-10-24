import cocoa from "../../../../shared/photos/drinks/coffee-and-more/cacao.jpg";
import darkCocoa from "../../../../shared/photos/drinks/coffee-and-more/dark-cacao.jpg";
import greekCoffee from "../../../../shared/photos/drinks/coffee-and-more/ellinikos.jpg";
import filterCoffee from "../../../../shared/photos/drinks/coffee-and-more/filtrou.jpg";
import ktimaAlfaLeukoa from "../../../../shared/photos/drinks/alcohol/ktima-alfa-leuko.jpg";
import ntamaKoupa from "../../../../shared/photos/drinks/alcohol/ntama-koupa.jpg";
import paragkaKokkino from "../../../../shared/photos/drinks/alcohol/paragka-kokkino.jpg";
import rigaKoupa from "../../../../shared/photos/drinks/alcohol/riga-koupa.jpg";
import vivliaXwraRoze from "../../../../shared/photos/drinks/alcohol/vivlia-xwra-roze.jpg";
import Header from "../../../../core/header/header";
import Footer from "../../../../core/footer/footer";
import type { Dispatch, SetStateAction } from "react";
import { useState } from "react";
import type {
  CurrentChoiceProps,
  ProductObjects,
} from "../../../../shared/auth-type/core-types.tsx";

function DrinksCategory({
  head1 = "ΚΑΦΕΣ",
  head2 = "ΠΟΤΑ",
}: CurrentChoiceProps) {
  const [choosenCategory, setChoosenCategory] = useState<ProductObjects[]>([]);
  const [quantity, setQuantity] = useState(1);

  function drinks() {
    return (
      <>
        {head1 !== "" && (
          <button
            onClick={() =>
              ShowCurrentChoiceInformation(
                setChoosenCategory,
                {
                  image: cocoa,
                  name: "Κακάο ΙΟΝ",
                },
                {
                  image: darkCocoa,
                  name: "Σκούρο Κακάο ΙΟΝ",
                },
                {
                  image: greekCoffee,
                  name: "Ελληνικός καφές χύμα",
                },
                {
                  image: filterCoffee,
                  name: "Καφές Φίλτρου Decaf",
                },
              )
            }
          >
            {head1}
          </button>
        )}
        {head2 !== "" && (
          <button
            onClick={() =>
              ShowCurrentChoiceInformation(
                setChoosenCategory,
                {
                  image: ktimaAlfaLeukoa,
                  name: "Κτήμα Άλφα Λευκό",
                },
                {
                  image: ntamaKoupa,
                  name: "Ντάμα Κούπα",
                },
                {
                  image: paragkaKokkino,
                  name: "Παράγκα Κόκκινο",
                },
                {
                  image: rigaKoupa,
                  name: "Ρήγα Κούπα",
                },
                {
                  image: vivliaXwraRoze,
                  name: "Βιβλία Χώρα Ροζέ",
                },
              )
            }
          >
            {head2}
          </button>
        )}
      </>
    );
  }

  function ShowCurrentChoiceInformation(
    setChoosenCategory: Dispatch<SetStateAction<ProductObjects[]>>,
    ...products: ProductObjects[]
  ) {
    setChoosenCategory([...products]);
  }

  function addQuantity() {
    setQuantity((prev) => prev + 1);
  }

  function decreaseQuantity() {
    if (quantity >= 2) {
      setQuantity((prev) => prev - 1);
    }
  }

  return (
    <>
      <Header sectionName="ΡΟΦΗΜΑΤΑ" />
      <div className="header-choices-container">{drinks()}</div>
      <div className="sort-by-container">
        <select>
          <option value="high">Τιμή: Χαμηλή</option>
          <option value="low">Τιμή: Υψηλή</option>
          <option value="old">Απο: Παλαιότερα</option>
          <option value="new">Απο: Νεότερα</option>
        </select>
      </div>
      <div className="sub-category-products-container">
        {choosenCategory.map((subCategory, coordinates) => (
          <div key={coordinates} className="sub-category-container">
            <img src={subCategory.image} alt="picture..." />
            <p className="product-label">{subCategory.name}</p>
            <p className="product-starter-price-label">Τιμή Κιλού: 4,7€/kg </p>
            <p className="tag-price">price: Current</p>
            <select className="select-measurement">
              <option value="150">150 gr</option>
              <option value="250">250 gr</option>
              <option value="500">500 gr</option>
              <option value="1000">1000 gr</option>
            </select>
            <div className="manage-product-buttons">
              <div className="quantity-container">
                <button className="quantity-button" onClick={decreaseQuantity}>
                  -
                </button>
                <p className="quantity-outcome-paragraph">{quantity}</p>
                <button className="quantity-button" onClick={addQuantity}>
                  +
                </button>
              </div>
              <div>
                <button className="add-cart-button">🧺</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      <Footer />
    </>
  );
}

export default DrinksCategory;
