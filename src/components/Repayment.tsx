import Sidebar from "./Sidebar";
import {useAuth} from '@/context/borrower-context';
import {Button} from '@/components/ui/button';
import type { IEMI } from '@/types/allTypes'
import { MdNavigateNext } from "react-icons/md";

export default function Repayment(){

    const {user} = useAuth();

    const getInitials = (name: string) => {
        if (!name) return "U"; // fallback for "User"
        const parts = name.trim().split(" ");
        if (parts.length === 1) return parts[0][0].toUpperCase();
        return parts[0][0].toUpperCase() + parts[parts.length - 1][0].toUpperCase();
    };

    const emis: IEMI[] = [
        {
            "id": 157,
            "loan_id": 15,
            "month_no": 1,
            "due_date": "2025-10-16T18:00:22.480182+05:30",
            "principal_component": 2626.22,
            "interest_component": 275,
            "total_amount": 2901.22,
            "status": "unpaid",
            "paid_date": null,
            "overdue_days": 0,
            "penalty_amount": 0,
            "created_at": "2025-10-16T18:00:22.480428+05:30",
            "payments": null
        },
        {
            "id": 158,
            "loan_id": 15,
            "month_no": 2,
            "due_date": "2025-12-16T18:00:22.480182+05:30",
            "principal_component": 2648.11,
            "interest_component": 253.11,
            "total_amount": 2901.22,
            "status": "unpaid",
            "paid_date": null,
            "overdue_days": 0,
            "penalty_amount": 0,
            "created_at": "2025-10-16T18:00:22.480428+05:30",
            "payments": null
        },
        {
            "id": 159,
            "loan_id": 15,
            "month_no": 3,
            "due_date": "2026-01-16T18:00:22.480182+05:30",
            "principal_component": 2670.17,
            "interest_component": 231.05,
            "total_amount": 2901.22,
            "status": "unpaid",
            "paid_date": null,
            "overdue_days": 0,
            "penalty_amount": 0,
            "created_at": "2025-10-16T18:00:22.480428+05:30",
            "payments": null
        }
    ] as IEMI[];

    return (
        <div className="bg-[#FAFAFA] flex min-h-screen ">
            <Sidebar />
            <div className="flex-grow p-4 bg-white w-full space-y-4" style={{ width: "calc(100vw - 16rem)" }}>
                <div className="flex justify-between items-center">
                    <div className="flex flex-col">
                        <h1 className="text-2xl mb-2">
                        IDFC FIRST BANK
                        </h1>
                        <p className="text-[#9D9D9D]">Repayment</p>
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
                </div>

                <div className="border border-[#EAEAEA] rounded-xl shadow-xl">
                    <div className="px-4 flex justify-between p-2 bg-[#1E83FF0D]">
                        <span className="text-[#1E83FF]">Repayment Date</span>
                        <span className="font-bold">10/10/2025</span>
                    </div>
                    <div className="flex p-2 px-4 justify-between my-2">
                        <div className="flex flex-col">
                            <span className="text-[18px] font-bold">₹100000</span>
                            <span className="text-[12px] text-[var(--secondary)]">Repayment Amount</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[18px] text-[#2A9266]">50,000</span>
                            <span className="text-[12px] text-[var(--secondary)]">Repaid</span>
                        </div>
                        <div className="flex flex-col">
                            <span className="text-[18px]">5%</span>
                            <span className="text-[12px] text-[var(--secondary)]">Interest</span>
                        </div>
                        <Button size={"lg"} className="bg-black text-white">Repay Now</Button>
                    </div>
                </div>

                <h3 className="text-[20px] font-semibold">UPCOMING REPAYMENTS</h3>
                <div className="overflow-y-auto flex-grow">
          {emis &&
            emis.length > 0 &&
            emis.map((item, index) => (
              <RepaymentItem
                key={index}
                item={item}
                loanAmount={10000}
                interest={5}
              />
            ))}
        </div>               
            </div>
           
        </div>
    );
}


const RepaymentItem = ({
    item,
    interest,
    loanAmount
  }: {
    item: IEMI;
    interest:number,
    loanAmount:number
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
      <div className="relative mb-4">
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
      </div>
    );
  };