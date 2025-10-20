import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
  DialogDescription,
} from "@/components/ui/dialog";
import { X } from "lucide-react";
import React, { useRef } from "react";
// import { otpVerification } from "../common/api";
import { useAuth } from "@/context/borrower-context";
import toast from "react-hot-toast";
// import { useEmailOrPhone } from "@/context/payload";
type LoginProps = {
  contextIdentifier: string;
};

export function OtpForm({ contextIdentifier }: LoginProps) {
  const otpInputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const [isOpen, setIsOpen] = React.useState<boolean>(false);
  // const { contextEmail, contextMobile } = useEmailOrPhone();
  const { verifyOTP } = useAuth();
  // console.log("Email from context:", contextEmail);
  // console.log("Mobile from context:", contextMobile);
  const handleOtpInputChange = (
    index: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { value } = e.target;
    if (value.length === 1 && index < otpInputsRef.current.length - 1) {
      otpInputsRef.current[index + 1]?.focus();
    }
  };

  console.log(contextIdentifier);

  const verify_otp = async () => {
    const otp = otpInputsRef.current.map((input) => input?.value).join("");
    // console.log("Entered OTP:", otp);

    if (otp.length === 6) {
      // alert(`Verifying OTP: ${otp}`);

      const data = await verifyOTP(otp, contextIdentifier);
      console.log(data);
      // if(!data){
      //   toast.error("Wrong One Time Password")
      // }
      

      // console.log("Verification response:", verificationData);
    } else {
      alert("Please enter a 6-digit OTP.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4">
      <div className="w-full max-w-md text-center">
        <h2 className="text-xl font-bold tracking-tight text-gray-900">
          VERIFY OTP
        </h2>
        <p className="mt-2 text-sm text-gray-700">
          We have sent an OTP to <span className="font-bold">{contextIdentifier}</span>
        </p>

        <div className="mt-8 flex justify-center space-x-2">
          {[...Array(6)].map((_, index) => (
            <Input
              key={index}
              type="text"
              maxLength={1}
              className="h-14 w-12 text-center text-lg font-bold"
              ref={(el) => {otpInputsRef.current[index] = el}}
              onChange={(e) => handleOtpInputChange(index, e)}
            />
          ))}
        </div>

        <p className="mt-8 text-sm text-gray-700">
          Expect OTP in <span className="font-bold">28 seconds</span>
        </p>

        <p className="mt-8 text-sm text-gray-700">
          Issue with OTP?{" "}
          <span
            onClick={() => setIsOpen(true)}
            className="font-semibold text-gray-900 underline"
          >
            Change registered number
          </span>
        </p>

        <Button
          className="mt-8 h-12 w-full max-w-xs bg-[var(--primary)] text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2"
          onClick={verify_otp}
          size="lg"
        >
          Verify OTP
        </Button>
      </div>

      {isOpen && (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogContent className="w-[90%] max-w-sm rounded-xl border-none bg-white p-6 shadow-lg">
            <DialogHeader className="relative text-center">
              <DialogClose className="absolute -right-2 -top-2 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                <X className="h-4 w-4 text-gray-500" />
                <span className="sr-only">Close</span>
              </DialogClose>

              <DialogTitle className="text-lg font-bold text-gray-900">
                Enter Mobile Number
              </DialogTitle>

              {/* ✅ Added to fix accessibility warning */}
              <DialogDescription className="text-sm text-gray-600">
                Please enter your new mobile number to receive a fresh OTP.
              </DialogDescription>
            </DialogHeader>

            <div className="mt-6">
              <Input
                id="phone-number"
                type="tel"
                placeholder="+91 12200899933"
                className="h-12 rounded-lg border border-gray-300 px-3 text-base text-gray-700 placeholder:text-gray-500 focus-visible:ring-transparent focus-visible:ring-offset-0"
                style={{
                  paddingLeft: "70px",
                  backgroundImage: `url('https://hatscripts.github.io/circle-flags/flags/in.svg')`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "12px center",
                  backgroundSize: "24px 16px",
                }}
              />
            </div>

            <Button size={"lg"} className="mt-8 h-12 w-full bg-[var(--primary)] text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2">
              Save & Send OTP
            </Button>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
