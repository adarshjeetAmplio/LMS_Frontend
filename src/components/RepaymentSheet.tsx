// import { useState } from "react";
// import {
//   Sheet,
//   SheetContent,
//   SheetHeader,
//   SheetTitle,
// } from "@/components/ui/sheet";
// import { MdNavigateNext } from "react-icons/md";
// import type { IEMI, ILoan } from "@/types/allTypes";

// const RepaymentSheet = ({
//   open,
//   setOpen,
//   approvedLoan,
// }: {
//   open: boolean;
//   setOpen: React.Dispatch<React.SetStateAction<boolean>>;
//   approvedLoan: ILoan;
// }) => {
//   console.log(approvedLoan);
//   // const repaymentSchedule = [
//   //     {
//   //         dateLabel: '1 DAY LEFT',
//   //         bank: 'IDFC Bank First',
//   //         totalAmount: '10,000',
//   //         interest: '5%',
//   //         repaid: '50,000',
//   //         isDue: true, // For the distinct styling and badge
//   //         isFirst: true, // For timeline
//   //     },
//   //     {
//   //         dateLabel: '12/10/2025',
//   //         bank: 'IDFC Bank First',
//   //         totalAmount: '10,000',
//   //         interest: '5%',
//   //         repaid: '50,000',
//   //         isDue: false,
//   //     },
//   //     {
//   //         dateLabel: '15/10/2025',
//   //         bank: 'IDFC Bank First',
//   //         totalAmount: '10,000',
//   //         interest: '5%',
//   //         repaid: '50,000',
//   //         isDue: false,
//   //     },
//   //     {
//   //         dateLabel: '17/10/2025',
//   //         bank: 'IDFC Bank First',
//   //         totalAmount: '10,000',
//   //         interest: '5%',
//   //         repaid: '50,000',
//   //         isDue: false,
//   //         isLast: true, // For timeline
//   //     },
//   // ];
//   const [interestRate, setInterestRate] = useState(
//     approvedLoan?.interest_rate || 0
//   );
//   const [emis, setEmis] = useState<IEMI[] | null>(approvedLoan?.emis);
//   // console.log(emis);
//   console.log(interestRate);
//   const RepaymentItem = ({
//     item,
//     hasTimelineConnector,
//   }: {
//     item: IEMI;
//     hasTimelineConnector: boolean;
//   }) => {
//     return (
//       <div className="relative">
//         {/* Date/Status Label */}
//         <div className="flex justify-center mb-3">    
//           <span className="bg-black text-white text-xs font-semibold px-2 py-0.5 rounded">
//             {new Date(item.due_date).toLocaleDateString("en-GB")}Adarsh
//           </span>          
//         </div>
//         <div className="w-full border border-[var(--secondary)] rounded-2xl overflow-hidden z-10">
//           <div className="flex min-h-12 justify-between items-center p-2">
//             <span>IDFC First Bank</span>
//             <span className="flex gap-x-2">
//               <p>Repay now</p>
//               <MdNavigateNext className="h-6 w-6" />
//             </span>
//           </div>

//           <div className="min-h-8 flex justify-between items-center bg-[#FAFAFA] p-2 z-0">
//             <div>
//               <h3>{item.total_amount}</h3>
//               <p className="text-[8px]">TOTAL AMOUNT</p>
//             </div>
//             <div>
//               <h3>{interestRate || 0}%</h3>
//               <p className="text-[8px]">INTEREST</p>
//             </div>
//             <div>
//               <h3>50000</h3>
//               <p className="text-[8px]">REPAID</p>
//             </div>
//           </div>
//         </div>

//         {hasTimelineConnector && (
//           <div className="h-auto flex justify-center items-center p-1">
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               width="7"
//               height="45"
//               viewBox="0 0 7 45"
//               fill="none"
//             >
//               <path
//                 d="M3.5 0.333333C2.02724 0.333333 0.833333 1.52724 0.833333 3C0.833333 4.47276 2.02724 5.66667 3.5 5.66667C4.97276 5.66667 6.16667 4.47276 6.16667 3C6.16667 1.52724 4.97276 0.333333 3.5 0.333333ZM3.5 39.3333C2.02724 39.3333 0.833332 40.5272 0.833332 42C0.833331 43.4728 2.02724 44.6667 3.5 44.6667C4.97276 44.6667 6.16666 43.4728 6.16667 42C6.16667 40.5272 4.97276 39.3333 3.5 39.3333ZM3.5 3L3 3L3 3.975L3.5 3.975L4 3.975L4 3L3.5 3ZM3.5 5.925L3 5.925L3 7.875L3.5 7.875L4 7.875L4 5.925L3.5 5.925ZM3.5 9.825L3 9.825L3 11.775L3.5 11.775L4 11.775L4 9.825L3.5 9.825ZM3.5 13.725L3 13.725L3 15.675L3.5 15.675L4 15.675L4 13.725L3.5 13.725ZM3.5 17.625L3 17.625L3 19.575L3.5 19.575L4 19.575L4 17.625L3.5 17.625ZM3.5 21.525L3 21.525L3 23.475L3.5 23.475L4 23.475L4 21.525L3.5 21.525ZM3.5 25.425L3 25.425L3 27.375L3.5 27.375L4 27.375L4 25.425L3.5 25.425ZM3.5 29.325L3 29.325L3 31.275L3.5 31.275L4 31.275L4 29.325L3.5 29.325ZM3.5 33.225L3 33.225L3 35.175L3.5 35.175L4 35.175L4 33.225L3.5 33.225ZM3.5 37.125L3 37.125L3 39.075L3.5 39.075L4 39.075L4 37.125L3.5 37.125ZM3.5 41.025L3 41.025L3 42L3.5 42L4 42L4 41.025L3.5 41.025Z"
//                 fill="#858699"
//               />
//             </svg>
//           </div>
//         )}
//       </div>
//     );
//   };

//   return (
//     <Sheet open={open} onOpenChange={setOpen}>
//       {/* The className below ensures a clean white background for the sheet content */}
//       <SheetContent
//         className="bg-white p-0 flex flex-col w-full sm:max-w-md"
//         // Set side to right if not default. This component structure typically defaults to right.
//       >
//         {/* Custom Header to match the screenshot (Title + Close X) */}
//         <SheetHeader className="p-6 pb-0">
//           <SheetTitle className="text-xl font-bold text-gray-800 text-left">
//             Repayment Schedule
//           </SheetTitle>
//           {/* The close button 'x' is usually included automatically by the SheetContent component */}
//         </SheetHeader>

//         {/* Main Timeline Content */}
//         <div className="p-6 pt-4 overflow-y-auto flex-grow">
//           {emis &&
//             emis?.length > 0 &&
//             emis.map((item, index) => (
//               <RepaymentItem
//                 key={index}
//                 item={item}
//                 // Render a connector for all items except the last one
//                 hasTimelineConnector={index < emis?.length - 1}
//               />
//             ))}
//         </div>

//         {/* Removed the original description and button from the template */}
//       </SheetContent>
//     </Sheet>
//   );
// };

// export default RepaymentSheet;


// // import { useState, memo } from "react";
// // import {
// //   Sheet,
// //   SheetContent,
// //   SheetHeader,
// //   SheetTitle,
// // } from "@/components/ui/sheet";
// // import { MdNavigateNext } from "react-icons/md";
// // import type { IEMI, ILoan } from "@/types/allTypes";

// // const RepaymentItem = memo(
// //   ({
// //     item,
// //     hasTimelineConnector,
// //     interestRate,
// //     bankName,
// //   }: {
// //     item: IEMI;
// //     hasTimelineConnector: boolean;
// //     interestRate: number;
// //     bankName?: string;
// //   }) => {
// //     return (
// //       <div className="relative">
// //         {/* Outer Card */}
// //         <div className="w-full border border-[var(--secondary)] rounded-2xl overflow-hidden z-10">
// //           {/* Header */}
// //           <div className="flex min-h-12 justify-between items-center p-2">
// //             <span>{bankName || "IDFC First Bank"}</span>
// //             <button
// //               className="flex items-center gap-x-1 text-[var(--primary)] font-medium cursor-pointer hover:opacity-80 transition"
// //               onClick={() => alert(`Repay ${item.total_amount}`)} // Example action
// //             >
// //               <span>Repay now</span>
// //               <MdNavigateNext className="h-5 w-5" />
// //             </button>
// //           </div>

// //           {/* Details */}
// //           <div className="min-h-8 flex justify-between items-center bg-[#FAFAFA] p-2">
// //             <div>
// //               <h3>{Number(item.total_amount).toLocaleString()}</h3>
// //               <p className="text-[8px]">TOTAL AMOUNT</p>
// //             </div>
// //             <div>
// //               <h3>{interestRate}%</h3>
// //               <p className="text-[8px]">INTEREST</p>
// //             </div>
// //             <div>
// //               <h3>{Number(item.repaid_amount || 0).toLocaleString()}</h3>
// //               <p className="text-[8px]">REPAID</p>
// //             </div>
// //           </div>
// //         </div>

// //         {/* Timeline Connector */}
// //         {hasTimelineConnector && (
// //           <div className="h-auto flex justify-center items-center p-1">
// //             <svg
// //               xmlns="http://www.w3.org/2000/svg"
// //               width="7"
// //               height="45"
// //               viewBox="0 0 7 45"
// //               fill="none"
// //             >
// //               <path
// //                 d="M3.5 0.333333C2.02724 0.333333 0.833333 1.52724 0.833333 3C0.833333 4.47276 2.02724 5.66667 3.5 5.66667C4.97276 5.66667 6.16667 4.47276 6.16667 3C6.16667 1.52724 4.97276 0.333333 3.5 0.333333ZM3.5 39.3333C2.02724 39.3333 0.833332 40.5272 0.833332 42C0.833331 43.4728 2.02724 44.6667 3.5 44.6667C4.97276 44.6667 6.16666 43.4728 6.16667 42C6.16667 40.5272 4.97276 39.3333 3.5 39.3333ZM3.5 3L3 3L3 3.975L3.5 3.975L4 3.975L4 3L3.5 3ZM3.5 5.925L3 5.925L3 7.875L3.5 7.875L4 7.875L4 5.925L3.5 5.925ZM3.5 9.825L3 9.825L3 11.775L3.5 11.775L4 11.775L4 9.825L3.5 9.825ZM3.5 13.725L3 13.725L3 15.675L3.5 15.675L4 15.675L4 13.725L3.5 13.725ZM3.5 17.625L3 17.625L3 19.575L3.5 19.575L4 19.575L4 17.625L3.5 17.625ZM3.5 21.525L3 21.525L3 23.475L3.5 23.475L4 23.475L4 21.525L3.5 21.525ZM3.5 25.425L3 25.425L3 27.375L3.5 27.375L4 27.375L4 25.425L3.5 25.425ZM3.5 29.325L3 29.325L3 31.275L3.5 31.275L4 31.275L4 29.325L3.5 29.325ZM3.5 33.225L3 33.225L3 35.175L3.5 35.175L4 35.175L4 33.225L3.5 33.225ZM3.5 37.125L3 37.125L3 39.075L3.5 39.075L4 39.075L4 37.125L3.5 37.125ZM3.5 41.025L3 41.025L3 42L3.5 42L4 42L4 41.025L3.5 41.025Z"
// //                 fill="#858699"
// //               />
// //             </svg>
// //           </div>
// //         )}
// //       </div>
// //     );
// //   }
// // );
// // RepaymentItem.displayName = "RepaymentItem";

// // // ✅ Main Sheet component
// // const RepaymentSheet = ({
// //   open,
// //   setOpen,
// //   approvedLoan,
// // }: {
// //   open: boolean;
// //   setOpen: React.Dispatch<React.SetStateAction<boolean>>;
// //   approvedLoan: ILoan;
// // }) => {
// //   if (!approvedLoan) return null; // safety

// //   const [interestRate] = useState<number>(approvedLoan.interest_rate || 0);
// //   const [emis] = useState<IEMI[]>(approvedLoan.emis || []);

// //   return (
// //     <Sheet open={open} onOpenChange={setOpen}>
// //       <SheetContent className="bg-white p-0 flex flex-col w-full sm:max-w-md">
// //         {/* Header */}
// //         <SheetHeader className="p-6 pb-0">
// //           <SheetTitle className="text-xl font-bold text-gray-800 text-left">
// //             Repayment Schedule
// //           </SheetTitle>
// //         </SheetHeader>

// //         {/* Body */}
// //         <div className="p-6 pt-4 overflow-y-auto flex-grow space-y-4">
// //           {emis.length > 0 ? (
// //             emis.map((item, index) => (
// //               <RepaymentItem
// //                 key={item.id || index}
// //                 item={item}
// //                 hasTimelineConnector={index < emis.length - 1}
// //                 interestRate={interestRate}
// //                 bankName={approvedLoan.bank_name}
// //               />
// //             ))
// //           ) : (
// //             <p className="text-center text-gray-500 text-sm mt-10">
// //               No EMIs found.
// //             </p>
// //           )}
// //         </div>
// //       </SheetContent>
// //     </Sheet>
// //   );
// // };

// // export default RepaymentSheet;