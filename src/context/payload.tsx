import { createContext, useContext, useState } from "react";

type EmailOrPhoneContextType = {
  contextEmail: string;
  setContextEmail: React.Dispatch<React.SetStateAction<string>>;
  contextMobile: string;
  setContextMobile: React.Dispatch<React.SetStateAction<string>>;
  contextIdentifier: string;
  setContextIdentifier: React.Dispatch<React.SetStateAction<string>>;
};

const emailOrPhonePayload = createContext<EmailOrPhoneContextType | undefined>(undefined);

export const PayloadProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [contextEmail, setContextEmail] = useState("");
  const [contextMobile, setContextMobile] = useState("");
  const [contextIdentifier, setContextIdentifier] = useState("");

  return (
    <emailOrPhonePayload.Provider value={{ contextEmail,setContextEmail, contextMobile, setContextMobile, contextIdentifier, setContextIdentifier }}>
      {children}
    </emailOrPhonePayload.Provider>
  );
};

export const useEmailOrPhone = () => {
  const context = useContext(emailOrPhonePayload);
  if (!context) {
    throw new Error("useEmailOrPhone must be used within a PayloadProvider");
  }
  return context;
};
