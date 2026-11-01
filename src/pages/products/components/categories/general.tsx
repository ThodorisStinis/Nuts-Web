import { type ProductObjects } from "../../../../shared/auth-type/core-types";
import type { Dispatch, SetStateAction } from "react";
import useAuth from "../../../../shared/auth-type/useAuth";

export function ShowCurrentChoiceInformation(
  setChoosenCategory: Dispatch<SetStateAction<ProductObjects[]>>,
  ...products: ProductObjects[]
) {
  setChoosenCategory([...products]);
}

export function AddQuantity() {
  const { setQuantity } = useAuth();

  setQuantity((prev) => prev + 1);
}

export function DecreaseQuantity() {
  const { quantity, setQuantity } = useAuth();

  if (quantity >= 2) {
    setQuantity((prev) => prev - 1);
  }
}

export function CartButtonsManager() {
  const { quantity } = useAuth();

  return (
    <div className="manage-product-buttons">
      <div className="quantity-container">
        <button className="quantity-button" onClick={DecreaseQuantity}>
          -
        </button>
        <p className="quantity-outcome-paragraph">{quantity}</p>
        <button className="quantity-button" onClick={AddQuantity}>
          +
        </button>
      </div>
      <div>
        <button className="add-cart-button">🧺</button>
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
  return (
    <div className="sort-by-container">
      <select>
        <option value="high">Τιμή: Χαμηλή</option>
        <option value="low">Τιμή: Υψηλή</option>
        <option value="old">Απο: Παλαιότερα</option>
        <option value="new">Απο: Νεότερα</option>
      </select>
    </div>
  );
}
