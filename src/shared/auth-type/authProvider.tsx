import { useState } from "react";
import type { Dispatch, SetStateAction, ReactNode } from "react";
import AuthContext from "./authContext";

type UserChoice = "login" | "create-account" | "recovery";

export type AuthContextType = {
  userChoice: UserChoice;
  setUserChoice: Dispatch<SetStateAction<UserChoice>>;
  categoryChoice: string;
  setCategoryChoice: Dispatch<SetStateAction<string>>;
  headerChoice: string;
  setHeaderChoice: Dispatch<SetStateAction<string>>;
  quantityPrice: Record<string, number>;
  setQuantityPrice: Dispatch<SetStateAction<Record<string, number>>>;
  quantity: number;
  setQuantity: Dispatch<SetStateAction<number>>;
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [userChoice, setUserChoice] = useState<UserChoice>("login");
  const [categoryChoice, setCategoryChoice] = useState<string>("");
  const [headerChoice, setHeaderChoice] = useState<string>("");
  const [quantityPrice, setQuantityPrice] = useState<Record<string, number>>(
    {},
  );
  const [quantity, setQuantity] = useState(1);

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
        quantity,
        setQuantity,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
