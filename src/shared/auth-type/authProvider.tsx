import { useState } from "react";
import type { Dispatch, SetStateAction, ReactNode } from "react";
import AuthContext from "./authContext";
import type { ProductObjects } from "./core-types";

type UserChoice = "login" | "create-account" | "recovery";
type SortChoice = "high" | "low" | "old" | "new";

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
  sortBy: SortChoice;
  setSortBy: Dispatch<SetStateAction<SortChoice>>;
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [userChoice, setUserChoice] = useState<UserChoice>("login");
  const [categoryChoice, setCategoryChoice] = useState<string>("");
  const [headerChoice, setHeaderChoice] = useState<string>("");
  const [quantityPrice, setQuantityPrice] = useState<Record<string, number>>(
    {},
  );
  const [quantity, setQuantity] = useState(1);
  const [sortBy, setSortBy] = useState<SortChoice>("low");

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
        sortBy,
        setSortBy,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
