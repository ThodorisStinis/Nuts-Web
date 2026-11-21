import Footer from "../../../../core/footer/footer";
import Header from "../../../../core/header/header";
import type { CurrentChoiceProps } from "../../../../shared/auth-type/core-types.tsx";
import {
  CartButtonsManager,
  CalculatePrice,
  ShowPriceByChoice,
} from "./general.tsx";
import { Link } from "react-router-dom";
import useAuth from "../../../../shared/auth-type/useAuth.tsx";
import { biologicalCategory } from "./PRODUCTS.tsx";
import { useSearchParams } from "react-router-dom";
import { useEffect } from "react";

function BiologicalCategory({ head1 = "Δημητριακά" }: CurrentChoiceProps) {
  const { quantityPrice, setQuantityPrice, chosenCategory, setChosenCategory } =
    useAuth();

  const [searchParams] = useSearchParams();
  const categories = searchParams.getAll("category");
  const justFlakes = categories.includes("flakes");

  useEffect(() => {
    if (justFlakes) {
      setChosenCategory([...biologicalCategory]);
    }
  }, [justFlakes, setChosenCategory]);

  function flakes() {
    return (
      <>
        {head1 !== "" && (
          <Link className="head-buttons" to="?category=flakes">
            {head1}
          </Link>
        )}
      </>
    );
  }

  return (
    <>
      <Header sectionName="Δημητριακά" />
      <div className="header-choices-container">{flakes()}</div>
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
              <p>{subCategory.price.toFixed(2)}</p>
              <p>€/kg</p>
            </div>
            <p className="tag-price">
              {quantityPrice[subCategory.name] ?? subCategory.price.toFixed(2)}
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

export default BiologicalCategory;
