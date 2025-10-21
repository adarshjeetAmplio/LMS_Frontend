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
          <LoanRequestsTable loans={filteredLoans}/>
        </div>
      </div>
    </div>
  );
}
