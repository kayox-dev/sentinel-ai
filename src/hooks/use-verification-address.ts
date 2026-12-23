import { createContext, useContext } from "react";
export const VerificationAddress = createContext<{
  email: string | null;
  setEmail: (address: string) => void;
}>({ email: null, setEmail: () => {} });
export const useVerificationAddress = () => useContext(VerificationAddress);
