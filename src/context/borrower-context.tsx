import React, { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

/* ----------------------- KYC Interface ----------------------- */
export interface IKyc {
  aadhaarUrl?: string;
  panUrl?: string;
  status?: "pending" | "approved" | "rejected" | "not_submitted";
  approvedAt?: Date;
  rejectedReason?: string;
}

/* ----------------------- Profile Interface ----------------------- */
export interface IProfile {
  name?: string;
  city?: string;
  state?: string;
  address?: string;
  dob?: string;
}

/* ----------------------- User Interface ----------------------- */
export interface IUser {
  _id: string;
  mobile: string;
  referralCode?: string;
  email?: string;
  otp?: string;
  isOtpVerified: boolean;
  otpExpiresAt?: Date | null;
  profile?: IProfile;
  kyc?: IKyc;
  onboardingStatus:
    | "otp_verified"
    | "profile_completed"
    | "kyc_submitted"
    | "kyc_approved";
  role: "user" | "admin";
  createdAt: Date;
  updatedAt: Date;
}

/* ----------------------- Auth Context Type ----------------------- */
interface AuthContextType {
  user: IUser | null;
  loading: boolean;
  verifyOTP: (otp: string, contextIdentifier:string) => Promise<void>;
  logout: () => Promise<void>;
  setUser: React.Dispatch<React.SetStateAction<IUser | null>>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const node_url = import.meta.env.VITE_NODE_URL || "http://localhost:5000";

/* ----------------------- AuthProvider ----------------------- */
export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<IUser | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const verifyOTP = async (otp: string, contextIdentifier: string) => {
    try {
      const res = await fetch(`${node_url}/borrower/verify-otp`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: contextIdentifier, otp}),
        credentials: "include",
      });

      // if (!res.ok) throw new Error("OTP verification failed");

      const data = await res.json();
      // console.log("Verified OTP Response:", data);
      setUser(data.user);
      console.log(data);
      if(data.user.role === "admin") navigate("/adminDashboard");
      else if (data.user.onboardingStatus === "otp_verified") navigate("/setupProfile");
      else if (data.user.onboardingStatus === "profile_completed") navigate("/uploadKYCDoc");
      else if (data.user.onboardingStatus === "kyc_submitted") navigate("/approvalPending");
      else if (data.user.onboardingStatus === "kyc_approved") navigate("/");
      else navigate("/login");
    } catch (err) {
      console.error(err);
    }
  };

  // const logout = async () => {
  //   const logoutData = await fetch(`${node_url}/borrower/logout`, {
  //     method: "POST",
  //     credentials: "include",
  //   });
  //   console.log(logoutData);
  //   setUser(null);
  //   navigate("/login");
  // };
const logout = async () => {
  try {
    const response = await fetch(`${node_url}/borrower/logout`, {
      method: "POST",
      credentials: "include", // ensures cookies/session are sent
    });

    if (!response.ok) {
      throw new Error("Logout failed");
    }

    // Optional: you can await response.json() if your API returns a message
    // const data = await response.json();
    // console.log(data);

    // Clear user context / state
    setUser(null);
    console.log(response)

    // Redirect to login
    navigate("/login");
  } catch (error) {
    console.error("Logout error:", error);
  }
};

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch(`${node_url}/borrower/me`, {
          method: "GET",
          credentials: "include",
        });

        if (res.ok) {
          const data = await res.json();
          console.log("Fetched User:", data);
          setUser(data.user);
        }
      } catch (err) {
        console.error("Auth check failed", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, verifyOTP, logout, loading, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

/* ----------------------- useAuth Hook ----------------------- */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
