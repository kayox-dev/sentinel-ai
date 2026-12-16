import { createContext, useContext } from "react";
export const VerificationAddress = createContext<{
  maskedEmail: string | null;
  setMaskedEmail: (address: string) => void;
}>({ maskedEmail: null, setMaskedEmail: () => {} });
export const useVerificationAddress = () => useContext(VerificationAddress);
