// Loads and shares the signed-in member across the app.
import React, { ReactNode, useState } from "react"; // React types and state hook.
import Cookies from "universal-cookie"; // Cookie parsing library to check session tokens.
import { Member } from "../../lib/types/member"; // Typed Member interface.
import { GlobalContext } from "../hooks/useGlobals"; // Context instance for global auth state.

const ContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const cookies = new Cookies(); // Reads client browser cookies.
  if (!cookies.get("accessToken")) localStorage.removeItem("memberData"); // Clears cached profile if session token expired or absent.

  // Initializes user state from localStorage if a valid session exists.
  const [authMember, setAuthMember] = useState<Member | null>(
    localStorage.getItem("memberData")
      ? JSON.parse(localStorage.getItem("memberData") as string)
      : null,
  );

  console.log("=== verify ==="); // Debug verification log during provider lifecycle.

  return (
    // Supplies current member and setter to all nested tree components.
    <GlobalContext.Provider value={{ authMember, setAuthMember }}>
      {children}
    </GlobalContext.Provider>
  );
};

export default ContextProvider; // Exports ContextProvider component.
