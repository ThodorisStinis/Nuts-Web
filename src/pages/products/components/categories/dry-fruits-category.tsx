import Header from "../../../../core/header/header";
import Footer from "../../../../core/footer/footer";
import type {
  CurrentChoiceProps,
  ProductObjects,
} from "../../../../shared/auth-type/core-types.tsx";
import useAuth from "../../../../shared/auth-type/useAuth.tsx";
import { CartButtonsManager, CalculatePrice } from "./general.tsx";
import { ShowPriceByChoice } from "./general.tsx";
import { useSearchParams } from "react-router-dom";
import {
  OSMFruitsCategory,
  dryFruitsCategory,
  noSugarFruitsCategory,
} from "./PRODUCTS.tsx";

function DryFruitsCategory({
  head1 = "Αποξηραμένα Φρούτα Χωρίς Ζάχαρη",
  head2 = "Αποξηραμένα Φρούτα Με Ζάχαρη",
  head3 = "Ωσμωτικά Φρούτα Χωρίς Ζάχαρη",
}: CurrentChoiceProps) {
  const { quantityPrice, setQuantityPrice } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") ?? "fruits-without-sugar";

  let choosenCategory: ProductObjects[] = [];

  if (category === "fruits-without-sugar") {
    choosenCategory = noSugarFruitsCategory;
  } else if (category === "fruits") {
    choosenCategory = dryFruitsCategory;
  } else if (category === "osmotically-fruits") {
    choosenCategory = OSMFruitsCategory;
  }

  function dryFruits() {
    return (
      <>
        {head1 !== "" && (
          <button
            className="head-buttons"
            onClick={() =>
              setSearchParams({ category: "fruits-without-sugar" })
            }
          >
            {head1}
          </button>
        )}
        {head2 !== "" && (
          <button
            className="head-buttons"
            onClick={() => setSearchParams({ category: "fruits" })}
          >
            {head2}
          </button>
        )}
        {head3 !== "" && (
          <button
            className="head-buttons"
            onClick={() => setSearchParams({ category: "osmotically-fruits" })}
          >
            {head3}
          </button>
        )}
      </>
    );
  }

  return (
    <>
      <Header sectionName="ΑΠΟΞΗΡΑΜΕΝΑ ΦΡΟΥΤΑ" />
      <div className="header-choices-container">{dryFruits()}</div>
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

export default DryFruitsCategory;
