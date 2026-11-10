import { type Dispatch, type SetStateAction, useState } from "react";
import { biologicalCategory } from "./PRODUCTS";
import useAuth from "../../../../shared/auth-type/useAuth";

export function CartButtonsManager() {
  const [quantity, setQuantity] = useState<number>(1);

  function DecreaseQuantity() {
    if (quantity >= 2) {
      setQuantity((prev) => prev - 1);
    }
  }

  function AddQuantity() {
    setQuantity((prev) => prev + 1);
  }

  return (
    <div className="manage-product-buttons">
      <div className="quantity-container">
        <button className="quantity-button qbuttons" onClick={DecreaseQuantity}>
          -
        </button>
        <p className="quantity-outcome-paragraph">{quantity}</p>
        <button className="quantity-button qbuttons" onClick={AddQuantity}>
          +
        </button>
      </div>
      <div>
        <button className="add-cart-button qbuttons">🧺</button>
      </div>
    </div>
  );
}

export function CalculatePrice(
  name: string,
  perGr: number,
  initialPrice: number,
  setQuantityPrice: Dispatch<SetStateAction<Record<string, number>>>,
) {
  setQuantityPrice((prev) => ({
    ...prev,
    [name]: (perGr * initialPrice) / 1000,
  }));
}

export function ShowPriceByChoice() {
  const { setSortBy, sortBy } = useAuth();

  function ToLower() {
    const low = "low";
    setSortBy(low);
    const pricesToLower: number[] = [];
    biologicalCategory.map((product) => {
      pricesToLower.push(product.price);
    });
    pricesToLower.sort((a, b) => b - a);
    console.log("Μεγαλο -> Μικρο", pricesToLower, sortBy);
  }

  function ToHigher() {
    const high = "high";
    setSortBy(high);
    const pricesToHigher: number[] = [];

    biologicalCategory.map((product) => {
      pricesToHigher.push(product.price);
    });
    pricesToHigher.sort((a, b) => a - b);

    console.log("Μικρο -> Μεγαλο", pricesToHigher, sortBy);
  }
  return (
    <div className="sort-by-container">
      <select
        onChange={(e) => {
          if (e.target.value === "high") {
            ToHigher();
          } else if (e.target.value === "low") {
            ToLower();
          }
        }}
      >
        <option value="high">Τιμή: Χαμηλή</option>
        <option value="low">Τιμή: Υψηλή</option>
        <option value="old">Απο: Παλαιότερα</option>
        <option value="new">Απο: Νεότερα</option>
      </select>
    </div>
  );
}
