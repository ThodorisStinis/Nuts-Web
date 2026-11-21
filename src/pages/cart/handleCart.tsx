import type { Dispatch, SetStateAction } from "react";
import type { Cart } from "../../shared/auth-type/authProvider";
import type { cartQuantityType } from "../../shared/auth-type/authProvider";

export type valueTypes = {
  name: string;
  price: number;
  productQuantity: number;
};

function HandleCart(
  setCart: Dispatch<SetStateAction<Cart>>,
  setCartQuantity: Dispatch<SetStateAction<cartQuantityType>>,
  { name, price, productQuantity }: valueTypes,
) {
  setCartQuantity((prev) => ({ ...prev, pieces: prev.pieces + 1 }));
  setCart((prev) => {
    if (prev.some((product) => product.name === name)) {
      return prev.map((product) => {
        if (product.name === name) {
          return {
            ...product,
            quantity: product.productQuantity + productQuantity,
          };
        }

        return product;
      });
    } else {
      return [
        ...prev,
        {
          name: name,
          price: price,
          productQuantity: productQuantity,
        },
      ];
    }
  });
}

export default HandleCart;
