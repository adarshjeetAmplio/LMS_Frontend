import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon, ChevronDown } from "lucide-react";
import { useAuth } from "@/context/borrower-context";
import { setupProfile } from '@/common/api';
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const indianStates = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Delhi",
  "Puducherry",
];

// type LoginProps = {
//   contextEmail: string;
//   contextMobile: string;
// };

export default function SetupProfile() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    address: "",
    city: "",
  });

  const navigate = useNavigate();
  const { setUser, user, loading } = useAuth();
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [month, setMonth] = useState(new Date());
  const [selectedState, setSelectedState] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
      if (!loading && !user) {
        navigate("/login");
      }else{
        if(!loading && user?.onboardingStatus === "kyc_approved") {
          navigate("/");
        }
        else if(!loading )
          if(!loading && user?.onboardingStatus == "otp_verified"){
          navigate("/setupProfile");
        } else if(!loading &&  user?.onboardingStatus === "kyc_submitted"){
          navigate("/approvalPending");
        } else if(!loading &&  user?.onboardingStatus === "profile_completed"){
          // console.log("User onboarding status:", user?.onboardingStatus);
          navigate("/uploadKYCDoc");
        }
      }
  }, [loading, user])

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newYear = parseInt(e.target.value);
    const newDate = new Date(month);
    newDate.setFullYear(newYear);
    setMonth(newDate);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = "Enter a valid email";
    if (!date) newErrors.date = "Date of birth is required";
    if (!formData.address.trim()) newErrors.address = "Address is required";
    if (!formData.city.trim()) newErrors.city = "City is required";
    if (!selectedState) newErrors.state = "Please select a state";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    const dataToSubmit = {
      ...formData,
      dob: date ? format(date, "dd-MM-yyyy") : "",
      state: selectedState,
    };

    const profileData = await setupProfile(dataToSubmit);
    if(!profileData.success){
      return alert("Failed to setup profile. Please try again.");
    } 

    // console.log("Profile Data:", profileData);
    setUser(profileData.user);
    toast.success("Profile setup successful!");
    // console.log("This is onboarding status:", profileData.user);
    if(profileData.user.onboardingStatus === "profile_completed"){
      navigate('/uploadKYCDoc');
    }





    // console.log("Form Submitted:", dataToSubmit);

    // You can send `dataToSubmit` to backend here
    // Example: await fetch('/api/setup-profile', { method: 'POST', body: JSON.stringify(dataToSubmit) });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-lg rounded-xl bg-[#FCFCF9] p-12 border-2 border-[#EAEAEA]">
        <h1 className="text-2xl font-bold mb-2 text-center">Setup your profile</h1>
        <div className="mb-6 text-center text-sm text-[#858699]">
          <p>Keep your details up to date for faster loan approvals.</p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Full Name */}
          <div className="space-y-1 flex flex-col rounded-xl p-2 border bg-white">
            <Label className="text-xs" htmlFor="fullName">
              Full Name
            </Label>
            <Input
              id="fullName"
              type="text"
              placeholder="Enter Full Name"
              value={formData.fullName}
              onChange={handleChange}
              className="text-base border-none focus:ring-0 shadow-none"
            />
            {errors.fullName && (
              <p className="text-red-500 text-xs">{errors.fullName}</p>
            )}
          </div>

          {/* Email */}
          <div className="space-y-1 flex flex-col rounded-xl p-2 border bg-white">
            <Label className="text-xs" htmlFor="email">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
              className="text-base border-none focus:ring-0 shadow-none"
            />
            {errors.email && (
              <p className="text-red-500 text-xs">{errors.email}</p>
            )}
          </div>

          {/* DOB */}
          <div className="space-y-1 flex flex-col rounded-xl p-2 border bg-white">
            <Label className="text-xs" htmlFor="dob">
              Date of Birth
            </Label>
            <Popover>
              <PopoverTrigger asChild>
                <button
                  id="dob"
                  type="button"
                  className="flex items-center justify-between text-base w-full bg-transparent"
                >
                  {date ? (
                    <span>{format(date, "dd-MM-yyyy")}</span>
                  ) : (
                    <span className="text-gray-500">DD-MM-YY</span>
                  )}
                  <CalendarIcon className="h-4 w-4 opacity-70" />
                </button>
              </PopoverTrigger>

              <PopoverContent align="end" className="p-2 bg-white">
                <div className="flex justify-end mb-2">
                  <select
                    onChange={handleYearChange}
                    value={month.getFullYear()}
                    className="border rounded px-2 py-1 text-sm"
                  >
                    {Array.from({ length: 100 }, (_, i) => {
                      const year = new Date().getFullYear() - i;
                      return (
                        <option key={year} value={year}>
                          {year}
                        </option>
                      );
                    })}
                  </select>
                </div>

                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  month={month}
                  onMonthChange={setMonth}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            {errors.date && (
              <p className="text-red-500 text-xs">{errors.date}</p>
            )}
          </div>

          {/* Address */}
          <div className="space-y-1 flex flex-col rounded-xl p-2 border bg-white">
            <Label className="text-xs" htmlFor="address">
              Address
            </Label>
            <Input
              id="address"
              type="text"
              placeholder="Enter Address"
              value={formData.address}
              onChange={handleChange}
              className="text-base border-none focus:ring-0 shadow-none"
            />
            {errors.address && (
              <p className="text-red-500 text-xs">{errors.address}</p>
            )}
          </div>

          {/* City */}
          <div className="space-y-1 flex flex-col rounded-xl p-2 border bg-white">
            <Label className="text-xs" htmlFor="city">
              City
            </Label>
            <Input
              id="city"
              type="text"
              placeholder="Enter City"
              value={formData.city}
              onChange={handleChange}
              className="text-base border-none focus:ring-0 shadow-none"
            />
            {errors.city && (
              <p className="text-red-500 text-xs">{errors.city}</p>
            )}
          </div>

          {/* State */}
          <div className="relative space-y-1 flex flex-col rounded-xl p-2 border bg-white">
            <Label className="text-xs">State</Label>
            <div
              onClick={() => setIsOpen(!isOpen)}
              className="flex justify-between items-center cursor-pointer text-base"
            >
              <span className="text-[var(--primary)]">
                {selectedState || "Select State"}
              </span>
              <ChevronDown size={18} className="text-gray-500" />
            </div>

            {isOpen && (
              <div className="absolute top-full left-0 right-0 bg-white border mt-1 rounded-lg shadow-md max-h-48 overflow-y-auto z-10">
                {indianStates.map((state) => (
                  <div
                    key={state}
                    onClick={() => {
                      setSelectedState(state);
                      setIsOpen(false);
                    }}
                    className="px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
                  >
                    {state}
                  </div>
                ))}
              </div>
            )}
            {errors.state && (
              <p className="text-red-500 text-xs">{errors.state}</p>
            )}
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            size={"lg"}
            className="w-full bg-[#0E0E0C] py-2 text-white px-3 h-12 font-bold mt-2"
          >
            Submit
          </Button>
        </form>
      </div>
    </div>
  );
}
