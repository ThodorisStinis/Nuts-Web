import Header from "../../../../core/header/header.tsx";
import Footer from "../../../../core/footer/footer.tsx";
import type {
  CurrentChoiceProps,
  ProductObjects,
} from "../../../../shared/auth-type/core-types.tsx";
import useAuth from "../../../../shared/auth-type/useAuth.tsx";
import {
  CartButtonsManager,
  CalculatePrice,
  ShowPriceByChoice,
} from "./general.tsx";
import { useSearchParams, Link } from "react-router-dom";
import {
  rawNutsCategory,
  roastedNutsCategory,
  caramelizedNutsCategory,
  mixNutsCategory,
} from "./PRODUCTS.tsx";

function NutsCategory({
  head1 = "Ωμοί Ξηροί Καρποί",
  head2 = "Ψημένοι Ξηροί Καρποί",
  head3 = "Καραμελωμένοι Ξηροί Καρποί",
  head4 = "Μιξ Ξηρών Καρπών",
}: CurrentChoiceProps) {
  const { quantityPrice, setQuantityPrice } = useAuth();
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category") ?? "raw-nuts";
  let choosenCategory: ProductObjects[] = [];

  if (category === "raw-nuts") {
    choosenCategory = rawNutsCategory;
  } else if (category === "roasted-nuts") {
    choosenCategory = roastedNutsCategory;
  } else if (category === "caramelized-nuts") {
    choosenCategory = caramelizedNutsCategory;
  } else if (category === "mix-nuts") {
    choosenCategory = mixNutsCategory;
  }

  function nuts() {
    return (
      <>
        {head1 !== "" && (
          <Link className="head-buttons" to="?category=raw-nuts">
            {head1}
          </Link>
        )}

        {head2 !== "" && (
          <Link className="head-buttons" to="?category=roasted-nuts">
            {head2}
          </Link>
        )}

        {head3 !== "" && (
          <Link className="head-buttons" to="?category=caramelized-nuts">
            {head3}
          </Link>
        )}

        {head4 !== "" && (
          <Link className="head-buttons" to="?category=mix-nuts">
            {head4}
          </Link>
        )}
      </>
    );
  }

  return (
    <>
      <Header sectionName="Ξηροί Καρποί" />
      <div className="header-choices-container">{nuts()}</div>
      <ShowPriceByChoice />
      <div className="sub-category-products-container">
        {choosenCategory.map((subCategory) => (
          <div key={subCategory.name} className="sub-category-container">
            <Link
              to={`/products/${encodeURIComponent(subCategory.category)}/${encodeURIComponent(subCategory.name)}`}
            >
              <img src={subCategory.image} alt={subCategory.name} />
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

export default NutsCategory;
