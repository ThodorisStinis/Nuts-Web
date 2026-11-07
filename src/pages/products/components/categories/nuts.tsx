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
import { useSearchParams } from "react-router-dom";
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
  const [searchParams, setSearchParams] = useSearchParams();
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
          <button
            className="head-buttons"
            onClick={() => {
              setSearchParams({ category: "raw-nuts" });
            }}
          >
            {head1}
          </button>
        )}

        {head2 !== "" && (
          <button
            className="head-buttons"
            onClick={() => {
              setSearchParams({ category: "roasted-nuts" });
            }}
          >
            {head2}
          </button>
        )}

        {head3 !== "" && (
          <button
            className="head-buttons"
            onClick={() => {
              setSearchParams({ category: "caramelized-nuts" });
            }}
          >
            {head3}
          </button>
        )}

        {head4 !== "" && (
          <button
            className="head-buttons"
            onClick={() => {
              setSearchParams({ category: "mix-nuts" });
            }}
          >
            {head4}
          </button>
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
            <img src={subCategory.image} alt={subCategory.name} />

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

export default NutsCategory;
