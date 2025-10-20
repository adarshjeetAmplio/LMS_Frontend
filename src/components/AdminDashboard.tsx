import { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";
import { useAuth } from "../context/borrower-context";
import { useNavigate } from "react-router-dom";
import LoanRequestsTable from '@/components/LoanRequestTable';
import { admin_getAllLoans } from '@/common/api';
import { CiLogout } from "react-icons/ci";
import type { ILoan } from "@/types/allTypes";

export default function AdminDashboard() {
// get default tab value from query param
  const [loans, setLoans] = useState<any[]>([]);
  const [filteredLoans, setFilteredLoans] = useState<any[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("pending");

  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();
  // useEffect(() => {
  //   console.log(testContextValue);
  //   document.title = "Dashboard - Loan Management System";
  // }, []);
  // console.log("Loading state:", user);

  useEffect(()=>{
    const fetchData = async ()=>{
      const data = await admin_getAllLoans();
      // console.log("This is admin data",data);
      setLoans(data);
      setFilteredLoans(data);
      setFilteredLoans(data.filter((loan: ILoan) => loan.status === statusFilter));
    }

    fetchData();
  }, [user]);

  // useEffect(() => {
  //   if (!loading && !user) {
  //     navigate("/login");
  //   }else{
  //     console.log("User onboarding status:", user);
  //     if(user?.role == "admin"){
  //       navigate("/adminDashboard");
  //     }else{
  //       navigate("/login")
  //     }
  //   }
  // }, [user, loading]);
  // const options = ["Dashboard", "Apply Loan", "Settings"];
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

  // Now we know user is defined
  console.log("User onboarding status:", user);
  if (user.role === "admin") {
    navigate("/adminDashboard");
  } else {
    navigate("/login");
  }
}, [user, loading, navigate]);


  // console.log("Loading state:", user);

  const handleFilter = (status: string) => {
    setStatusFilter(status);
    if (status === "all") {
      setFilteredLoans(loans);
    } else {
      setFilteredLoans(loans.filter((loan) => loan.status === status));
    }
  };

  const countByStatus = (status: string) => {
    return loans.filter((loan) => loan.status === status).length;
  };

  

  if(loading) {
    return <div>Loading...</div>
  }
  if (!user) return null;
  return (
    <div className="bg-[#FAFAFA] flex min-h-screen w-[100vw] overflow-hidden">
      {/* sidebar */}

      <div className="w-52">
     <div className="w-52 bg-[#001336] h-screen  py-6 flex flex-col text-[14px] space-y-4 fixed justify-between">
      <div className="w-52 py-6 flex flex-col px-4">
        <div
        className="rounded-3xl bg-white p-4 m-2 hover:bg-gray-100"
        key={"dashboard"}
        onClick={() => navigate('/adminDashboard')}
      >
        Dashboard
      </div>
      <div className="m-2 p-2 hover:bg-gray-900 text-white" key={"loans"} onClick={() => navigate('/adminDashboard')}>
        Loans
      </div>
      <div className="m-2 p-2 hover:bg-gray-900 text-white" key={"settings"}>
        Settings
      </div>
      </div>
              <div className="m-2 p-2 hover:bg-gray-900 text-white flex " key={"settings"} onClick={()=> logout()}>
              <CiLogout className="h-6 w-6"/> <p className="pl-2">Logout</p>
            </div>
            
          </div>
    
    </div>
      {/* main content */}
      <div className="flex-grow p-4 bg-white" style={{ width: "calc(100vw - 16rem)" }}>
        {/* header */}
        <div className="flex justify-between items-center">
          <div className="flex flex-col">
            <h1 className="text-2xl font-bold mb-2">Hi Admin</h1>
            <p className="text-[var(--secondary)]">Manage loans, approvals, and reports</p>
          </div>
          <div className="p-1 rounded-[150px] flex items-center space-x-2 min-w-[200px] bg-[#F9FAFB]">
            <h1 className="rounded-full text-white bg-black m-[2px] w-8 h-8 flex items-center justify-center">A</h1>
            <p className="ml-2">Admin</p>
          </div>
        </div>

        {/* main content */}

        <div className="rounded-2xl p-4 flex flex-col space-y-4">
          {/* <div className="flex  space-x-6">
            <div className="max-w-2xl p-6 bg-gradient-to-br from-green-50 to-white-50 rounded-lg shadow-md flex-1">
              <div className="text-center">
                <p className="text-gray-600 text-sm">Total Loan Approved</p>
                <p className="text-4xl font-bold text-[var(--primary)] mt-2">
                  ₹10,00,000
                </p>
              </div>
              <div className="mt-2 flex justify-center">
                <Button
                  size={"lg"}
                  className=" bg-black text-white py-6 px-24 text-md hover:bg-gray-800 transition-colors duration-300"
                >
                  Apply for a Loan
                </Button>
              </div>
            </div>
            <div className="flex flex-col space-y-4 items-center text-[var(--primary)] bg-[#9AC6F81A] rounded-lg flex-1">
              <div>
                <h1 className="text-lg font-semibold pt-4">Quick Loans</h1>
              </div>
              <div className="flex space-x-4 ">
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
                  <p className="mt-2">My Loans</p>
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
                  <p className="mt-2">Repayments</p>
                </div>
              </div>
            </div>
          </div> */}

          {/* <div className=""> */}
          {/* graph */}
          <div className="flex gap-x-6">
            {/* Card 1 */}

            <div className="flex flex-col  bg-[#9AC6F81A] rounded-xl p-6 flex-1 min-w-72 shadow-sm h-24">
              <p className="text-[var(--primary)] text-lg font-medium">
                Total Active Loans
              </p>
              <div className="flex items-center justify-between space-x-2">
                <p className="text-[#001336] text-2xl font-extrabold mt-1">
                  {countByStatus("approved") || 0}
                </p>
                <ArrowRight className="w-5 h-5 text-gray-600" />
              </div>
            </div>

            {/* Card 2 */}
            <div className="flex flex-col  bg-[#9AC6F81A] rounded-xl p-6 flex-1 min-w-72 shadow-sm h-24">
              <p className="text-[var(--primary)] text-lg font-medium">
                Pending Applications
              </p>
              <div className="flex items-center justify-between space-x-2">
                <p className="text-[#001336] text-2xl font-extrabold mt-1">
                  {countByStatus("pending") || 0}
                </p>
                <ArrowRight className="w-5 h-5 text-gray-600" />
              </div>
            </div>

            {/* Card 3 */}
            <div className="flex flex-col  bg-[#9AC6F81A] rounded-xl p-6 flex-1 min-w-72 shadow-sm h-24">
              <p className="text-[var(--primary)] text-lg font-medium">
                Overdue Loans
              </p>
              <div className="flex items-center justify-between space-x-2">
                <p className="text-[#001336] text-2xl font-extrabold mt-1">{countByStatus("overdue") || 0}</p>
                <ArrowRight className="w-5 h-5 text-gray-600" />
              </div>
            </div>
          </div>
          {/* </div> */}
          <h1 className="text-[var(--primary)] text-xl font-bold">Loans</h1>
          <div className="flex justify-between items-center">
            <div className="flex gap-x-4">
              {["pending", "approved", "rejected"].map((status) => (
          <Button
            key={status}
            size="sm"
            className={
              statusFilter === status
                ? "bg-[var(--primary)] text-white py-4 px-4 rounded-2xl"
                : "bg-[#F3F3F3] text-[var(--primary)] py-4 px-4 rounded-2xl"
            }
            onClick={() => handleFilter(status)}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}{`(${countByStatus(status)})`}
          </Button>
        ))}
            </div>
            
          </div>
          {/* loan card section */}
          {/* <div className="flex gap-5 px-4 py-6 bg-white w-full max-w-screen overflow-x-auto overflow-y-hidden scrollbar-hide">
            {loans.map((loan, index) => (
              <div
                key={index}
                className="flex flex-col justify-between border border-gray-200 rounded-xl min-w-72 shadow-sm hover:shadow-md transition-all"
              >
                <div className="p-5 flex justify-between items-start">
                  <div>
                    <p className="text-gray-500 text-sm">Loan Amount</p>
                    <p className="text-2xl font-semibold text-gray-900">
                      {loan.amount}
                    </p>
                  </div>
                  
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
                  <span className="text-[#1E83FF] font-medium">Issued by:</span>
                  <span className="font-semibold">{loan.bank}</span>
                </div>
              </div>
            ))}
          </div> */}
          <LoanRequestsTable loans={filteredLoans}/>
        </div>
      </div>
    </div>
  );
}
