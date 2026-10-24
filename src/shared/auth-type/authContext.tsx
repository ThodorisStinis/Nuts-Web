import { createContext } from "react";
import type { AuthContextType } from "./authProvider";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export default AuthContext;
