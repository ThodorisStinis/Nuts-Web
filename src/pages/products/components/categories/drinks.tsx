import Header from "../../../../core/header/header";
import Footer from "../../../../core/footer/footer";
import type { CurrentChoiceProps } from "../../../../shared/auth-type/core-types.tsx";
import useAuth from "../../../../shared/auth-type/useAuth.tsx";
import { CartButtonsManager, CalculatePrice } from "./general.tsx";
import { useSearchParams, Link } from "react-router-dom";
import { winesCategory, drinksCategory } from "./PRODUCTS.tsx";
import { ShowPriceByChoice } from "./general.tsx";
import { useEffect } from "react";

function DrinksCategory({
  head1 = "Καφές",
  head2 = "Ποτά",
}: CurrentChoiceProps) {
  const { quantityPrice, setQuantityPrice, setChosenCategory, chosenCategory } =
    useAuth();

  const [searchParams] = useSearchParams();
  const categories = searchParams.getAll("category");
  const wines = categories.includes("wines");
  const coffee = categories.includes("coffee");

  useEffect(() => {
    if (wines && coffee) {
      setChosenCategory([...winesCategory, ...drinksCategory]);
    } else if (coffee) {
      setChosenCategory([...drinksCategory]);
    } else if (wines) {
      setChosenCategory([...winesCategory]);
    } else {
      setChosenCategory([...winesCategory, ...drinksCategory]);
    }
  }, [coffee, wines, setChosenCategory]);

  function drinks() {
    return (
      <>
        {head1 !== "" && (
          <Link className="head-buttons" to="?category=coffee">
            {head1}
          </Link>
        )}
        {head2 !== "" && (
          <Link className="head-buttons" to="?category=wines">
            {head2}
          </Link>
        )}
      </>
    );
  }

  return (
    <>
      <Header sectionName="ΡΟΦΗΜΑΤΑ" />
      <div className="header-choices-container">{drinks()}</div>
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

export default DrinksCategory;
