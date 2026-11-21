import { type Dispatch, type SetStateAction, useState } from "react";
import HandleCart from "../../../cart/handleCart";
import useAuth from "../../../../shared/auth-type/useAuth";
import type { valueTypes } from "../../../cart/handleCart";
import type { ProductObjects } from "../../../../shared/auth-type/core-types";

export function CartButtonsManager({
  name,
  price,
  productQuantity,
}: valueTypes) {
  const [quantity, setQuantity] = useState<number>(1);
  const { setCart, setCartQuantity } = useAuth();

  function DecreaseQuantity() {
    if (quantity >= 2) {
      setQuantity((prev) => prev - 1);
      setCartQuantity((prev) => ({ ...prev, pieces: prev.pieces - 1 }));
    }
  }

  function AddQuantity() {
    setQuantity((prev) => prev + 1);
    setCartQuantity((prev) => ({ ...prev, pieces: prev.pieces + 1 }));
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
        <button
          className="add-cart-button qbuttons"
          onClick={() =>
            HandleCart(setCart, setCartQuantity, {
              name: name,
              price: price,
              productQuantity: productQuantity,
            })
          }
        >
          🧺
        </button>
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

export function ShowByChoice(
  choice: string,
  setChosenCategory: Dispatch<SetStateAction<ProductObjects[]>>,
) {
  if (choice === "low") {
    setChosenCategory((prev) =>
      [...prev].sort((p1, p2) => p1.price - p2.price),
    );
  } else if (choice === "high") {
    setChosenCategory((prev) =>
      [...prev].sort((p1, p2) => p2.price - p1.price),
    );
  } else if (choice === "old") {
    setChosenCategory((prev) => [...prev].sort((p1, p2) => p1.id - p2.id));
  } else if (choice === "new") {
    setChosenCategory((prev) => [...prev].sort((p1, p2) => p2.id - p1.id));
  } else if (choice === "") {
    setChosenCategory((prev) => [...prev].sort((p1, p2) => p2.id - p1.id));
  }
}

export function ShowPriceByChoice(
  setChosenCategory: Dispatch<SetStateAction<ProductObjects[]>>,
) {
  const [changeChoice, setChangeChoice] = useState<string>("new");
  console.log(changeChoice);

  return (
    <>
      <select
        value={changeChoice}
        onChange={(e) => {
          setChangeChoice(e.target.value);
          ShowByChoice(e.target.value, setChosenCategory);
        }}
      >
        <option value="low">Τιμή: Χαμηλή</option>
        <option value="high">Τιμή: Υψηλή</option>
        <option value="old">Απο: Παλαιότερα</option>
        <option value="new">Απο: Νεότερα</option>
      </select>
    </>
  );
}
