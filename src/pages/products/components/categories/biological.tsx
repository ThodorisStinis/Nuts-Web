import Footer from "../../../../core/footer/footer";
import Header from "../../../../core/header/header";
import type {
  CurrentChoiceProps,
  ProductObjects,
} from "../../../../shared/auth-type/core-types.tsx";
import { CartButtonsManager, CalculatePrice } from "./general.tsx";
import { ShowPriceByChoice } from "./general.tsx";
import { Link, useSearchParams } from "react-router-dom";
import { biologicalCategory } from "./PRODUCTS.tsx";
import useAuth from "../../../../shared/auth-type/useAuth.tsx";
import { useEffect } from "react";

function BiologicalCategory({ head1 = "Δημητριακά" }: CurrentChoiceProps) {
  const { quantityPrice, setQuantityPrice, sortBy } = useAuth();
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category") ?? "flakes";
  const listForSort: ProductObjects[] = [];

  let choosenCategory: ProductObjects[] = [];

  if (category === "flakes") {
    choosenCategory = biologicalCategory;
  }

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

  useEffect(() => {
    function HowToShow() {
      biologicalCategory.map((product) => listForSort.push(product));
      listForSort.sort((a, b) => a.price - b.price);
      console.log(listForSort);
    }

    HowToShow();
  });

  return (
    <>
      <Header sectionName="Δημητριακά" />

      <div className="header-choices-container">{flakes()}</div>
      {<ShowPriceByChoice />}
      <div className="sub-category-products-container">
        {!sortBy ? (
          choosenCategory.map((subCategory, coordinates) => (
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
                {quantityPrice[subCategory.name] ??
                  subCategory.price.toFixed(2)}
                <span> €</span>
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
          ))
        ) : (
          <>
            {listForSort.map((subCategory, coordinates) => (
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
                  {(
                    quantityPrice[subCategory.name] ?? subCategory.price
                  ).toFixed(2)}
                  <span> €</span>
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
          </>
        )}
      </div>
      <Footer />
    </>
  );
}

export default BiologicalCategory;
