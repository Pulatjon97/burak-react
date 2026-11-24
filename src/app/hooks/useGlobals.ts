// Provides access to shared app values such as the signed-in member.
import { createContext, useContext } from "react"; // React Context primitives.
import { Member } from "../../lib/types/member"; // Member type definition.

interface GlobalInterface {
  authMember: Member | null; // Current authenticated member profile or null if anonymous.
  setAuthMember: (member: Member | null) => void; // State updater to set or clear authenticated member.
}

// Global authentication and session context object.
export const GlobalContext = createContext<GlobalInterface | undefined>(
  undefined,
);

// Custom hook to consume the global context with safety check.
export const useGlobals = () => {
  const context = useContext(GlobalContext); // Subscribes to GlobalContext value.
  if (context === undefined)
    throw new Error("useGlobals must be used within a ContextProvider"); // Guards against usage outside provider.
  return context; // Returns authMember and setAuthMember updater.
};
