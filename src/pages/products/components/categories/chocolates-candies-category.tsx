import karioka from "../../../../shared/photos/chocolates-candies/handMake-choco/karioka.jpg";
import martsipanOrange from "../../../../shared/photos/chocolates-candies/handMake-choco/martsipan-portokali.jpg";
import monako from "../../../../shared/photos/chocolates-candies/handMake-choco/monako.jpg";
import mpola from "../../../../shared/photos/chocolates-candies/handMake-choco/mpola.jpg";
import potonta from "../../../../shared/photos/chocolates-candies/handMake-choco/potonta.jpg";
import almondCinnamon from "../../../../shared/photos/chocolates-candies/special-choco/amigdalo-kanela.jpg";
import cranberryWhiteChoco from "../../../../shared/photos/chocolates-candies/special-choco/cranberry-leuki.jpg";
import strawberryWhiteChoco from "../../../../shared/photos/chocolates-candies/special-choco/fraoula-leuki.jpg";
import nutsPekan from "../../../../shared/photos/chocolates-candies/special-choco/karidi-pekan.jpg";
import Footer from "../../../../core/footer/footer";
import Header from "../../../../core/header/header";
import type { Dispatch, SetStateAction } from "react";
import { useState } from "react";
import type {
  CurrentChoiceProps,
  ProductObjects,
} from "../../../../shared/auth-type/core-types.tsx";

function ChocolatesCandiesCategory({
  head1 = "Χεριοποίητες Σοκολάτες",
  head2 = "Special Choco",
}: CurrentChoiceProps) {
  const [choosenCategory, setChoosenCategory] = useState<ProductObjects[]>([]);
  const [quantity, setQuantity] = useState(1);

  function chocolatesAndCandies() {
    return (
      <>
        {head1 !== "" && (
          <button
            onClick={() =>
              ShowCurrentChoiceInformation(
                setChoosenCategory,
                {
                  image: karioka,
                  name: "Καριοκάκι",
                },
                {
                  image: martsipanOrange,
                  name: "Μαρτσιπάν Πορτοκάλι",
                },
                {
                  image: monako,
                  name: "Monako",
                },
                {
                  image: mpola,
                  name: "Μπόλα",
                },
                {
                  image: potonta,
                  name: "Potonta",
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
                  image: almondCinnamon,
                  name: "Αμύγδαλο με Κανέλα & Σοκολάτα",
                },
                {
                  image: cranberryWhiteChoco,
                  name: "Creanberries με Γιαούρτι & Λευκή Σοκολάτα",
                },
                {
                  image: strawberryWhiteChoco,
                  name: "Φράουλα με Γιαούρτι & Λευκή Σοκολάτα",
                },
                {
                  image: nutsPekan,
                  name: "Καρύδια Πεκάν με Κακάο & Σοκολάτα Υγείας",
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
      <Header sectionName="ΣΟΚΟΛΑΤΕΣ ΖΑΧΑΡΩΔΗ" />
      <div className="header-choices-container">{chocolatesAndCandies()}</div>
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

export default ChocolatesCandiesCategory;
