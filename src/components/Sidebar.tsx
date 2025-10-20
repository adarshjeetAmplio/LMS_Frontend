// // import { useState } from "react";
// // import { MdKeyboardArrowRight } from "react-icons/md";
// // import { Button } from "./ui/button";
// // import { ArrowRight } from "lucide-react";
// import { useNavigate } from "react-router-dom";
// import { CiLogout } from "react-icons/ci";
// import { useAuth } from '@/context/borrower-context';


// export default function Sidebar() {
//   const navigate = useNavigate();

//   const { logout } = useAuth()


//   return (
//     <div className="w-52">
//     <div className="w-52 bg-[#001336] h-screen  py-6 flex flex-col text-[14px] space-y-4 fixed justify-between">
//       <div className="w-52 py-6 flex flex-col px-4">
//       <div
//         className="rounded-3xl bg-white p-4 m-2 hover:bg-gray-100"
//         key={"dashboard"}
//         onClick={() => navigate('/')}
//       >
//         Dashboard
//       </div>
//       <div className="rounded-3xl p-4 m-2 p-2 hover:bg-white text-white hover:text-black" key={"apply-loan"} onClick={() => navigate('/applyLoan')}>
//         Apply Loan
//       </div>
//       <div className="rounded-3xl p-4 m-2 p-2 hover:bg-white text-white hover:text-black" key={"settings"}>
//         Settings
//       </div>
//       </div>
//         <div className="m-2 p-2 hover:bg-gray-900 text-white flex " key={"settings"} onClick={()=> logout()}>
//         <CiLogout className="h-6 w-6"/> <p className="pl-2">Logout</p>
//       </div>
      
//     </div>
//     </div>
//   );
// }


import { useNavigate, useLocation } from "react-router-dom";
import { CiLogout } from "react-icons/ci";
import { useAuth } from "@/context/borrower-context";

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation(); // <-- current route path
  const { logout } = useAuth();

  // Define menu items
  const menuItems = [
    { name: "Dashboard", path: "/" },
    { name: "Apply Loan", path: "/applyLoan" },
    { name: "Settings", path: "" },
  ];

  return (
    <div className="w-52">
      <div className="w-52 bg-[#001336] h-screen py-6 flex flex-col text-[14px] space-y-4 fixed justify-between">
        <div className="w-52 py-6 flex flex-col px-4">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <div
                key={item.path}
                onClick={() => navigate(item.path)}
                className={`rounded-3xl p-4 m-2 cursor-pointer transition-colors duration-200 ${
                  isActive
                    ? "bg-white text-black"
                    : "text-white hover:bg-white hover:text-black"
                }`}
              >
                {item.name}
              </div>
            );
          })}
        </div>

        <div
          className="m-2 p-2 hover:bg-gray-900 text-white flex items-center cursor-pointer"
          onClick={() => logout()}
        >
          <CiLogout className="h-6 w-6" />
          <p className="pl-2">Logout</p>
        </div>
      </div>
    </div>
  );
}
