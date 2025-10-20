// // components/LoanForm.tsx
// "use client";

// import { useState } from "react";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Label } from "@/components/ui/label";
// import { ChevronDown } from "lucide-react";
// import {
//   Select,
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// import Sidebar from "@/components/Sidebar";
// import { cn } from "@/lib/utils";

// const repaymentTerm = [
//   "6",
//   "12",
//   "18",
//   "24",
//   "36",
//   "48"
// ]

// const typeOfLoan = [
//   {type: "Personal Loan", rate:"15"},
//   {type: "Home Loan", rate:"8"},
//   {type: "Gold Loan", rate:"12"},
//   {type: "Vehicle Loan", rate:"10"},
// ]

// export default function ApplyLoan() {

//   const [loanAmount, setLoanAmount] = useState("");
//   const [purpose, setPurpose] = useState({type:"", rate:""});
//   const [repayment, setRepayment] = useState("");

//   const [isOpen, setIsOpen] = useState(false);
//   const [isLoanTypeOpen, setIsLoanTypeOpen] = useState(false);
//   const [isStepOne, setIsStepOne] = useState(true);
//   const [errors, setErrors] = useState<Record<string, string>>({});

//   const [formData, setFormData] = useState({
//     loanAmount: "",
//     repaymentTerm: "",
//     purpose: "",
//     interestRate: "",
//   });


//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     console.log(formData);
//     // Navigate to Step 2 or trigger further actions
//   };

//   return (
//     <div className="w-full mx-auto flex">
//       {/* Step Indicator */}
//       <Sidebar />

//       <div className="flex-grow p-6 bg-white">
//         {/* Header */}
//         <div className="flex justify-between items-center">
//           <div className="flex flex-col">
//             <h1 className="text-2xl font-bold mb-2">Hi Divyanshu</h1>
//             <p>Welcome back, here’s your loan overview</p>
//           </div>
//           <div className="p-1 rounded-[150px] flex items-center space-x-2 min-w-[200px] bg-[#F9FAFB]">
//             <h1 className="rounded-full text-white bg-black p-2 m-[2px]">DG</h1>
//             <p>Divanshu Garg</p>
//           </div>
//         </div>

//         <div className="flex flex-col h-24 w-full mt-2">
//           <div className="flex w-1/2 ml-8">
//             <div className="flex flex-col">
//               <div className={cn("w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-sm mr-[-2px] z-10",
      
//               )}>
//                 1
//               </div>
//               <div className="flex flex-col flex-nowrap">
//                 <h3 className="font-bold text-lg">Step 1</h3>
//                 <p>Loan Details</p>
//               </div>
//             </div>
//             <div className={cn("h-[1px] flex-1 border border-gray-200 mt-4 ml-[-58px] z-0",
//               isStepOne? "" :"border border-black",
//             )
//             }></div>
//             <div className="flex flex-col">
//               <div className={cn("w-8 h-8 rounded-full bg-white text- border border-black flex items-center justify-center text-sm mr-[-2px] z-10",
//                 isStepOne?"":"bg-black text-white"
//               )}>
//                 2
//               </div>
//               <div>
//                 <h3 className="font-bold text-lg">Step 2</h3>
//                 <p>Review & Submit</p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Form */}

//         { isStepOne ? 
//         (
//         <form onSubmit={handleSubmit} className="space-y-6 w-full">
//           {/* Loan Amount */}
//           <div className="flex space-x-8 w-full">
//             <div className="space-y-2 flex flex-col rounded-xl p-2 border border-black w-1/2">
//               <Label className="text-xs text-[#858699] p-0 m-0" htmlFor="loan">
//                 Loan Amount (Rs.)
//               </Label>

//               <Input
//                 className="text-base border-none focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none shadow-none p-0 m-0 text-[#0E0E0C] text-[16px]"
//                 id="loan"
//                 type="text"
//                 placeholder="Enter amount"
//                 value={formData.loanAmount}
//                 onChange={(e) => setFormData({...formData, loanAmount:e.target.value})}
//               />
//             </div>
//             <div className="relative space-y-1 flex flex-col rounded-xl p-2 border bg-white w-1/2 h-15">
//               <Label className="text-xs">Repayment term</Label>
//               <div
//                 onClick={() => setIsOpen(!isOpen)}
//                 className="flex justify-between items-center cursor-pointer text-base "
//               >
//                 <span className="text-[var(--primary)]">
//                   {`${repayment} Months` || "Choose Repayment term"}
//                 </span>
//                 <ChevronDown size={18} className="text-gray-500" />
//               </div>

//               {isOpen && (
//                 <div className="absolute top-full left-0 right-0 mt-2 bg-white border rounded-lg shadow-md max-h-48 overflow-y-auto z-10">
//                   {repaymentTerm.map((rpTerm) => (
//                     <div
//                       key={rpTerm}
//                       onClick={() => {
//                         setFormData({...formData, repaymentTerm: rpTerm});
//                         setIsOpen(false);
//                       }}
//                       className="px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
//                     >
//                       {rpTerm} Months
//                     </div>
//                   ))}
//                 </div>
//               )}
//               {errors.state && (
//                 <p className="text-red-500 text-xs">{errors.state}</p>
//               )}
//             </div>
//           </div>

//           <div className="relative space-y-1 flex flex-col rounded-xl p-2 border bg-white h-15">
//               <Label className="text-xs">Purpose</Label>
//               <div
//                 onClick={() => setIsLoanTypeOpen(!isLoanTypeOpen)}
//                 className="flex justify-between items-center cursor-pointer text-base "
//               >
//                 <span className="text-[var(--primary)]">
//                   {`${purpose.type}` || "Choose Purpose Of Loan"}
//                 </span>
//                 <ChevronDown size={18} className="text-gray-500" />
//               </div>

//               {isLoanTypeOpen && (
//                 <div className="absolute top-full left-0 right-0 bg-white border mt-1 rounded-lg shadow-md max-h-48 overflow-y-auto z-10">
//                   {typeOfLoan.map((loantype) => (
//                     <div
//                       key={loantype.type}
//                       onClick={() => {
//                         setPurpose(loantype);
//                         setFormData({...formData, purpose: loantype.type, interestRate: loantype.rate })
//                         setIsLoanTypeOpen(false);
//                       }}
//                       className="px-3 py-2 text-sm hover:bg-gray-100 cursor-pointer"
//                     >
//                       {loantype.type}
//                     </div>
//                   ))}
//                 </div>
//               )}
//               {errors.state && (
//                 <p className="text-red-500 text-xs">{errors.state}</p>
//               )}
//             </div>

//           {/* Next Button */}
//           <Button
//             size={"lg"}
//             type="submit"
//             className="bg-black text-white hover:bg-gray-800 w-32 p-6"
//             onClick={()=> setIsStepOne(false)}
//           >
//             Next
//           </Button>
//         </form>
//         ): 
//         <>
//         <div className="w-full border border-gray-200 rounded-lg shadow-xl m-4 mr-10">
//           <div className="p-4 flex justify-between items-center flex-wrap">
//             <div className="min-w-32">
//               <h3 className="font-bold text-lg">₹{formData.loanAmount}</h3>
//               <p className="text-[var(--secondary)]">Loan Amount</p>
//             </div>
//             <div className="min-w-32">
//               <h3 className="font-bold text-lg">{formData.repaymentTerm} Months</h3>
//               <p className="text-[var(--secondary)]">Repayment Term</p>
//             </div>
//             <div className="min-w-32">
//               <h3 className="font-bold text-lg">{formData.purpose}</h3>
//               <p className="text-[var(--secondary)]">Purpose</p>
//             </div>
//             <div className="min-w-32">
//               <h3 className="font-bold text-lg">{formData.interestRate}%</h3>
//               <p className="text-[var(--secondary)]">Interest Rate</p>
//             </div>
//           </div>
//           <div className="flex bg-[#1E83FF0D] justify-between p-2 px-6">
//               <span className="text-[#1E83FF]">Estimated Monthly Payment</span>
//               <span className="text-black">₹40,000</span>
//           </div>

//         </div>
//           <div className="flex justify-between p-4">
//             <Button
//               size={"lg"}
//               className="bg-gray-100 hover:bg-gray-200 p-6"
//               onClick={()=> setIsStepOne(true)}
//             >
//               Previous</Button>
//             <Button
//               size={"lg"}
//               className="bg-black text-white px-4 py-5 p-6"
//             >
//               Submit Application</Button>
//           </div>
//         </>
        

//         }
//       </div>
//     </div>
//   );
// }




// components/LoanForm.tsx
"use client";

import { useState, useEffect } from "react"; // Import useEffect for potential future use or cleanup
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
// import { ChevronDown } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Sidebar from "@/components/Sidebar"; // Assuming Sidebar is a valid component
import { cn } from "@/lib/utils"; // Assuming you have shadcn's cn utility
import { borrower_loanRequest } from "@/common/api";
import { useAuth } from "@/context/borrower-context";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import Navbar from './Navbar';

const repaymentTermOptions = [ // Renamed to avoid conflict with state or potential direct use
  { value: "6", label: "6 Months" },
  { value: "12", label: "12 Months" },
  { value: "18", label: "18 Months" },
  { value: "24", label: "24 Months" },
  { value: "36", label: "36 Months" },
  { value: "48", label: "48 Months" },
];

const typeOfLoanOptions = [ // Renamed to avoid conflict with state or potential direct use
  { type: "Personal Loan", rate: "15" },
  { type: "Home Loan", rate: "8" },
  { type: "Gold Loan", rate: "12" },
  { type: "Vehicle Loan", rate: "10" },
];

export default function ApplyLoan() {
  // Original states - some are now managed by formData
  // const [isOpen, setIsOpen] = useState(false); // No longer needed for shadcn Select
  // const [isLoanTypeOpen, setIsLoanTypeOpen] = useState(false); // No longer needed for shadcn Select
  const [isStepOne, setIsStepOne] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [estimatedEMI, setEstimatedEMI] = useState<number>(0)

  const { user, loading } = useAuth();
  const navigate = useNavigate();

  // Centralized form data state
  const [formData, setFormData] = useState({
    loanAmount: "",
    repaymentTerm: "",
    purpose: "",
    interestRate: "",
  });

  // Derived state to easily access selected loan purpose details
  // const selectedPurpose = typeOfLoanOptions.find(
  //   (loan) => loan.type === formData.purpose
  // );
  useEffect(() => {
  if (loading) {
    // Still loading the user, do nothing yet
    return;
  }

  if (!user) {
    // Finished loading, no user found
    navigate("/login");
    return;
  }
}, [user, loading, navigate])

  function generateEMISchedule(principal: number, annualRate: number, months: number) {
  const monthlyRate = annualRate / 12 / 100;
  const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
              (Math.pow(1 + monthlyRate, months) - 1);

  let balance = principal;
  const schedule = [];

  for (let i = 1; i <= months; i++) {
    const interest = balance * monthlyRate;
    const principalPayment = emi - interest;
    balance -= principalPayment;

    // Round values to 2 decimal places
    const roundedInterest = Number(interest.toFixed(2));
    const roundedPrincipal = Number(principalPayment.toFixed(2));
    const roundedBalance = Number(balance.toFixed(2));

    // On last month, fix rounding difference
    if (i === months) {
      const adjustment = roundedBalance;
      schedule.push({
        month: i,
        principal: Number((roundedPrincipal + adjustment).toFixed(2)),
        interest: roundedInterest,
        balance: 0
      });
    } else {
      schedule.push({
        month: i,
        principal: roundedPrincipal,
        interest: roundedInterest,
        balance: roundedBalance
      });
    }
  }

  return { emi: Number(emi.toFixed(2)), schedule };
}

  // Validation function
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.loanAmount.trim() || isNaN(Number(formData.loanAmount))) {
      newErrors.loanAmount = "Loan amount is required and must be a number.";
    } else if (Number(formData.loanAmount) <= 0) {
      newErrors.loanAmount = "Loan amount must be greater than zero.";
    }
    if (!formData.repaymentTerm) {
      newErrors.repaymentTerm = "Please select a repayment term.";
    }
    if (!formData.purpose) {
      newErrors.purpose = "Please select a purpose for the loan.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault(); // Prevent default form submission
    if (validateForm()) {
      setIsStepOne(false); // Only navigate to next step if validation passes
      const emiSchedule = generateEMISchedule(Number(formData.loanAmount), Number(formData.interestRate), Number(formData.repaymentTerm))
      setEstimatedEMI(emiSchedule.emi);
    }
  };

  const handleSubmitApplication = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent default form submission
    // Here you would typically send your formData to a backend API
    // console.log("Submitting application with data:", formData);

    const loanRequestResponse = await borrower_loanRequest({
        "user_name":user?.profile?.name || "user",
        "loan_amount": Number(formData.loanAmount),
        "repayment_term": Number(formData.repaymentTerm),
        "type_of_loan": formData.purpose,
        "interest_rate": Number(formData.interestRate),
        "purpose": ""
    })

    // console.log(loanRequestResponse);
    if(loanRequestResponse?.success){
      setFormData({
        loanAmount: "",
        repaymentTerm: "",
        purpose: "",
        interestRate: "",
      })
      toast.success("Application Submitted!")

      navigate("/");
    }else{
      toast.error("Failed to Submit Your loan Request, Please try again.")
    }
    // After submission, you might want to reset the form or show a confirmation.
  };

  // const getInitials = (name: string) => {
  //   if (!name) return "U"; // fallback for "User"
  //   const parts = name.trim().split(" ");
  //   if (parts.length === 1) return parts[0][0].toUpperCase();
  //   return parts[0][0].toUpperCase() + parts[parts.length - 1][0].toUpperCase();
  // };

  return (
    <div className="w-full mx-auto flex">
      {/* Step Indicator (Sidebar is assumed to be a separate component) */}
      <Sidebar />

      <div className="flex-grow p-4 bg-white">
        {/* Header */}
        <Navbar />
        {/* <div className="flex justify-between items-center">
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold mb-2">Hi {user?.profile?.name || "User"}</h1>
            <p>Welcome back, here’s your loan overview</p>
          </div>
          <div className="p-1 rounded-[150px] flex items-center space-x-2 min-w-[200px] bg-[#F9FAFB]">
            
            <h1 className="rounded-full text-white bg-black m-[2px] w-8 h-8 flex items-center justify-center">{getInitials(user?.profile?.name || "User")}</h1>
            <p className="ml-2">{user?.profile?.name || "User"}</p>
          </div>
        </div> */}

        {/* Stepper UI - Replaced with a simplified inline version matching your original UI */}
        <div className="flex flex-col h-24 w-full mt-2">
          <div className="flex w-1/2 ml-8">
            <div className="flex flex-col items-center">
              <div
                className={cn(
                  "w-8 h-8 rounded-full bg-black text-white flex items-center justify-center text-sm mr-[-2px] z-10"
                )}
              >
                1
              </div>
              <div className="flex flex-col flex-nowrap mt-2">
                <h3 className="font-bold text-lg">Step 1</h3>
                <p>Loan Details</p>
              </div>
            </div>
            <div
              className={cn(
                "h-[1px] flex-1 border border-gray-200 mt-4 ml-[-58px] z-0",
                !isStepOne && "border-black" // Line turns black when not on step one
              )}
            ></div>
            <div className="flex flex-col">
              <div
                className={cn(
                  "w-8 h-8 rounded-full bg-white text-black border border-black flex items-center justify-center text-sm mr-[-2px] z-10",
                  !isStepOne && "bg-black text-white" // Step 2 circle turns black when active
                )}
              >
                2
              </div>
              <div className="mt-2">
                <h3 className="font-bold text-lg">Step 2</h3>
                <p>Review & Submit</p>
              </div>
            </div>
          </div>
        </div>

        {/* Form */}
        {isStepOne ? (
          <form onSubmit={handleNextStep} className="space-y-6 w-full mt-8">
            {/* Loan Amount */}
            <div className="flex space-x-8 w-full">
              <div className=" flex flex-col justify-between rounded-xl p-2 border border-black w-1/2">
                <Label
                  className="text-xs text-[#858699] p-0 m-0"
                  htmlFor="loanAmount"
                >
                  Loan Amount (Rs.)
                </Label>
                <Input
                  className="text-[16px] border-none focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none shadow-none p-0 m-0 text-[#0E0E0C] md:text-[16px] h-8"
                  id="loanAmount"
                  type="text"
                  placeholder="Enter amount"
                  value={formData.loanAmount}
                  onChange={(e) =>
                    setFormData({ ...formData, loanAmount: e.target.value })
                  }
                />
                 {errors.loanAmount && (
                  <p className="text-red-500 text-xs mt-1">{errors.loanAmount}</p>
                )}
              </div>

              {/* Repayment Term - Using Shadcn Select */}
              <div className="space-y-2 flex flex-col rounded-xl p-2 border border-black w-1/2">
                <Label
                  className="text-xs text-[#858699] p-0 m-0"
                  htmlFor="repaymentTerm"
                >
                  Repayment term
                </Label>
                <Select
                  value={formData.repaymentTerm}
                  onValueChange={(value) =>
                    setFormData({ ...formData, repaymentTerm: value })
                  }
                >
                  <SelectTrigger id="repaymentTerm" className="h-auto border-none shadow-none p-0 m-0 text-[16px] focus-visible:ring-0 focus-visible:ring-offset-0">
                    <SelectValue placeholder="Choose Repayment term" className="text-[var(--secondary)]" />
                    {/* <ChevronDown size={18} className="text-gray-500 ml-auto" /> */}
                  </SelectTrigger>
                  <SelectContent className="bg-white w-full">
                    {repaymentTermOptions.map((term) => (
                      <SelectItem key={term.value} value={term.value}>
                        {term.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.repaymentTerm && (
                  <p className="text-red-500 text-xs mt-1">{errors.repaymentTerm}</p>
                )}
              </div>
            </div>

            {/* Purpose of Loan - Using Shadcn Select */}
            <div className="space-y-2 flex flex-col rounded-xl p-2 border border-black">
              <Label
                className="text-xs text-[#858699] p-0 m-0"
                htmlFor="purpose"
              >
                Purpose
              </Label>
              <Select
                value={formData.purpose}
                onValueChange={(value) => {
                  const loan = typeOfLoanOptions.find((l) => l.type === value);
                  setFormData({
                    ...formData,
                    purpose: value,
                    interestRate: loan ? loan.rate : "",
                  });
                }}
              >
                <SelectTrigger id="purpose" className="h-auto border-none shadow-none p-0 m-0 text-[16px] focus-visible:ring-0 focus-visible:ring-offset-0">
                  <SelectValue placeholder="Choose Purpose Of Loan" className="text-[#0E0E0C]" />
                  {/* <ChevronDown size={18} className="text-gray-500 ml-auto" /> */}
                </SelectTrigger>
                <SelectContent className="bg-white">
                  {typeOfLoanOptions.map((loanType) => (
                    <SelectItem key={loanType.type} value={loanType.type}>
                      {`${loanType.type} (${loanType.rate}%)` }
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.purpose && (
                <p className="text-red-500 text-xs mt-1">{errors.purpose}</p>
              )}
            </div>

            {/* Next Button */}
            <Button
              size={"lg"}
              type="submit" // This will trigger the form's onSubmit (handleNextStep)
              className="bg-black text-white hover:bg-gray-800 w-32 p-6"
            >
              Next
            </Button>
          </form>
        ) : (
          <>
            {/* Review & Submit Section (Step 2) */}
            <div className="w-full border border-gray-200 rounded-lg shadow-xl m-4 mr-10">
              <div className="p-4 flex justify-between items-center flex-wrap">
                <div className="min-w-32">
                  <h3 className="font-bold text-lg">
                    ₹{formData.loanAmount || "N/A"}
                  </h3>
                  <p className="text-[var(--secondary)]">Loan Amount</p>
                </div>
                <div className="min-w-32">
                  <h3 className="font-bold text-lg">
                    {formData.repaymentTerm ? `${formData.repaymentTerm} Months` : "N/A"}
                  </h3>
                  <p className="text-[var(--secondary)]">Repayment Term</p>
                </div>
                <div className="min-w-32">
                  <h3 className="font-bold text-lg">
                    {formData.purpose || "N/A"}
                  </h3>
                  <p className="text-[var(--secondary)]">Purpose</p>
                </div>
                <div className="min-w-32">
                  <h3 className="font-bold text-lg">
                    {formData.interestRate ? `${formData.interestRate}%` : "N/A"}
                  </h3>
                  <p className="text-[var(--secondary)]">Interest Rate</p>
                </div>
              </div>
              <div className="flex bg-[#1E83FF0D] justify-between p-2 px-6">
                <span className="text-[#1E83FF]">
                  Estimated Monthly Payment
                </span>
                {/* You'll need to calculate this based on loanAmount, repaymentTerm, and interestRate */}
                <span className="text-black">₹{estimatedEMI}</span>
              </div>
            </div>
            <div className="flex justify-between p-4">
              <Button
                size={"lg"}
                className="bg-gray-100 hover:bg-gray-200 p-6"
                onClick={() => setIsStepOne(true)}
              >
                Previous
              </Button>
              <Button
                size={"lg"}
                className="bg-black text-white px-4 py-5 p-6"
                onClick={handleSubmitApplication} // Submit handler for step 2
              >
                Submit Application
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}