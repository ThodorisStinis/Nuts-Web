import cornFlakes from "../../../../shared/photos/flakes/corn-flakes.jpg";
import honeyRings from "../../../../shared/photos/flakes/daxtilidia-meliou.jpg";
import buckwheat from "../../../../shared/photos/flakes/fagopiros.jpg";
import corn from "../../../../shared/photos/flakes/kalampoki.jpg";
import oats from "../../../../shared/photos/flakes/nifades-brwmis.jpg";
import ryeFlakes from "../../../../shared/photos/flakes/nifades-sikalis.jpg";
import oatFlakes from "../../../../shared/photos/flakes/pitouro-brwmis.jpg";
import Footer from "../../../../core/footer/footer";
import Header from "../../../../core/header/header";
import { useState } from "react";
import type {
  CurrentChoiceProps,
  ProductObjects,
} from "../../../../shared/auth-type/core-types.tsx";
import useAuth from "../../../../shared/auth-type/useAuth.tsx";
import {
  ShowCurrentChoiceInformation,
  CartButtonsManager,
  CalculatePrice,
} from "./general.tsx";
import { ShowPriceByChoice } from "./general.tsx";

function BiologicalCategory({ head1 = "Δημητριακά" }: CurrentChoiceProps) {
  const { quantityPrice, setQuantityPrice } = useAuth();
  const [choosenCategory, setChoosenCategory] = useState<ProductObjects[]>([]);

  function flakes() {
    return (
      <>
        {head1 !== "" && (
          <button
            className="head-buttons"
            onClick={() =>
              ShowCurrentChoiceInformation(
                setChoosenCategory,
                {
                  image: cornFlakes,
                  name: "Corn Flakes",
                  price: 4,
                },
                {
                  image: honeyRings,
                  name: "Δαχτυλίδια Μελιού",
                  price: 7,
                },
                {
                  image: buckwheat,
                  name: "Φαγόπυρος",
                  price: 3,
                },
                {
                  image: corn,
                  name: "Καλαμπόκι Σπυρί",
                  price: 8,
                },
                {
                  image: oats,
                  name: "Νιφάδες Βρώμης",
                  price: 3,
                },
                {
                  image: ryeFlakes,
                  name: "Νιφάδες Σίκαλης",
                  price: 9,
                },
                {
                  image: oatFlakes,
                  name: "Πίτουρο Βρώμης",
                  price: 6,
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

  return (
    <>
      <Header sectionName="Δημητριακά" />
      <div className="header-choices-container">{flakes()}</div>
      {<ShowPriceByChoice />}
      <div className="sub-category-products-container">
        {choosenCategory.map((subCategory, coordinates) => (
          <div key={coordinates} className="sub-category-container">
            <img src={subCategory.image} alt="picture..." />
            <p className="product-label">{subCategory.name}</p>
            <div className="product-starter-price-label">
              <p>Τιμή:</p>
              <p>{subCategory.price}</p>
              <p>€/kg</p>
            </div>
            <p className="tag-price">
              {quantityPrice[subCategory.name] ?? subCategory.price.toFixed(2)}
            </p>
            <select
              className="select-measurement"
              onChange={(e) =>
                CalculatePrice(
                  subCategory.name,
                  Number(e.target.value),
                  subCategory.price,
                  setQuantityPrice,
                )
              }
            >
              <option value={150}>150 gr</option>
              <option value={250}>250 gr</option>
              <option value={500}>500 gr</option>
              <option value={1000}>1000 gr</option>
            </select>
            <CartButtonsManager />
          </div>
        ))}
      </div>
      <Footer />
    </>
  );
}

export default BiologicalCategory;
