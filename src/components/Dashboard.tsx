import { useState, useEffect } from "react";
import { MdKeyboardArrowRight } from "react-icons/md";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import Sidebar from "./Sidebar";
import { useAuth } from "../context/borrower-context";
import { useNavigate } from "react-router-dom";
import { borrower_getLoans } from "@/common/api";
// import RepaymentSchedule from "@/components/ReschedulePayment";
import { MdNavigateNext } from "react-icons/md";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { ILoan, IEMI } from "@/types/allTypes"; 
import Navbar from "./Navbar";
// import { Separator } from "@/components/ui/separator"
// import { cn } from "@/lib/utils"



// import {
//   Sheet,
//   SheetContent,
//   SheetDescription,
//   SheetHeader,
//   SheetTitle,
// } from "@/components/ui/sheet"

// import RepaymentSheet from '@/components/RepaymentSheet';

export default function Dashboard() {
  const [approvedLoan, setApprovedLoan] = useState();
  const [loans, setLoans] = useState([]);
  const [filteredLoans, setFilteredLoans] = useState([]);
  const [statusFilter, setStatusFilter] = useState("approved");
  // const [isOpenReschedule, setIsOpenReschedule] = useState(false);
  const [loanReschedule, setLoanReschedule] = useState<ILoan>();
  const [open, setOpen] = useState(false);

  const { user, loading } = useAuth();
  const navigate = useNavigate();


  useEffect(() => {
    console.log(loading);
    if (!loading && !user) {
      console.log("if is excuted");
      navigate("/login");
    } else {
      console.log("else is executed");
      console.log("User onboarding status:", user);
      if (!loading && user?.role === "admin") {
        navigate("/adminDashboard");
      } else {
        if (!loading && user?.onboardingStatus == "otp_verified") {
          navigate("/setupProfile");
        } else if (!loading && user?.onboardingStatus === "kyc_approved") {
          // navigate("/");
        } else if (!loading && user?.onboardingStatus === "kyc_submitted") {
          navigate("/approvalPending");
        } else if (!loading && user?.onboardingStatus === "profile_completed") {
          // console.log("User onboarding status:", user?.onboardingStatus);
          navigate("/uploadKYCDoc");
        }
      }
    }

    const fetchBorrowerData = async () => {
      const data = await borrower_getLoans();
      if (data) {
        console.log(data);
        setLoans(data);
        setFilteredLoans(data.filter((loan: ILoan) => loan.status === statusFilter));
        const totalApproved = data.reduce((acc: number, loan: ILoan) => {
          if (loan.status === "approved") {
            return acc + Number(loan.loan_amount);
          }
          return acc;
        }, 0);

        setApprovedLoan(totalApproved);
      }
      // console.log("This is borrower data", data);
    };

    fetchBorrowerData();
  }, [user, navigate, loading]);

  const handleRepaymentSchedule = (loan:ILoan) => {
    if (loan.status === "approved") {
      console.log(loan);
      setLoanReschedule(loan);
      setOpen(true);
    }
  };

  const countByStatus = (status: string) => {
    return loans.filter((loan: ILoan) => loan.status === status).length;
  };

  const handleFilter = (status: string) => {
    // console.log("This is status", status);
    // console.log(loans);
    setStatusFilter(status);
    if (status === "all") {
      setFilteredLoans(loans);
    } else {
      setFilteredLoans(loans.filter((loan: ILoan) => loan.status === status));
      // console.log("THIs is status all")
    }
  };

  // const getInitials = (name: string) => {
  //   if (!name) return "U"; // fallback for "User"
  //   const parts = name.trim().split(" ");
  //   if (parts.length === 1) return parts[0][0].toUpperCase();
  //   return parts[0][0].toUpperCase() + parts[parts.length - 1][0].toUpperCase();
  // };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!user) return null;
  return (
    <div className="bg-[#FAFAFA] flex min-h-screen ">
      {/* sidebar */}

      <Sidebar />
      {/* main content */}
      <div
        className="flex-grow p-4 bg-white"
        style={{ width: "calc(100vw - 16rem)" }}
      >
        {/* header */}
        {/* <div className="flex justify-between items-center">
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold mb-2">
              Hi{" "}
              {user?.profile?.name
                ? user.profile.name.charAt(0).toUpperCase() +
                  user.profile.name.slice(1)
                : "User"}
            </h1>
            <p>Welcome back, here’s your loan overview</p>
          </div>
          <div className="p-1 rounded-[150px] flex items-center space-x-2 min-w-[200px] bg-[#F9FAFB]">
            <h1 className="rounded-full text-white bg-black p-2 m-[2px] w-8 h-8 flex items-center justify-center">
              {getInitials(user?.profile?.name || "User")}
            </h1>
            <p className="ml-2">
              {user?.profile?.name
                ? user.profile.name.charAt(0).toUpperCase() +
                  user.profile.name.slice(1)
                : "User"}
            </p>
          </div>
        </div> */}
        <Navbar />

        {/* main content */}

        <div className="rounded-2xl p-4 flex flex-col space-y-4">
          <div className="md:flex space-x-6">
            <div className="max-w-2xl p-6 bg-gradient-to-br from-green-50 to-white-50 rounded-lg shadow-md flex-1  min-w-[350px] mb-2">
              <div className="text-center">
                <p className="text-gray-600 text-sm">Total Loan Approved</p>
                <p className="text-4xl font-bold text-[var(--primary)] mt-2">
                  ₹{approvedLoan || 0}
                </p>
              </div>
              <div className="mt-2 flex justify-center">
                <Button
                  size={"lg"}
                  className=" bg-black text-white py-6 px-24 text-md hover:bg-gray-800 transition-colors duration-300"
                  onClick={() => navigate("/applyLoan")}
                >
                  Apply for a Loan
                </Button>
              </div>
            </div>
            <div className="flex flex-col space-y-4 items-center text-[var(--primary)] bg-[#9AC6F81A] rounded-lg flex-1 min-w-[350px]">
              <div>
                <h1 className="text-lg font-semibold pt-4">Quick Loans</h1>
              </div>
              <div className="flex space-x-4 ">
                <div
                  className="flex flex-col items-center justify-center cursor-pointer"
                  onClick={() => navigate("/applyLoan")}
                >
                  <div className="w-16 h-16 rounded-full flex items-center justify-center bg-white">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      fill="none"
                    >
                      <path
                        d="M9 0C8.46263 0 8.02703 0.435624 8.02703 0.972973V8.02706H0.972973C0.435624 8.02706 0 8.46266 0 9.00003C0 9.5374 0.435624 9.973 0.972973 9.973H8.02703V17.027C8.02703 17.5644 8.46263 18 9 18C9.53737 18 9.97297 17.5644 9.97297 17.027V9.973H17.027C17.5644 9.973 18 9.5374 18 9.00003C18 8.46266 17.5644 8.02706 17.027 8.02706H9.97297V0.972973C9.97297 0.435624 9.53737 0 9 0Z"
                        fill="black"
                      />
                    </svg>
                  </div>
                  <p className="mt-2">Apply for a new loan</p>
                </div>
                <div className="flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center bg-white">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 18 18"
                      fill="none"
                    >
                      <path
                        d="M9 0C8.46263 0 8.02703 0.435624 8.02703 0.972973V8.02706H0.972973C0.435624 8.02706 0 8.46266 0 9.00003C0 9.5374 0.435624 9.973 0.972973 9.973H8.02703V17.027C8.02703 17.5644 8.46263 18 9 18C9.53737 18 9.97297 17.5644 9.97297 17.027V9.973H17.027C17.5644 9.973 18 9.5374 18 9.00003C18 8.46266 17.5644 8.02706 17.027 8.02706H9.97297V0.972973C9.97297 0.435624 9.53737 0 9 0Z"
                        fill="black"
                      />
                    </svg>
                  </div>
                  <p
        className="mt-2 cursor-pointer text-[var(--primary)]"
        onClick={()=> navigate("/repayment")}
      >
        Repayments
      </p>
 
                </div>
              </div>
            </div>
          </div>

          {/* <div className=""> */}
          {/* graph */}
          <div className="flex gap-6 flex-wrap">
            {/* Card 1 */}

            <div className="flex-1 flex flex-col  bg-[#9AC6F81A] rounded-xl p-6 min-w-68 shadow-sm">
              <p className="text-[var(--primary)] text-lg font-medium">
                Outstanding Balance
              </p>
              <div className="flex items-center justify-between space-x-2">
                <p className="text-[#001336] text-2xl font-extrabold mt-1">
                  ₹0
                </p>
                <ArrowRight className="w-5 h-5 text-gray-600" />
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex-1 flex flex-col  bg-[#9AC6F81A] rounded-xl p-6 min-w-68 shadow-sm">
              <p className="text-[var(--primary)] text-lg font-medium">
                Repayment Due
              </p>
              <div className="flex items-center justify-between space-x-2">
                <p className="text-[#001336] text-2xl font-extrabold mt-1">
                  ₹0
                </p>
                <ArrowRight className="w-5 h-5 text-gray-600" />
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex-1 flex flex-col  bg-[#9AC6F81A] rounded-xl p-6 min-w-68 shadow-sm">
              <p className="text-[var(--primary)] text-lg font-medium">
                Active Loans
              </p>
              <div className="flex items-center justify-between space-x-2">
                <p className="text-[#001336] text-2xl font-extrabold mt-1">
                  {countByStatus("approved") || 0}
                </p>
                <ArrowRight className="w-5 h-5 text-gray-600" />
              </div>
            </div>

            {/* Card 4 */}

            <div className="flex-1 flex flex-col  bg-[#9AC6F81A] rounded-xl p-6 min-w-68 shadow-sm">
              <p className="text-[var(--primary)] text-lg font-medium">
                Credit Score
              </p>
              <div className="flex items-center justify-between space-x-2">
                <p className="text-[#001336] text-2xl font-extrabold mt-1">
                  750
                </p>
                <ArrowRight className="w-5 h-5 text-gray-600" />
              </div>
            </div>
          </div>
          {/* </div> */}
          <h1 className="text-[var(--primary)] text-xl font-bold">My Loans</h1>
          <div className="flex justify-between items-center">
            <div className="flex gap-x-4">
              <Button
                size={"sm"}
                className={`py-4 px-4 rounded-2xl ${
                  statusFilter != "approved"
                    ? "bg-[#F3F3F3] text-[var(--primary)]"
                    : "bg-[var(--primary)] text-white"
                }`}
                onClick={() => handleFilter("approved")}
              >
                {`Approved (${countByStatus("approved")})`}
              </Button>
              <Button
                size={"sm"}
                className={`py-4 px-4 rounded-2xl ${
                  statusFilter != "pending"
                    ? "bg-[#F3F3F3] text-[var(--primary)]"
                    : "bg-[var(--primary)] text-white"
                }`}
                onClick={() => handleFilter("pending")}
              >
                {`Pending (${countByStatus("pending")})`}
              </Button>
              <Button
                size={"sm"}
                className={`py-4 px-4 rounded-2xl cursor-pointer ${
                  statusFilter != "rejected"
                    ? "bg-[#F3F3F3] text-[var(--primary)]"
                    : "bg-[var(--primary)] text-white"
                }`}
                onClick={() => handleFilter("rejected")}
              >
                {`Rejected (${countByStatus("rejected")})`}
              </Button>
            </div>
            <Button
              size={"sm"}
              className={`bg-white text-[var(--primary)] py-4 px-4 rounded-2xl cursor-pointer ${
                statusFilter != "all"
                  ? "bg-white text-[var(--primary)]"
                  : "bg-[var(--primary)] text-white"
              }`}
              onClick={() => handleFilter("all")}
            >
              View All
              {/* <ArrowRight className="w-5 h-5 text-gray-600" /> */}
              <MdKeyboardArrowRight className="h-12 w-12" />
            </Button>
          </div>
          {/* loan card section */}
          <div className="flex gap-5 px-4 py-6 bg-white w-full max-w-screen overflow-x-auto overflow-y-hidden scrollbar-hide">
            {filteredLoans.length > 0 ? (
              filteredLoans.map((loan: ILoan, index) => (
                <div
                  key={index}
                  className={`flex flex-col justify-between border border-gray-200 rounded-xl min-w-72 shadow-sm hover:shadow-md transition-all`}
                >
                  
                  <div
                    className="p-5 flex justify-between items-start"
                    onClick={()=> handleRepaymentSchedule(loan)}
                    // onClick={() => handleRepaymentSchedule(loan)}
                  >
                    <div>
                      <p className="text-gray-500 text-sm">Loan Amount</p>
                      <p className="text-2xl font-semibold text-gray-900">
                        {loan.loan_amount}
                      </p>
                    </div>
                    {/* SVG Icon */}
                    <div
                      dangerouslySetInnerHTML={{
                        __html: `
              <svg xmlns="http://www.w3.org/2000/svg" width="42" height="42" viewBox="0 0 42 42" fill="none">
                <rect width="42" height="42" fill="white"/>
                <g filter="url(#filter0_di_7_2090)">
                  <path d="M4.90039 16.1001V29.2601C4.90039 30.8701 6.23039 32.2001 7.91039 32.2001H34.1604C35.7704 32.2001 37.1704 30.8701 37.1704 29.1901V16.1001H4.90039ZM16.1004 26.8101C16.1004 27.8601 15.2604 28.7001 14.2104 28.7001H9.59039C8.54039 28.7001 7.70039 27.8601 7.70039 26.8101V24.9901C7.70039 23.9401 8.54039 23.1001 9.59039 23.1001H14.2104C15.2604 23.1001 16.1004 23.9401 16.1004 24.9901V26.8101ZM16.1004 21.7001H8.40039C7.98039 21.7001 7.70039 21.4201 7.70039 21.0001C7.70039 20.5801 7.98039 20.3001 8.40039 20.3001H16.1004C16.5204 20.3001 16.8004 20.5801 16.8004 21.0001C16.8004 21.4201 16.5204 21.7001 16.1004 21.7001ZM21.0004 18.9001H8.40039C7.98039 18.9001 7.70039 18.6201 7.70039 18.2001C7.70039 17.7801 7.98039 17.5001 8.40039 17.5001H21.0004C21.4204 17.5001 21.7004 17.7801 21.7004 18.2001C21.7004 18.6201 21.4204 18.9001 21.0004 18.9001Z" fill="url(#paint0_linear_7_2090)"/>
                  <path d="M37.1004 14.7V12.74C37.1004 11.13 35.7704 9.80005 34.1604 9.80005H7.91039C6.23039 9.80005 4.90039 11.13 4.90039 12.81V14.7H37.1004Z" fill="url(#paint1_linear_7_2090)"/>
                </g>
                <defs>
                  <filter id="filter0_di_7_2090" x="0.900391" y="9.80005" width="40.2695" height="30.4001" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
                    <feFlood flood-opacity="0" result="BackgroundImageFix"/>
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                    <feOffset dy="4"/>
                    <feGaussianBlur stdDeviation="2"/>
                    <feComposite in2="hardAlpha" operator="out"/>
                    <feColorMatrix type="matrix" values="0 0 0 0 0.847059 0 0 0 0 0.890196 0 0 0 0 1 0 0 0 0.25 0"/>
                    <feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_7_2090"/>
                    <feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_7_2090" result="shape"/>
                    <feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
                    <feOffset dy="4"/>
                    <feGaussianBlur stdDeviation="2"/>
                    <feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
                    <feColorMatrix type="matrix" values="0 0 0 0 0.847168 0 0 0 0 0.89047 0 0 0 0 1 0 0 0 0.25 0"/>
                    <feBlend mode="normal" in2="shape" result="effect2_innerShadow_7_2090"/>
                  </filter>
                  <linearGradient id="paint0_linear_7_2090" x1="37" y1="15.5251" x2="13.557" y2="40.3757" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#1E83FF"/>
                    <stop offset="1" stop-color="#B2D3FD"/>
                  </linearGradient>
                  <linearGradient id="paint1_linear_7_2090" x1="36.9304" y1="9.62504" x2="33.132" y2="22.8261" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#1E83FF"/>
                    <stop offset="1" stop-color="#B2D3FD"/>
                  </linearGradient>
                </defs>
              </svg>
            `,
                      }}
                    />
                  </div>

                  <div className="bg-[#E9F3FF] text-sm text-gray-600 px-5 py-3 rounded-b-xl flex justify-between items-center">
                    <span className="text-[#1E83FF] font-medium">
  {loan.status === "rejected"
    ? "Rejected"
    : loan.status === "pending"
    ? "Pending for Approval"
    : "Issued By:"}
</span>

                    <span className="font-semibold">
                      
                      {loan.status === "rejected"
    ? `${loan.reason ? (loan.reason.length <= 27 ? loan.reason : loan.reason.slice(0, 25) + "...") : "NA"}`
    : loan.status === "pending"
    ? ""
    : "IDFC First Bank"}
                      </span>
                  </div>
                </div>
              ))
            ) : (
              <div
                key={"nf"}
                className="flex flex-col justify-between hover:shadow-md transition-all"
              >
                No Loans Found
              </div>
            )}
          </div>
        </div>
      </div>
      {/* <RepaymentSheet open={open} setOpen={setOpen} approvedLoan={loanReschedule} interestRate={loan.interest_rate}/> */}
      <Sheet open={open} onOpenChange={setOpen}>
      {/* The className below ensures a clean white background for the sheet content */}
      <SheetContent
        className="bg-white p-0 flex flex-col w-full sm:max-w-md"
        // Set side to right if not default. This component structure typically defaults to right.
      >
        {/* Custom Header to match the screenshot (Title + Close X) */}
        <SheetHeader className="p-6 pb-0">
          <SheetTitle className="text-xl font-bold text-gray-800 text-left">
            Repayment Schedule
          </SheetTitle>
          {/* The close button 'x' is usually included automatically by the SheetContent component */}
        </SheetHeader>

        {/* Main Timeline Content */}
        <div className="p-6 pt-4 overflow-y-auto flex-grow">
          {loanReschedule?.emis &&
            loanReschedule.emis?.length > 0 &&
            loanReschedule.emis.map((item, index) => (
              <RepaymentItem
                key={index}
                item={item}
                loanAmount={loanReschedule.loan_amount}
                interest={loanReschedule.interest_rate}
                // Render a connector for all items except the last one
                hasTimelineConnector={index < loanReschedule.emis!?.length - 1}
              />
            ))}
        </div>

        {/* Removed the original description and button from the template */}
      </SheetContent>
    </Sheet>
      {/* {isOpenReschedule && (
        <RepaymentSchedule
          isOpenReschedule={isOpenReschedule}
          setIsOpenReschedule={setIsOpenReschedule}
          approvedLoan={loanReschedule}
        />
      )} */}
    </div>
  );
}

const RepaymentItem = ({
    item,
    interest,
    loanAmount,
    hasTimelineConnector,
  }: {
    item: IEMI;
    interest:number,
    loanAmount:number,
    hasTimelineConnector: boolean;
  }) => {
    // const checkDate = (dueDate: string)=>{
    //   if(dueDate){
    //     console.log(dueDate);
    //     return dueDate;
    //   }
    // }
    const checkDate = (dueDate: string): { tag: string; red: boolean } => {
  if (!dueDate) return { tag: "NA", red: false };

  const now = new Date();
  const due = new Date(dueDate);

  // Calculate difference in milliseconds → convert to days
  const diffInMs = due.getTime() - now.getTime();
  const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

  if (diffInDays < 0) {
    // Overdue
    console.log({ tag: "Overdue", red: true })
    return { tag: "Overdue", red: true };
  } else if (diffInDays <= 7) {
    // Within next 7 days
    
    const dayText = diffInDays === 0 ? "Today" : `${diffInDays} days left`;
    
    return { tag: dayText, red: true };
  } else {
    // More than 7 days away → show formatted date
    return {
      tag: new Date(dueDate).toLocaleDateString("en-GB"), // e.g. 16/11/2025
      red: false,
    };
  }
};

    return (
      <div className="relative">
        {/* Date/Status Label */}
        {/* <div className="h-6 pl-4"> */}
                  <span
  className={`text-white text-xs font-semibold px-2 py-0.5 rounded-t ml-4 w-24 ${
    checkDate(item.due_date).red ? "bg-[#FF3E3E] border-2 border-[#FF3E3E]" : "bg-black border-2 border-black"
  }`}
>
  {checkDate(item.due_date).tag ||
    new Date(item.due_date).toLocaleDateString("en-GB")}
</span>

        {/* </div> */}
        <div className={`w-full rounded-2xl overflow-hidden z-10m-0 ${
    checkDate(item.due_date).red ? "border border-[#FF3E3E]" : "border border-[#EAEAEA]"
  }`}>
          <div className="flex min-h-12 justify-between items-center p-2">
            <span>IDFC First Bank</span>
            <span className="flex gap-x-2">
              <p>Repay now</p>
              <MdNavigateNext className="h-6 w-6" />
            </span>
          </div>

          <div className="min-h-8 flex justify-between items-center bg-[#FAFAFA] p-2 z-0">
            <div>
              <h3>{loanAmount}</h3>
              <p className="text-[8px]">TOTAL AMOUNT</p>
            </div>
            <div>
              <h3>{interest || 0}%</h3>
              <p className="text-[8px]">INTEREST</p>
            </div>
            <div>
              <h3 className="text-[#2A9266]">{item.total_amount}</h3>
              <p className="text-[8px]">REPAY</p>
            </div>
          </div>
        </div>

        {hasTimelineConnector && (
          <div className="h-auto flex justify-center items-center p-1">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="7"
              height="45"
              viewBox="0 0 7 45"
              fill="none"
            >
              <path
                d="M3.5 0.333333C2.02724 0.333333 0.833333 1.52724 0.833333 3C0.833333 4.47276 2.02724 5.66667 3.5 5.66667C4.97276 5.66667 6.16667 4.47276 6.16667 3C6.16667 1.52724 4.97276 0.333333 3.5 0.333333ZM3.5 39.3333C2.02724 39.3333 0.833332 40.5272 0.833332 42C0.833331 43.4728 2.02724 44.6667 3.5 44.6667C4.97276 44.6667 6.16666 43.4728 6.16667 42C6.16667 40.5272 4.97276 39.3333 3.5 39.3333ZM3.5 3L3 3L3 3.975L3.5 3.975L4 3.975L4 3L3.5 3ZM3.5 5.925L3 5.925L3 7.875L3.5 7.875L4 7.875L4 5.925L3.5 5.925ZM3.5 9.825L3 9.825L3 11.775L3.5 11.775L4 11.775L4 9.825L3.5 9.825ZM3.5 13.725L3 13.725L3 15.675L3.5 15.675L4 15.675L4 13.725L3.5 13.725ZM3.5 17.625L3 17.625L3 19.575L3.5 19.575L4 19.575L4 17.625L3.5 17.625ZM3.5 21.525L3 21.525L3 23.475L3.5 23.475L4 23.475L4 21.525L3.5 21.525ZM3.5 25.425L3 25.425L3 27.375L3.5 27.375L4 27.375L4 25.425L3.5 25.425ZM3.5 29.325L3 29.325L3 31.275L3.5 31.275L4 31.275L4 29.325L3.5 29.325ZM3.5 33.225L3 33.225L3 35.175L3.5 35.175L4 35.175L4 33.225L3.5 33.225ZM3.5 37.125L3 37.125L3 39.075L3.5 39.075L4 39.075L4 37.125L3.5 37.125ZM3.5 41.025L3 41.025L3 42L3.5 42L4 42L4 41.025L3.5 41.025Z"
                fill="#858699"
              />
            </svg>
          </div>
        )}
      </div>
    );
  };
