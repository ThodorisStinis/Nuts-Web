import { type Dispatch, type SetStateAction, useState } from "react";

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
