import Footer from "../../../../core/footer/footer";
import Header from "../../../../core/header/header";
import type {
  CurrentChoiceProps,
  ProductObjects,
} from "../../../../shared/auth-type/core-types.tsx";
import useAuth from "../../../../shared/auth-type/useAuth.tsx";
import { CartButtonsManager, CalculatePrice } from "./general.tsx";
import { ShowPriceByChoice } from "./general.tsx";
import { useSearchParams, Link } from "react-router-dom";
import { chocolateCategory, specialChocoCategory } from "./PRODUCTS.tsx";

function ChocoCandyCategory({
  head1 = "Χεριοποίητες Σοκολάτες",
  head2 = "Special Choco",
}: CurrentChoiceProps) {
  const { quantityPrice, setQuantityPrice } = useAuth();
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category") ?? "hand-made-chocolates";

  let choosenCategory: ProductObjects[] = [];

  if (category === "hand-made-chocolates") {
    choosenCategory = chocolateCategory;
  } else if (category === "special-choco") {
    choosenCategory = specialChocoCategory;
  }

  function chocolatesAndCandies() {
    return (
      <>
        {head1 !== "" && (
          <Link className="head-buttons" to="?category=hand-made-chocolates">
            {head1}
          </Link>
        )}
        {head2 !== "" && (
          <Link className="head-buttons" to="?category=special-choco">
            {head2}
          </Link>
        )}
      </>
    );
  }

  return (
    <>
      <Header sectionName="ΣΟΚΟΛΑΤΕΣ ΖΑΧΑΡΩΔΗ" />
      <div className="header-choices-container">{chocolatesAndCandies()}</div>
      {<ShowPriceByChoice />}
      <div className="sub-category-products-container">
        {choosenCategory.map((subCategory, coordinates) => (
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

export default ChocoCandyCategory;
