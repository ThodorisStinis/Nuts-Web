import cornFlakes from "../../../../shared/photos/flakes/corn-flakes.jpg";
import honeyRings from "../../../../shared/photos/flakes/daxtilidia-meliou.jpg";
import buckwheat from "../../../../shared/photos/flakes/fagopiros.jpg";
import corn from "../../../../shared/photos/flakes/kalampoki.jpg";
import oats from "../../../../shared/photos/flakes/nifades-brwmis.jpg";
import ryeFlakes from "../../../../shared/photos/flakes/nifades-sikalis.jpg";
import oatFlakes from "../../../../shared/photos/flakes/pitouro-brwmis.jpg";
import Footer from "../../../../core/footer/footer";
import Header from "../../../../core/header/header";
import type { Dispatch, SetStateAction } from "react";
import { useState } from "react";
import type {
  CurrentChoiceProps,
  ProductObjects,
} from "../../../../shared/auth-type/core-types.tsx";

function BiologicalCategory({
  head1 = "Χεριοποίητες Σοκολάτες",
}: CurrentChoiceProps) {
  const [choosenCategory, setChoosenCategory] = useState<ProductObjects[]>([]);
  const [quantity, setQuantity] = useState(1);

  function flakes() {
    return (
      <>
        {head1 !== "" && (
          <button
            onClick={() =>
              ShowCurrentChoiceInformation(
                setChoosenCategory,
                {
                  image: cornFlakes,
                  name: "Corn Flakes",
                },
                {
                  image: honeyRings,
                  name: "Δαχτυλίδια Μελιού",
                },
                {
                  image: buckwheat,
                  name: "Φαγόπυρος",
                },
                {
                  image: corn,
                  name: "Καλαμπόκι Σπυρί",
                },
                {
                  image: oats,
                  name: "Νιφάδες Βρώμης",
                },
                {
                  image: ryeFlakes,
                  name: "Νιφάδες Σίκαλης",
                },
                {
                  image: oatFlakes,
                  name: "Πίτουρο Βρώμης",
                },
              )
            }
          >
            {head1}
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
      <Header sectionName="Ωμοί Ξηροί Καρποί" />
      <div className="header-choices-container">{flakes()}</div>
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

export default BiologicalCategory;
