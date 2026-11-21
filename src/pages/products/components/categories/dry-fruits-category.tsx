import Header from "../../../../core/header/header";
import Footer from "../../../../core/footer/footer";
import type { CurrentChoiceProps } from "../../../../shared/auth-type/core-types.tsx";
import useAuth from "../../../../shared/auth-type/useAuth.tsx";
import { CartButtonsManager, CalculatePrice } from "./general.tsx";
import { ShowPriceByChoice } from "./general.tsx";
import { useSearchParams, Link } from "react-router-dom";
import {
  OSMFruitsCategory,
  dryFruitsCategory,
  noSugarFruitsCategory,
} from "./PRODUCTS.tsx";
import { useEffect } from "react";

function DryFruitsCategory({
  head1 = "Αποξηραμένα Φρούτα Χωρίς Ζάχαρη",
  head2 = "Αποξηραμένα Φρούτα Με Ζάχαρη",
  head3 = "Ωσμωτικά Φρούτα Χωρίς Ζάχαρη",
}: CurrentChoiceProps) {
  const { quantityPrice, setQuantityPrice, setChosenCategory, chosenCategory } =
    useAuth();

  const [searchParams] = useSearchParams();
  const categories = searchParams.getAll("category");
  const noSugar = categories.includes("fruits-without-sugar");
  const fruits = categories.includes("fruits");
  const osmotically = categories.includes("osmotically-fruits");

  useEffect(() => {
    if (noSugar && fruits && osmotically) {
      setChosenCategory([
        ...noSugarFruitsCategory,
        ...dryFruitsCategory,
        ...OSMFruitsCategory,
      ]);
    } else if (noSugar) {
      setChosenCategory([...noSugarFruitsCategory]);
    } else if (fruits) {
      setChosenCategory([...dryFruitsCategory]);
    } else if (osmotically) {
      setChosenCategory([...OSMFruitsCategory]);
    } else {
      setChosenCategory([
        ...noSugarFruitsCategory,
        ...dryFruitsCategory,
        ...OSMFruitsCategory,
      ]);
    }
  }, [noSugar, fruits, osmotically, setChosenCategory]);

  function dryFruits() {
    return (
      <>
        {head1 !== "" && (
          <Link className="head-buttons" to="?category=fruits-without-sugar">
            {head1}
          </Link>
        )}
        {head2 !== "" && (
          <Link className="head-buttons" to="?category=fruits">
            {head2}
          </Link>
        )}
        {head3 !== "" && (
          <Link className="head-buttons" to="?category=osmotically-fruits">
            {head3}
          </Link>
        )}
      </>
    );
  }

  return (
    <>
      <Header sectionName="ΑΠΟΞΗΡΑΜΕΝΑ ΦΡΟΥΤΑ" />
      <div className="header-choices-container">{dryFruits()}</div>
      <div className="sort-by-container">
        {ShowPriceByChoice(setChosenCategory)}
      </div>
      <div className="sub-category-products-container">
        {chosenCategory.map((subCategory, coordinates) => (
          <div key={coordinates} className="sub-category-container">
            <Link
              to={`/products/${encodeURIComponent(subCategory.category)}/${encodeURIComponent(subCategory.name)}`}
            >
              <img src={subCategory.image} alt="picture..." />
            </Link>
            <p className="product-label">{subCategory.name}</p>
            <div className="product-starter-price-label">
              <p>Τιμή:</p>
              <p>{subCategory.price.toFixed(2)} €/kg</p>
              <p>€/kg</p>
            </div>
            <p className="tag-price">
              {(quantityPrice[subCategory.name] ?? subCategory.price).toFixed(
                2,
              )}
              <span> €</span>
            </p>
            <select
              className="select-measurement"
              defaultValue={1000}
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
            <CartButtonsManager
              name={subCategory.name}
              price={subCategory.price}
              productQuantity={1}
            />
          </div>
        ))}
      </div>
      <Footer />
    </>
  );
}

export default DryFruitsCategory;
