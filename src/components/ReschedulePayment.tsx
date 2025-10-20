// // src/components/RepaymentSchedule.jsx

// // import React from 'react';
// // import { X } from 'lucide-react'; // Assuming you have lucide-react installed for icons
// // import { cn } from '@/lib/utils'; // Assuming you have your shadcn/ui utils.ts file with cn helper

// // import {
// //   Dialog,
// //   DialogContent,
// //   DialogHeader,
// //   DialogTitle,
// //   DialogClose,
// //   DialogDescription,
// // } from "@/components/ui/dialog";

// // // Helper function to calculate days left and determine tag text
// // const getDueTagInfo = (dueDateStr) => {
// //   const today = new Date();
// //   today.setHours(0, 0, 0, 0); // Normalize today to start of day
// //   const dueDate = new Date(dueDateStr);
// //   dueDate.setHours(0, 0, 0, 0); // Normalize due date to start of day

// //   const diffTime = dueDate.getTime() - today.getTime();
// //   const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); // Round up for "days left"

// //   let tagText = 'UPCOMING';
// //   let isRedTag = false;

// //   if (diffDays === 0) {
// //     tagText = 'DUE TODAY';
// //     isRedTag = true;
// //   } else if (diffDays === 1) {
// //     tagText = '1 DAY LEFT';
// //     isRedTag = true;
// //   } else if (diffDays > 1 && diffDays <= 5) {
// //     tagText = `${diffDays} DAYS LEFT`;
// //     isRedTag = true;
// //   } else if (diffDays < 0) {
// //     tagText = 'OVERDUE'; // Optional: Handle overdue items
// //     isRedTag = true;
// //   }

// //   return { tagText, isRedTag };
// // };

// // // Dummy data for demonstration
// // const dummyRepayments = [
// //   {
// //     id: '1',
// //     bankName: 'IDFC Bank First',
// //     dueDate: '2023-11-20', // Example: will show "OVERDUE" or "UPCOMING" based on today's date
// //     totalAmount: 10000,
// //     interest: '5%',
// //     repaidAmount: 50000,
// //     displayDate: '12/10/2025' // Display date as per your image
// //   },
// //   {
// //     id: '2',
// //     bankName: 'IDFC Bank First',
// //     dueDate: '2023-11-25', // Example: will show "2 DAYS LEFT" if today is Nov 23
// //     totalAmount: 10000,
// //     interest: '5%',
// //     repaidAmount: 50000,
// //     displayDate: '15/10/2025'
// //   },
// //   {
// //     id: '3',
// //     bankName: 'IDFC Bank First',
// //     dueDate: '2023-12-15', // Example: will show "UPCOMING"
// //     totalAmount: 10000,
// //     interest: '5%',
// //     repaidAmount: 50000,
// //     displayDate: '17/10/2025'
// //   },
// // ];

// // const RepaymentSchedule = ({isOpenReschedule, setIsOpenReschedule}:{isOpenReschedule: boolean, setIsOpenReschedule: any}) => {
// //   return (
// //     <Dialog open={isOpenReschedule} onOpenChange={setIsOpenReschedule}>
// //         <DialogContent className="w-1/3 max-w-[400px] rounded-xl border-none bg-white p-6 shadow-lg h-full">
                
// //         </DialogContent>
// //     </Dialog>
// //   );
// // };

// // export default RepaymentSchedule;


// import {useState} from "react";
// import { ChevronRight } from "lucide-react";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogClose,
// } from "@/components/ui/dialog";
// import { cn } from "@/lib/utils";
// import type { IEMI } from "@/types/allTypes";

// // Helper to calculate tag info
// const getDueTagInfo = (dueDateStr: string) => {
//   const today = new Date();
//   today.setHours(0, 0, 0, 0);
//   const dueDate = new Date(dueDateStr);
//   dueDate.setHours(0, 0, 0, 0);

//   const diffTime = dueDate.getTime() - today.getTime();
//   const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

//   let tagText = "UPCOMING";
//   let isRed = false;
//   let isDateTag = false;

//   if (diffDays === 0) {
//     tagText = "DUE TODAY";
//     isRed = true;
//   } else if (diffDays === 1) {
//     tagText = "1 DAY LEFT";
//     isRed = true;
//   } else if (diffDays > 1 && diffDays <= 5) {
//     tagText = `${diffDays} DAYS LEFT`;
//     isRed = true;
//   } else if (diffDays < 0) {
//     tagText = "OVERDUE";
//     isRed = true;
//   } else {
//     isDateTag = true;
//   }

//   return { tagText, isRed, isDateTag };
// };

// // Dummy repayment data
// // const dummyRepayments = [
// //   {
// //     id: "1",
// //     bankName: "IDFC Bank First",
// //     dueDate: "2025-10-11",
// //     totalAmount: 10000,
// //     interest: "5%",
// //     repaidAmount: 50000,
// //     displayDate: "1 DAY LEFT",
// //   },
// //   {
// //     id: "2",
// //     bankName: "IDFC Bank First",
// //     dueDate: "2025-10-28",
// //     totalAmount: 10000,
// //     interest: "5%",
// //     repaidAmount: 50000,
// //     displayDate: "12/10/2025",
// //   },
// //   {
// //     id: "3",
// //     bankName: "IDFC Bank First",
// //     dueDate: "2025-10-15",
// //     totalAmount: 10000,
// //     interest: "5%",
// //     repaidAmount: 50000,
// //     displayDate: "15/10/2025",
// //   },
// //   {
// //     id: "4",
// //     bankName: "IDFC Bank First",
// //     dueDate: "2025-10-17",
// //     totalAmount: 10000,
// //     interest: "5%",
// //     repaidAmount: 50000,
// //     displayDate: "17/10/2025",
// //   },
// // ];

// const RepaymentSchedule = ({
//   isOpenReschedule,
//   setIsOpenReschedule,
//   approvedLoan
// }: {
//   isOpenReschedule: boolean;
//   setIsOpenReschedule: (open: boolean) => void;
//   approvedLoan: any
// }) => {
//     console.log(approvedLoan);
//     const [emi, _setEmi] = useState(approvedLoan.emis);
//     const [rate, _setRate] = useState(approvedLoan.interest_rate);
//   return (
//     <Dialog open={isOpenReschedule} onOpenChange={setIsOpenReschedule}>
//       <DialogContent className="w-full max-w-2xl rounded-2xl border-none bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto">
//         {/* Header */}
//         <DialogHeader className="flex flex-row items-center justify-between">
//           <DialogTitle className="text-2xl font-semibold">
//             Repayment Schedule
//           </DialogTitle>
//           <DialogClose asChild>
//             {/* <button className="p-2 rounded-full hover:bg-gray-100 transition">
//               <X className="h-5 w-5 text-gray-600" />
//             </button> */}
//           </DialogClose>
//         </DialogHeader>

//         {/* Schedule List */}
//         <div className="mt-6 flex flex-col items-center space-y-8">
//           {emi.map((repayment: IEMI, idx:number) => {
//             const { isRed, tagText, _isDateTag } = getDueTagInfo(
//               repayment.due_date
//             );

//             return (
//               <div key={repayment.id} className="relative w-full">
//                 {/* Top Tag */}
//                 <div
//                   className={cn(
//                     "absolute -top-3 left-4 px-3 py-1 text-xs font-semibold rounded-md",
//                     isRed
//                       ? "bg-red-50 text-red-600 border border-red-200"
//                       : "bg-black text-white"
//                   )}
//                 >
//                   {isRed ? tagText : tagText}
//                 </div>

//                 {/* Card */}
//                 <div
//                   className={cn(
//                     "w-full rounded-xl border bg-white p-4 shadow-sm flex flex-col space-y-3 transition hover:shadow-md",
//                     isRed ? "border-red-200" : "border-gray-200"
//                   )}
//                 >
//                   <div className="flex justify-between items-center">
//                     <p className="font-semibold text-gray-900">
//                       HDFC Bank
//                     </p>
//                     <button className="flex items-center text-sm font-medium text-blue-600 hover:underline">
//                       Repay Now
//                       <ChevronRight className="h-4 w-4 ml-1" />
//                     </button>
//                   </div>

//                   <div className="flex justify-between items-center text-sm">
//                     <div>
//                       <p className="font-semibold text-gray-800">
//                         {repayment.total_amount.toLocaleString()}
//                       </p>
//                       <p className="text-xs text-gray-500 uppercase tracking-wide">
//                         Total Amount
//                       </p>
//                     </div>
//                     <div>
//                       <p className="font-semibold text-gray-800">
//                         {rate}
//                       </p>
//                       <p className="text-xs text-gray-500 uppercase tracking-wide">
//                         Interest
//                       </p>
//                     </div>
//                     <div className="text-right">
//                       <p className="font-semibold text-emerald-600">
//                         {repayment.total_amount.toLocaleString()}
//                       </p>
//                       <p className="text-xs text-gray-500 uppercase tracking-wide">
//                         Repaid
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Dotted Line Connector */}
//                 {idx !== emi.length - 1 && (
//                   <div className="absolute left-1/2 -bottom-10 transform -translate-x-1/2 flex flex-col items-center">
//                     <div className="w-1 h-1 bg-gray-400 rounded-full mb-1"></div>
//                     <div className="h-8 border-l-2 border-dotted border-gray-400"></div>
//                     <div className="w-1 h-1 bg-gray-400 rounded-full mt-1"></div>
//                   </div>
//                 )}
//               </div>
//             );
//           })}
//         </div>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default RepaymentSchedule;
