// src/pages/Login.tsx
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { signup } from "@/common/api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";
// import { set } from "date-fns";

const countries = [
  { name: "India", code: "IN", phone: "+91", flag: "🇮🇳" },
  { name: "Afghanistan", code: "AF", phone: "+93", flag: "🇦🇫" },
  { name: "Albania", code: "AL", phone: "+355", flag: "🇦🇱" },
  { name: "Algeria", code: "DZ", phone: "+213", flag: "🇩🇿" },
  { name: "Andorra", code: "AD", phone: "+376", flag: "🇦🇩" },
  { name: "Angola", code: "AO", phone: "+244", flag: "🇦🇴" },
  { name: "Antigua and Barbuda", code: "AG", phone: "+1-268", flag: "🇦🇬" },
  { name: "Argentina", code: "AR", phone: "+54", flag: "🇦🇷" },
  { name: "Armenia", code: "AM", phone: "+374", flag: "🇦🇲" },
  { name: "Australia", code: "AU", phone: "+61", flag: "🇦🇺" },
  { name: "Austria", code: "AT", phone: "+43", flag: "🇦🇹" },
  { name: "Azerbaijan", code: "AZ", phone: "+994", flag: "🇦🇿" },
  { name: "Bahamas", code: "BS", phone: "+1-242", flag: "🇧🇸" },
  { name: "Bahrain", code: "BH", phone: "+973", flag: "🇧🇭" },
  { name: "Bangladesh", code: "BD", phone: "+880", flag: "🇧🇩" },
  { name: "Barbados", code: "BB", phone: "+1-246", flag: "🇧🇧" },
  { name: "Belarus", code: "BY", phone: "+375", flag: "🇧🇾" },
  { name: "Belgium", code: "BE", phone: "+32", flag: "🇧🇪" },
  { name: "Belize", code: "BZ", phone: "+501", flag: "🇧🇿" },
  { name: "Benin", code: "BJ", phone: "+229", flag: "🇧🇯" },
  { name: "Bhutan", code: "BT", phone: "+975", flag: "🇧🇹" },
  { name: "Bolivia", code: "BO", phone: "+591", flag: "🇧🇴" },
  { name: "Bosnia and Herzegovina", code: "BA", phone: "+387", flag: "🇧🇦" },
  { name: "Botswana", code: "BW", phone: "+267", flag: "🇧🇼" },
  { name: "Brazil", code: "BR", phone: "+55", flag: "🇧🇷" },
  { name: "Brunei Darussalam", code: "BN", phone: "+673", flag: "🇧🇳" },
  { name: "Bulgaria", code: "BG", phone: "+359", flag: "🇧🇬" },
  { name: "Burkina Faso", code: "BF", phone: "+226", flag: "🇧🇫" },
  { name: "Burundi", code: "BI", phone: "+257", flag: "🇧🇮" },
  { name: "Cabo Verde", code: "CV", phone: "+238", flag: "🇨🇻" },
  { name: "Cambodia", code: "KH", phone: "+855", flag: "🇰🇭" },
  { name: "Cameroon", code: "CM", phone: "+237", flag: "🇨🇲" },
  { name: "Canada", code: "CA", phone: "+1", flag: "🇨🇦" },
  { name: "Central African Republic", code: "CF", phone: "+236", flag: "🇨🇫" },
  { name: "Chad", code: "TD", phone: "+235", flag: "🇹🇩" },
  { name: "Chile", code: "CL", phone: "+56", flag: "🇨🇱" },
  { name: "China", code: "CN", phone: "+86", flag: "🇨🇳" },
  { name: "Colombia", code: "CO", phone: "+57", flag: "🇨🇴" },
  { name: "Comoros", code: "KM", phone: "+269", flag: "🇰🇲" },
  { name: "Congo (Congo-Brazzaville)", code: "CG", phone: "+242", flag: "🇨🇬" },
  {
    name: "Congo (Democratic Republic of the)",
    code: "CD",
    phone: "+243",
    flag: "🇨🇩",
  },
  { name: "Costa Rica", code: "CR", phone: "+506", flag: "🇨🇷" },
  { name: "Croatia", code: "HR", phone: "+385", flag: "🇭🇷" },
  { name: "Cuba", code: "CU", phone: "+53", flag: "🇨🇺" },
  { name: "Cyprus", code: "CY", phone: "+357", flag: "🇨🇾" },
  { name: "Czechia (Czech Republic)", code: "CZ", phone: "+420", flag: "🇨🇿" },
  { name: "Denmark", code: "DK", phone: "+45", flag: "🇩🇰" },
  { name: "Djibouti", code: "DJ", phone: "+253", flag: "🇩🇯" },
  { name: "Dominica", code: "DM", phone: "+1-767", flag: "🇩🇲" },
  { name: "Dominican Republic", code: "DO", phone: "+1-809", flag: "🇩🇴" },
  { name: "Ecuador", code: "EC", phone: "+593", flag: "🇪🇨" },
  { name: "Egypt", code: "EG", phone: "+20", flag: "🇪🇬" },
  { name: "El Salvador", code: "SV", phone: "+503", flag: "🇸🇻" },
  { name: "Equatorial Guinea", code: "GQ", phone: "+240", flag: "🇬🇶" },
  { name: "Eritrea", code: "ER", phone: "+291", flag: "🇪🇷" },
  { name: "Estonia", code: "EE", phone: "+372", flag: "🇪🇪" },
  { name: "Eswatini fmr. Swaziland", code: "SZ", phone: "+268", flag: "🇸🇿" },
  { name: "Ethiopia", code: "ET", phone: "+251", flag: "🇪🇹" },
  { name: "Fiji", code: "FJ", phone: "+679", flag: "🇫🇯" },
  { name: "Finland", code: "FI", phone: "+358", flag: "🇫🇮" },
  { name: "France", code: "FR", phone: "+33", flag: "🇫🇷" },
  { name: "Gabon", code: "GA", phone: "+241", flag: "🇬🇦" },
  { name: "Gambia", code: "GM", phone: "+220", flag: "🇬🇲" },
  { name: "Georgia", code: "GE", phone: "+995", flag: "🇬🇪" },
  { name: "Germany", code: "DE", phone: "+49", flag: "🇩🇪" },
  { name: "Ghana", code: "GH", phone: "+233", flag: "🇬🇭" },
  { name: "Greece", code: "GR", phone: "+30", flag: "🇬🇷" },
  { name: "Grenada", code: "GD", phone: "+1-473", flag: "🇬🇩" },
  { name: "Guatemala", code: "GT", phone: "+502", flag: "🇬🇹" },
  { name: "Guinea", code: "GN", phone: "+224", flag: "🇬🇳" },
  { name: "Guinea-Bissau", code: "GW", phone: "+245", flag: "🇬🇼" },
  { name: "Guyana", code: "GY", phone: "+592", flag: "🇬🇾" },
  { name: "Haiti", code: "HT", phone: "+509", flag: "🇭🇹" },
  { name: "Honduras", code: "HN", phone: "+504", flag: "🇭🇳" },
  { name: "Hungary", code: "HU", phone: "+36", flag: "🇭🇺" },
  { name: "Iceland", code: "IS", phone: "+354", flag: "🇮🇸" },
  { name: "Indonesia", code: "ID", phone: "+62", flag: "🇮🇩" },
  { name: "Iran", code: "IR", phone: "+98", flag: "🇮🇷" },
  { name: "Iraq", code: "IQ", phone: "+964", flag: "🇮🇶" },
  { name: "Ireland", code: "IE", phone: "+353", flag: "🇮🇪" },
  { name: "Israel", code: "IL", phone: "+972", flag: "🇮🇱" },
  { name: "Italy", code: "IT", phone: "+39", flag: "🇮🇹" },
];

export default function Signup({setContextMobile}:{setContextMobile:React.Dispatch<React.SetStateAction<string>>}) {
  //   const [email, setEmail] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(countries[0]); // Default to India
  const [mobileNumber, setMobileNumber] = useState("");
  const [refralCode, setRefralCode] = useState("");
  const [open, setOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const navigate = useNavigate();

  // const validateData = () => {
  //   const newErrors: Record<string, string> = {};
  //   if (!mobileNumber.trim() || isNaN(Number(mobileNumber))) {
  //     newErrors.mobileError = "Mobile is required and enter correct number.";
  //   }
  //   if (refralCode && (refralCode.length < 6 || refralCode.length > 6) ) {
  //     newErrors.refralCodeError = "Please enter 6 digit refral code.";
  //   }
  //   setErrors(newErrors);
  //   return Object.keys(newErrors).length === 0;
  // };
  const validateData = () => {
  const newErrors: Record<string, string> = {};

  // ✅ Validate mobile number
  if (!mobileNumber.trim()) {
    newErrors.mobileError = "Mobile number is required.";
  } else if (!/^\d{10}$/.test(mobileNumber)) {
    newErrors.mobileError = "Please enter a valid 10-digit mobile number.";
  }

  // ✅ Validate referral code (optional but must be 6 digits if present)
  if (refralCode.trim() && refralCode.length !== 6) {
  newErrors.refralCodeError = "Referral code must be exactly 6 characters.";
}


  setErrors(newErrors);
  return Object.keys(newErrors).length === 0;
};


  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    // console.log("Login with mobile number:", mobileNumber);
    // console.log("Login with referral code:", refralCode);
    if(validateData()){
      const signupResponse = await signup({ mobile: mobileNumber, referralCode: refralCode });
      setContextMobile(mobileNumber);
      // console.log("Signup Response:", signupResponse);
      if(signupResponse && signupResponse.success){
        toast.success(signupResponse.message || "Signup successful! Please check your phone for OTP.");
        navigate('/otpForm');
      } else {
        toast.error(signupResponse.message || "Signup failed. Please try again.");
      }
    }
  };


  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-md rounded-2xl bg-[#FAFAFA] p-12 ">
        <form onSubmit={handleLogin} className="space-y-4 p-0 m-0">
          <div className="space-y-2 flex flex-col rounded-xl p-2 border border-[#D8DEE4]">
            <Label
              className="text-xs text-[#858699] p-0 m-0"
              htmlFor="phone-input"
            >
              Phone
            </Label>
            <div className="flex items-center gap-2">
              {/* Country Selector */}
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    role="combobox"
                    aria-expanded={open}
                    className="w-auto justify-between h-auto p-1 text-sm border-none shadow-none focus-visible:ring-0"
                  >
                    <span className="flex items-center  text-[#858699]">
                      {selectedCountry.flag} {selectedCountry.phone}
                    </span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[200px] p-0 bg-white">
                  <Command>
                    <CommandInput placeholder="Search country..." />
                    <CommandList>
                      <CommandEmpty>No country found.</CommandEmpty>
                      <CommandGroup>
                        {countries.map((country) => (
                          <CommandItem
                            key={country.code}
                            value={country.name}
                            onSelect={() => {
                              setSelectedCountry(country);
                              setOpen(false);
                            }}
                            className="flex items-center"
                          >
                            {country.flag} {country.name} ({country.phone})
                            <Check
                              className={cn(
                                "ml-auto h-4 w-4",
                                selectedCountry.code === country.code
                                  ? "opacity-100"
                                  : "opacity-0"
                              )}
                            />
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>

              {/* Mobile Number Input */}
              <Input
                id="phone-input"
                type="tel"
                placeholder="9876543210"
                value={mobileNumber}
                onChange={(e) => setMobileNumber(e.target.value)}
                className="flex-grow text-base border-none focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none shadow-none p-0 m-0 text-[#858699]"
              />
            </div>
              {errors.mobileError && (
                  <p className="text-red-500 text-xs mt-1">{errors.mobileError}</p>
                )}
          </div>
          <div className="space-y-2 flex flex-col rounded-xl p-2 border border-[#D8DEE4] text-[#858699]">
            <Label
              className="text-xs text-[#858699] p-0 m-0"
              htmlFor="refralCode"
            >
              Referral Code (Optional)
            </Label>

            <Input
              className="text-base border-none focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none shadow-none p-0 m-0 text-[#858699] text-[16px]"
              id="refralCode"
              type="text"
              value={refralCode}
              onChange={(e) => setRefralCode(e.target.value)}
              placeholder="ENTER YOUR CODE"
            />
            {errors.refralCodeError && (
              <p className="text-red-500 text-xs mt-1">{errors.refralCodeError}</p>
            )}
          </div>

          <p className="text-center text-[#858699] text-sm">
            By clicking continue , you agree to our &nbsp;
            <a href="#" className="underline font-bold">
              Terms & Conditions
            </a>
            &nbsp;and &nbsp;
            <a href="#" className="underline font-bold">
              Privacy Policy
            </a>
          </p>

          <Button
            type="submit"
            className="bg-[var(--primary)] w-full text-white hover:bg-gray-900 px-3 h-12 font-bold cursor-pointer"
            size={"lg"}
          >
            Continue
          </Button>
        </form>
        <div className="text-center mt-4 text-sm">
          <p>
            Already have an account,&nbsp;
            <a href="/login" className="underline font-bold">
              Log-In Instead
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
