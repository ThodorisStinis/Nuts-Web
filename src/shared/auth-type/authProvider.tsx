import { useState } from "react";
import type { Dispatch, SetStateAction, ReactNode } from "react";
import AuthContext from "./authContext";
import type { ProductObjects } from "./core-types";

type UserChoice = "login" | "create-account" | "recovery";

export type Cart = {
  name: string;
  price: number;
  productQuantity: number;
}[];

export type cartQuantityType = {
  product: string;
  pieces: number;
};

export type AuthContextType = {
  userChoice: UserChoice;
  setUserChoice: Dispatch<SetStateAction<UserChoice>>;
  categoryChoice: string;
  setCategoryChoice: Dispatch<SetStateAction<string>>;
  headerChoice: string;
  setHeaderChoice: Dispatch<SetStateAction<string>>;
  quantityPrice: Record<string, number>;
  setQuantityPrice: Dispatch<SetStateAction<Record<string, number>>>;
  productQuantity: number;
  setProductQuantity: Dispatch<SetStateAction<number>>;
  cart: Cart;
  setCart: Dispatch<SetStateAction<Cart>>;
  cartQuantity: cartQuantityType;
  setCartQuantity: Dispatch<SetStateAction<cartQuantityType>>;
  chosenCategory: ProductObjects[];
  setChosenCategory: Dispatch<SetStateAction<ProductObjects[]>>;
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [userChoice, setUserChoice] = useState<UserChoice>("login");
  const [categoryChoice, setCategoryChoice] = useState<string>("");
  const [headerChoice, setHeaderChoice] = useState<string>("");
  const [quantityPrice, setQuantityPrice] = useState<Record<string, number>>(
    {},
  );
  const [productQuantity, setProductQuantity] = useState(1);
  const [cart, setCart] = useState<Cart>([]);
  const [cartQuantity, setCartQuantity] = useState<cartQuantityType>({
    product: "",
    pieces: 0,
  });
  const [chosenCategory, setChosenCategory] = useState<ProductObjects[]>([]);

  return (
    <AuthContext.Provider
      value={{
        userChoice,
        setUserChoice,
        categoryChoice,
        setCategoryChoice,
        headerChoice,
        setHeaderChoice,
        quantityPrice,
        setQuantityPrice,
        productQuantity,
        setProductQuantity,
        cart,
        setCart,
        cartQuantity,
        setCartQuantity,
        chosenCategory,
        setChosenCategory,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
