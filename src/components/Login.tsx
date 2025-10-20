// src/pages/Login.tsx
import { useState, type Dispatch, type SetStateAction } from "react";
import { useNavigate } from "react-router-dom";
// import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import { FaGoogle } from "react-icons/fa";
import { login } from "../common/api";
import toast from "react-hot-toast";


type LoginProps = {
  setContextIdentifier: Dispatch<SetStateAction<string>>;
};

export default function Login({ setContextIdentifier }: LoginProps) {
  const navigate = useNavigate();
  const [loginIdentifier, setLoginIdentifier] = useState("");
  const isEmail = (input: string) => /\S+@\S+\.\S+/.test(input);
  const isPhone = (input: string) => /^[0-9]{10,15}$/.test(input); // basic phone validation
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateData = () => {
  const newErrors: Record<string, string> = {};

  // ✅ Validate mobile number
  if (!loginIdentifier.trim()) {
    newErrors.loginIdentifierError = "Mobile or Email is required.";
  } else if (!/^\d{10}$/.test(loginIdentifier)) {
    newErrors.loginIdentifierError = "Please enter a valid 10-digit mobile number.";
  }

  // ✅ Validate referral code (optional but must be 6 digits if present)


  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};


  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (validateData()){

    

    // let payload: { email?: string; mobile?: string } = {};
    
    
    
    if (!isEmail(loginIdentifier) && !isPhone(loginIdentifier)) {
      return toast.error("Invalid Email or Phone Number")
    }
    
    setContextIdentifier(loginIdentifier);
    // console.log("Payload to send:", payload);

    const otpResponse = await login(loginIdentifier);
    // console.log("OTP Response:", otpResponse);
    if (otpResponse.success) {
      toast.success("OTP sent successfully!");
      // Navigate to OTP form page using react-router so App state persists
      navigate('/otpForm');
    } else {
      toast.error(otpResponse.message || "Failed to send OTP. Please try again.");
    }
    } 

  };
  // const handleLogin = async (e: React.FormEvent) => {
  //   e.preventDefault();

  //   if (!loginIdentifier) return alert("Please enter email or phone");

  //   // let payload: { email?: string; mobile?: string } = {};
    
    
    
  //   if (!isEmail(loginIdentifier) && !isPhone(loginIdentifier)) {
  //     return toast.error("Invalid Email or Phone Number")
  //   }
    
  //   setContextIdentifier(loginIdentifier);
  //   // console.log("Payload to send:", payload);

  //   const otpResponse = await login(loginIdentifier);
  //   // console.log("OTP Response:", otpResponse);
  //   if (otpResponse.success) {
  //     toast.success("OTP sent successfully!");
  //     // Navigate to OTP form page using react-router so App state persists
  //     navigate('/otpForm');
  //   } else {
  //     toast.error(otpResponse.message || "Failed to send OTP. Please try again.");
  //   }

  //   // send to backend
  //   // fetch("/api/login", {
  //   //   method: "POST",
  //   //   headers: { "Content-Type": "application/json" },
  //   //   body: JSON.stringify(payload),
  //   // })
  //   //   .then((res) => res.json())
  //   //   .then((data) => console.log(data))
  //   //   .catch((err) => console.error(err));
  // };


  const handleGoogleLogin = () => {
    console.log("Google login clicked");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-md rounded-2xl bg-[#FAFAFA] p-12 ">
        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-2 flex flex-col rounded-xl p-2 border border-black">
            <Label className="text-xs text-[#858699] p-0 m-0" htmlFor="email">
              Email/Phone
            </Label>

            <Input
              className="text-base border-none focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none shadow-none p-0 m-0 text-[#0E0E0C] text-[16px]"
              id="email"
              type="text"
              placeholder="you@example.com"
              value={loginIdentifier}
              onChange={(e) => setLoginIdentifier(e.target.value)}
            />
            {errors.loginIdentifierError && (
              <p className="text-red-500 text-xs mt-1">{errors.loginIdentifierError}</p>
            )}
          </div>

          <p className="text-xs text-[#858699]">
            By clicking continue, you agree to our{" "}
            <a href="#" className="underline font-bold">
              Terms & Conditions
            </a>{" "}
            and{" "}
            <a href="#" className="underline font-bold">
              Privacy Policy
            </a>
            .
          </p>

          <Button
            type="submit"
            size={"lg"}
            className="w-full bg-[var(--primary)] text-white hover:bg-gray-900 px-3 h-12 font-bold"
          >
            Continue
          </Button>
        </form>

        <div className="my-6 flex items-center gap-2">
          <Separator className="flex-1 border-t border-[#EAEAEA]" />
          <span className="text-sm text-gray-400 font-bold">or</span>
          <Separator className="flex-1 border-t border-[#EAEAEA]" />
        </div>

        <Button
          variant="outline"
          size={"lg"}
          className="flex w-full items-center justify-center gap-2 px-3 h-12 font-base"
          onClick={handleGoogleLogin}
        >
          <FaGoogle size={24} className="text-black" />
          Continue with Google
        </Button>
        <div className="text-center mt-4 text-sm">
          <p>Don't Have Account? <a href="/signup" className="underline font-bold">Sign-Up Instead</a></p>
        </div>
      </div>
      {/* <input type="text" name="text" id="" value="Adarsh" className="focus:border-none focus:outline-none"/> */}
    </div>
  );
}
