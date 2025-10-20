import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { FaRegClock } from "react-icons/fa6";
import { useAuth } from "@/context/borrower-context"
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "./ui/button";

export default function WaitingScreen() {
  const { user } = useAuth();
  const navigate = useNavigate();
  // console.log("User in WaitingScreen:", user);
  useEffect(() => {
    if (user && user.onboardingStatus !== "kyc_submitted") {
      // Redirect based on onboarding status
      if (user.onboardingStatus === "otp_verified") {
        navigate("/setupProfile");
      } else if (user.onboardingStatus === "profile_completed") {
        navigate("/uploadKYCDoc");
      } else if (user.onboardingStatus === "kyc_approved") {
        navigate("/");
      } else {
        navigate("/login");
      }
    }
  }, [user, navigate]);
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <Card className="w-full max-w-md text-center shadow-lg border border-gray-200">
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-gray-800">
            Verification Pending - Documents Submitted
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center space-y-4">
            {/* <Loader2 className="w-10 h-10 text-blue-500 animate-spin" /> */}
            <FaRegClock className="w-10 h-10 text-gray-500" />
            <p className="text-gray-600">
              Your documents have been submitted successfully.  
              Please wait while our admin reviews your submission.
            </p>
            <Button size={"lg"} className="bg-[var(--primary)] text-white" onClick={() => navigate("/login")}>Go to Login</Button>
            {/* <Alert className="">
              <AlertTitle></AlertTitle>
              <AlertDescription>
                
              </AlertDescription>
            </Alert> */}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
