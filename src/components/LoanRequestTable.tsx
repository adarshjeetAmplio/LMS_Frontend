import { useState } from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogHeader,
    DialogClose,
    DialogDescription,
} from "@/components/ui/dialog";
import { X } from "lucide-react";
import { useAuth } from '@/context/borrower-context';
import { admin_processLoan } from "@/common/api";
import type { ILoan } from "@/types/allTypes";

export default function LoanRequestsTable({ loans }: {loans: ILoan[]}) {
    const [isOpenAlert, setIsOpenAlert] = useState(false);
    const [isOpenRejection, setIsOpenRejection] = useState(false);
    const [loanToApprove, setLoanToApprove] = useState<ILoan | null>(null);
    const [reason, setReason] = useState("");

    const { user } = useAuth();

    const handleLoanApproval = async (e: React.MouseEvent<HTMLButtonElement>, status: string) => {
        e.preventDefault();
        // console.log("This loan is process by Approve this loan:", loanToApprove);
        // console.log("Change status to ", status);
        setIsOpenAlert(false);
        if (user && loanToApprove) {
            // console.log(user);
            // console.log(reason);
            await admin_processLoan({ loanId: loanToApprove.id, approved_by: user._id, status, reason })
            // console.log(loanProcessedData);
        }
        if (status === "approved") {
            setIsOpenAlert(false);
        }
        else if (status === "rejected") {
            setIsOpenRejection(false);
        }
        setReason("");
    }

    const handleConfirmation = (loan: ILoan, status: string) => {
        // console.log("please confirm")
        setLoanToApprove(loan)
        if (status === "approved") {
            setIsOpenAlert(true);
        } else if (status === "rejected") {
            setIsOpenRejection(true);
        }
    }

    return (
        // <div className="rounded-2xl border border-[var(--secondary)] shadow-sm bg-white h-[450px]">
        //   <Table className="h-[450px] overflow-y scroll">
        //     <TableHeader className="sticky top-0 z-10">
        //       <TableRow className="text-[var(--secondary)]">
        //         <TableHead className="border border-green-400 w-1/4">
        //           Borrowers Name
        //         </TableHead>
        //         <TableHead className="border border-yellow-400 w-1/4">
        //           Application Date
        //         </TableHead>
        //         <TableHead className="w-1/4">Amount</TableHead>
        //         <TableHead className="w-1/4">Actions</TableHead>
        //       </TableRow>
        //     </TableHeader>

        //     <TableBody>
        //       {data.map((item, index) => (
        //         <TableRow key={index} className="hover:bg-gray-50 text-[var(--primary)]">
        //           <TableCell className="font-medium cursor-pointer underline w-1/4">
        //             {item.name}
        //           </TableCell>
        //           <TableCell className="w-1/4">{item.date}</TableCell>
        //           <TableCell className="w-1/4">{item.amount}</TableCell>
        //           <TableCell>
        //             <div className="flex gap-2">
        //               <Button
        //                 variant="secondary"
        //                 className="bg-gray-200 hover:bg-gray-200 rounded-full h-7 px-3 text-sm"
        //               >
        //                 Approve
        //               </Button>
        //               <Button
        //                 variant="secondary"
        //                 className="bg-gray-200 hover:bg-gray-200 rounded-full h-7 px-3 text-sm"
        //               >
        //                 Reject
        //               </Button>
        //               <Button
        //                 variant="secondary"
        //                 className="bg-gray-200 hover:bg-gray-200 rounded-full h-7 px-3 text-sm"
        //               >
        //                 Create Report
        //               </Button>
        //             </div>
        //           </TableCell>
        //         </TableRow>
        //       ))}
        //     </TableBody>
        //   </Table>
        // </div>


        //     <div className="max-h-[500px] overflow-y-auto rounded-2xl border border-[var(--secondary)] shadow-sm bg-white">
        //   <Table className="min-w-full">
        //     <TableHeader className="">
        //       <TableRow className="text-[var(--secondary)]">
        //         <TableHead className="sticky top-0 bg-white z-10 w-1/4">
        //           Borrowers Name
        //         </TableHead>
        //         <TableHead className="sticky top-0 bg-white z-10 w-1/4">
        //           Application Date
        //         </TableHead>
        //         <TableHead className="sticky top-0 bg-white z-10 w-1/4">Amount</TableHead>
        //         <TableHead className="sticky top-0 bg-white z-10 w-1/4 text-center">Actions</TableHead>
        //       </TableRow>
        //     </TableHeader>

        //     <TableBody>
        //       {loans.map((item, index) => (
        //         <TableRow
        //           key={index}
        //           className="hover:bg-gray-50 text-[var(--primary)]"
        //         >
        //           <TableCell className="font-medium cursor-pointer underline w-1/4">
        //             {item.user_name}
        //           </TableCell>
        //           <TableCell className="w-1/4">{new Date(item.CreatedAt).toLocaleDateString("en-GB")}</TableCell>
        //           <TableCell className="w-1/4">{item.loan_amount}</TableCell>
        //           <TableCell className="font-medium">
        //             <div className="flex gap-2">
        //               <Button className="bg-[#F3F3F3] hover:bg-gray-100 rounded-full h-7 px-3">
        //                 Approve
        //               </Button>
        //               <Button className="bg-[#F3F3F3] hover:bg-gray-100 rounded-full h-7 px-3">
        //                 Reject
        //               </Button>
        //               <Button className="bg-[#F3F3F3] hover:bg-gray-100 rounded-full h-7 px-3">
        //                 Create Report
        //               </Button>
        //             </div>
        //           </TableCell>
        //         </TableRow>
        //       ))}
        //     </TableBody>
        //   </Table>
        // </div>


        <div className="max-h-[500px] overflow-y-auto rounded-2xl border border-[var(--secondary)] shadow-sm bg-white">
            <Table className="min-w-full">
                <TableHeader>
                    <TableRow className="text-[var(--secondary)]">
                        <TableHead className="sticky top-0 bg-white z-10 w-1/4 flex justify-center items-center pl-18">
                            Borrower's Name <span className="pl-2"><svg xmlns="http://www.w3.org/2000/svg" width="12" height="9" viewBox="0 0 12 9" fill="none">
  <path d="M7.7999 7.3C8.13127 7.3 8.3999 7.56863 8.3999 7.9C8.3999 8.23137 8.13127 8.5 7.7999 8.5H4.1999C3.86853 8.5 3.5999 8.23137 3.5999 7.9C3.5999 7.56863 3.86853 7.3 4.1999 7.3H7.7999ZM9.3999 3.9C9.73127 3.9 9.9999 4.16863 9.9999 4.5C9.9999 4.83137 9.73127 5.1 9.3999 5.1H2.5999C2.26853 5.1 1.9999 4.83137 1.9999 4.5C1.9999 4.16863 2.26853 3.9 2.5999 3.9H9.3999ZM10.9999 0.5C11.3313 0.5 11.5999 0.768629 11.5999 1.1C11.5999 1.43137 11.3313 1.7 10.9999 1.7H0.999902C0.668532 1.7 0.399902 1.43137 0.399902 1.1C0.399902 0.768629 0.668532 0.5 0.999902 0.5H10.9999Z" fill="#858699"/>
</svg></span>
                            
                        </TableHead>
                        <TableHead className="sticky top-0 bg-white z-10 w-1/4">
                            Application Date
                        </TableHead>
                        <TableHead className="sticky top-0 bg-white z-10 w-1/4">Amount</TableHead>
                        {loans.length != 0 && loans[0].status === "rejected" && <TableHead className="sticky top-0 bg-white z-10 w-1/4">Reason</TableHead>}
                        <TableHead className="sticky top-0 bg-white z-10 w-1/4 text-center">Actions</TableHead>
                    </TableRow>
                </TableHeader>

                <TableBody>
                    {loans.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={4} className="text-center text-gray-500 py-6">
                                No loans found
                            </TableCell>
                        </TableRow>
                    ) : (
                        loans.map((item: ILoan, index) => (
                            <TableRow
                                key={index}
                                className="hover:bg-gray-50 text-[var(--primary)]"
                            >
                                <TableCell className="font-medium cursor-pointer underline w-1/4">
                                    {item.user_name}
                                </TableCell>
                                <TableCell className="w-1/4">
                                    {new Date(item.CreatedAt).toLocaleDateString("en-GB")}
                                </TableCell>
                                <TableCell className="w-1/4">{item.loan_amount}</TableCell>
                                {item.status === "rejected" && <TableCell className="w-1/4">{item.reason || "NA"}</TableCell>}
                                <TableCell className="font-medium">
                                    {item.status === "pending" ? (
                                        <div className="flex gap-2 justify-center">
                                            <Button className="bg-[#F3F3F3] hover:bg-gray-100 rounded-full h-7 px-3 cursor-pointer"
                                                onClick={() => handleConfirmation(item, "approved")}
                                            >
                                                Approve
                                            </Button>
                                            <Button className="bg-[#F3F3F3] hover:bg-gray-100 rounded-full h-7 px-3 cursor-pointer"
                                                onClick={() => handleConfirmation(item, "rejected")}
                                            >
                                                Reject
                                            </Button>
                                            <Button className="bg-[#F3F3F3] hover:bg-gray-100 rounded-full h-7 px-3">
                                                Create Report
                                            </Button>
                                        </div>
                                    ) : (
                                        <div className="flex gap-2 justify-center">
                                            <Button className={`rounded-full h-7 px-3 w-24 ${item.status === "approved"? "bg-green-300":"bg-red-400"}`}
                                            >
                                                {item.status
                                                    ? item.status.charAt(0).toUpperCase() + item.status.slice(1)
                                                    : "NA"}
                                            </Button>
                                        </div>
                                    )

                                    }

                                </TableCell>
                            </TableRow>
                        ))
                    )}
                </TableBody>
            </Table>


            {isOpenAlert && (
                <Dialog open={isOpenAlert} onOpenChange={setIsOpenAlert}>
                    <DialogContent className="w-[90%] max-w-sm rounded-xl border-none bg-white p-6 shadow-lg">
                        <DialogHeader className="relative text-center">
                            <DialogClose className="absolute -right-2 -top-2 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                                <X className="h-4 w-4 text-gray-500" onClick={() => setIsOpenAlert(false)} />
                                <span className="sr-only">Close</span>
                            </DialogClose>
                            <DialogDescription
                                className="text-[20px] text-gray-600 flex justify-center items-center"
                                style={{ fontFamily: "var(--font-family)" }}
                            >
                                Are you sure that you want to approve the application?
                            </DialogDescription>
                        </DialogHeader>
                        <div className="flex space-x-2 m-0 p-0 !py-0">
                            <Button
                                className="h-12 w-1/2 bg-white hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 text-[var(--primary)] border border-[var(--primary)] rounded-[70px]"
                                onClick={() => setIsOpenAlert(false)}
                            >
                                No, Go Back
                            </Button>
                            <Button
                                className="h-12 w-1/2 bg-[var(--primary)] text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 rounded-[70px]"
                                onClick={(e) => { handleLoanApproval(e, "approved") }}
                            >
                                Yes, Confirm
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            )}

            {/* {isOpenRejection && (
                <Dialog open={isOpenRejection} onOpenChange={setIsOpenRejection}>
                    <DialogContent className="w-[90%] max-w-sm rounded-xl border-none bg-white p-6 shadow-lg">
                        <DialogHeader className="relative text-center">
                            <DialogClose className="absolute -right-2 -top-2 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                                <X className="h-4 w-4 text-gray-500" onClick={() => setIsOpenAlert(false)} />
                                <span className="sr-only">Close</span>
                            </DialogClose>
                            <DialogDescription
                                className="text-[20px] text-gray-600 flex justify-center items-center"
                                style={{ fontFamily: "var(--font-family)" }}
                            >
                                Reason Of Rejection
                            </DialogDescription>
                        </DialogHeader>
                        <div className="flex space-x-2 m-0 p-0 !py-0">
                            <Button
                                className="h-12 w-1/2 bg-white hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 text-[var(--primary)] border border-[var(--primary)] rounded-[70px]"
                                onClick={() => setIsOpenAlert(false)}
                            >
                                Cancel
                            </Button>
                            <Button
                                className="h-12 w-1/2 bg-[var(--primary)] text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 rounded-[70px]"
                                onClick={(e) => { handleLoanApproval(e, "approved") }}
                            >
                                Confirm
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            )} */}



            {isOpenRejection && (
                <Dialog open={isOpenRejection} onOpenChange={setIsOpenRejection}>
                    <DialogContent className="w-[90%] max-w-md rounded-2xl border-none bg-white p-6 shadow-lg">
                        {/* Header */}
                        <DialogHeader className="relative">
                            <DialogClose
                                className="absolute right-4 top-4 opacity-70 hover:opacity-100 focus:outline-none"
                                onClick={() => setIsOpenRejection(false)}
                            >
                                {/* <X className="h-5 w-5 text-gray-500" /> */}
                            </DialogClose>
                            <DialogTitle className="text-lg font-medium text-gray-900 text-left">
                                Reason for rejection
                            </DialogTitle>
                        </DialogHeader>

                        {/* Input field */}
                        <div className="mt-3">
                            <input
                                type="text"
                                placeholder="Enter reason here."
                                className="w-full rounded-md border border-gray-300 px-3 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-black"
                                value={reason}
                                onChange={(e) => setReason(e.target.value)}
                            />
                        </div>

                        {/* Buttons */}
                        <div className="flex space-x-2 m-0 p-0 !py-0">
                            <Button
                                className="h-12 w-1/2 bg-white hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 text-[var(--primary)] border border-[var(--primary)] rounded-[70px]"
                                onClick={() => setIsOpenRejection(false)}
                            >
                                Cancel
                            </Button>
                            <Button
                                className="h-12 w-1/2 bg-[var(--primary)] text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 rounded-[70px]"
                                onClick={(e) => { handleLoanApproval(e, "rejected") }}
                            >
                                Confirm
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>
            )}

        </div>


    );
}
