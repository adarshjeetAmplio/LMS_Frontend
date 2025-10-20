import { useState, useEffect } from "react";
import { Button } from "./ui/button";

import { ChevronDown } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogClose,
  DialogDescription,
} from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";

import { X } from "lucide-react";
import { Label } from "@radix-ui/react-label";
import { uploadKycDOC } from "@/common/api";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/context/borrower-context";

const docs = ["Aadhaar Card", "PAN Card", "Driving License"];

export default function UploadKYCDoc() {
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState("");
  const [selectedAddDoc, setSelectedAddDoc] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenAdd, setIsOpenAdd] = useState(false);
  const [fileName, setFileName] = useState("");
  const [addFileName, setAddFileName] = useState("");
  const [haveAdditional, setHaveAdditional] = useState(false);
  const [isOpenAlert, setIsOpenAlert] = useState(false);
  const [showKYCModal, setShowKYCModal] = useState(false);

  const [uploadProgress, setUploadProgress] = useState(0);
  const [_isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null); // To handle upload errors

  const [file, setFile] = useState<File | null>(null);
  const [addFile, setAddFile] = useState<File | null>(null);

  const { user, setUser, loading } = useAuth();

  const navigate = useNavigate();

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

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      setFileName(files[0].name);
      setFile(files[0]);
      // console.log("Selected file:", files[0]);
    } else {
      setFileName("");
      setFile(null);
    }
  };

  const handleAddFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      setAddFileName(files[0].name);
      setAddFile(files[0]);
    } else {
      setAddFileName("");
      setAddFile(null);
    }
  };

  const resetUploadStates = () => {
    setFile(null);
    setAddFile(null);
    setFileName("");
    setAddFileName("");
    setSelectedDoc("");
    setSelectedAddDoc("");
    setHaveAdditional(false);
    setUploadProgress(0);
    setIsUploading(false);
    setUploadError(null);
  };

  const handleHaveAdditional = (e: React.FormEvent) => {
    e.preventDefault();
    setHaveAdditional(true);
  };

  const handleUpload = async () => {
    if (!file || !selectedDoc) {
      alert(
        "Please select a document type and upload a file for the main document."
      );
      return;
    }
    if (haveAdditional && (!addFile || !selectedAddDoc)) {
      alert(
        "Please select a document type and upload a file for the additional document."
      );
      return;
    }

    setUploadError(null); // Clear previous errors
    setIsUploading(true); // Indicate that upload has started
    setUploadProgress(0); // Reset progress bar
    setShowKYCModal(true); // Show the KYC verification modal
    setShowSuccessModal(false); // Ensure success modal is hidden

    const formData = new FormData();

    // Map selectedDoc to appropriate FormData key
    // You'll need to adjust these keys ('aadhaar', 'pan', 'driving_license')
    // based on what your backend expects for each document type.
    const docTypeMap: { [key: string]: string } = {
      "Aadhaar Card": "addhar",
      "PAN Card": "pan",
      "Driving License": "driving_license",
    };

    const mainDocKey = docTypeMap[selectedDoc];
    if (mainDocKey && file) {
      formData.append(mainDocKey, file);
    } else {
      alert("Invalid main document type or file.");
      setShowKYCModal(false);
      setIsUploading(false);
      return;
    }

    if (haveAdditional && addFile && selectedAddDoc) {
      const addDocKey = docTypeMap[selectedAddDoc];
      if (addDocKey) {
        formData.append(addDocKey, addFile);
      } else {
        alert("Invalid additional document type or file.");
        setShowKYCModal(false);
        setIsUploading(false);
        return;
      }
    }

    try {
      // Simulate upload progress
      const totalSteps = 99;
      for (let i = 1; i <= totalSteps; i++) {
        await new Promise((resolve) => setTimeout(resolve, 60)); // Simulate network delay
        setUploadProgress(Math.min(i, 99)); // Progress up to 99%
      }

      // Call your actual API
      const response = await uploadKycDOC(formData);
      // console.log("Upload response:", response);

      // Assuming uploadKycDOC throws an error or returns a non-success status
      // You'll need to check the 'response' structure to determine success.
      // Example: if (response.status === 200) or if (response.data.success)
      if (response && response.success) {
        // Adjust this condition based on your API response
        user && setUser({ ...user, onboardingStatus: "kyc_submitted" });
        setUploadProgress(100); // Complete the progress bar
        setTimeout(() => {
          setShowKYCModal(false);
          setShowSuccessModal(true);
          resetUploadStates(); // Reset form after successful upload
        }, 300); // Small delay to show 100%
      } else {
        throw new Error(response?.message || "Upload failed"); // Adjust error message based on response
      }
    } catch (error: any) {
      console.error("Upload error:", error);
      setUploadError(
        error.message || "Something went wrong while uploading the documents."
      );
      setIsUploading(false);
      setUploadProgress(0); // Reset progress on error
      setShowKYCModal(false); // Hide KYC modal on error
      alert(
        error.message || "Something went wrong while uploading the documents."
      );
    } finally {
      // We keep isUploading true until the modal transition is complete if it's successful,
      // or set it to false immediately on error.
      if (uploadError) {
        setIsUploading(false);
      }
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-lg rounded-xl bg-[#FCFCF9] p-12 border-2 border-[#EAEAEA] ">
        <h1 className="text-2xl font-bold mb-2 text-center">
          Upload KYC Documents
        </h1>
        <div className="mb-6 text-center text-sm text-[#858699]">
          <p>
            Verify your identity to proceed with loan applications. All uploads
            are secure and encrypted
          </p>
        </div>
        <h2 className="font-bold pb-2">DOCUMENTS</h2>

        <form className="space-y-4">
          {/* Full Name */}
          <div className="relative space-y-2 flex flex-col rounded-xl p-2 border border-[var(--border-color)] text-[var(--primary)] bg-white">
            <Label className="text-xs p-0 m-0">Document Type</Label>
            <div
              onClick={() => setIsOpen(!isOpen)}
              className="flex justify-between items-center cursor-pointer text-base border-none focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none shadow-none p-0 m-0 text-[16px]"
            >
              <span className="text-[var(--primary)]">
                {selectedDoc || "Choose Document Type"}
              </span>
              <ChevronDown size={18} className="text-gray-500" />
            </div>

            {isOpen && (
              <div className="absolute top-full left-0 right-0 bg-white border border-[var(--border-color)] mt-1 rounded-lg shadow-md max-h-48 overflow-y-auto z-10">
                {docs.map((doc) => (
                  <div
                    key={doc}
                    onClick={() => {
                      setSelectedDoc(doc);
                      setIsOpen(false);
                    }}
                    className="px-4 py-3 text-sm hover:bg-gray-100 cursor-pointer border-b border-[var(--secondary)] last:border-0"
                  >
                    {doc}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <div className="relative flex flex-col rounded-xl p-2 border border-dashed border-[var(--border-color)] text-[var(--primary)] bg-[#F2F3EE] min-h-20">
              {!fileName ? (
                <>
                  <Label className="text-xs pb-6 m-0 text-[var(--secondary)] font-bold">
                    {selectedDoc || "UPLOAD DOCUMENT"}
                  </Label>
                  <div className="flex justify-between items-center cursor-pointer text-base border-none focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none shadow-none p-0 m-0 text-[16px]">
                    <input
                      id="main-file-upload"
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png"
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      onChange={handleFileChange}
                    />
                    <span className="text-[var(--primary)]">
                      <p className="text-[var(--primary-color)] font-medium text-sm flex">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="22"
                          height="22"
                          viewBox="0 0 22 22"
                          fill="none"
                        >
                          <path
                            d="M15.5003 9.5C18.8141 9.5 21.5003 12.1863 21.5003 15.5C21.5003 18.8137 18.8141 21.5 15.5003 21.5C12.1867 21.5 9.50036 18.8137 9.50036 15.5C9.50036 12.1863 12.1867 9.5 15.5003 9.5ZM15.1192 0.5C18.2258 0.5 20.7442 3.0184 20.7442 6.125V6.86842C20.7442 7.48973 20.2405 7.99342 19.6192 7.99342C18.9979 7.99342 18.4942 7.48973 18.4942 6.86842V6.125C18.4942 4.26104 16.9831 2.75 15.1192 2.75H6.11913C4.25517 2.75 2.74413 4.26104 2.74413 6.125V15.4557C2.74413 17.3196 4.25517 18.8307 6.11913 18.8307H8.07888C8.70021 18.8307 9.20388 19.3343 9.20388 19.9557C9.20388 20.5771 8.70021 21.0807 8.07888 21.0807H6.11913C3.01254 21.0807 0.494141 18.5623 0.494141 15.4557V6.125C0.494141 3.0184 3.01254 0.5 6.11913 0.5H15.1192ZM15.5003 11.3823L15.3478 11.3926C14.8486 11.4603 14.4533 11.8555 14.3857 12.3547L14.3753 12.5073V14.3764L12.5016 14.375L12.3489 14.385C11.8496 14.4522 11.4541 14.847 11.3858 15.3461L11.3754 15.4988L11.3855 15.6515C11.4527 16.1507 11.8474 16.5463 12.3465 16.6145L12.4992 16.625L14.3753 16.6264V18.5054L14.3857 18.6581C14.4533 19.1573 14.8486 19.5524 15.3478 19.6202L15.5003 19.6304L15.653 19.6202C16.1522 19.5524 16.5473 19.1573 16.6151 18.6581L16.6253 18.5054V16.6294L18.4991 16.6313L18.6518 16.6213C19.1512 16.5541 19.5467 16.1593 19.615 15.6602L19.6253 15.5075L19.6153 15.355C19.5481 14.8556 19.1533 14.46 18.6542 14.3918L18.5015 14.3813L16.6253 14.3794V12.5073L16.6151 12.3547C16.5473 11.8555 16.1522 11.4603 15.653 11.3926L15.5003 11.3823Z"
                            fill="black"
                          />
                        </svg>
                        <span>
                          &nbsp;&nbsp;
                          <span className="underline">Click here</span> to
                          browse your library
                        </span>

                        {/* <span className="underline">Click here</span>
                      <span className="text-gray-600 underline-none">
                        &nbsp;to browse your library
                      </span> */}
                      </p>
                    </span>
                  </div>
                </>
              ) : (
                <>
                  <label className="text-xs p-0 m-0 text-[var(--secondary)] font-bold text-base">
                    {selectedDoc || "UPLOAD DOCUMENT"}
                  </label>
                  <div className="flex items-end justify-between p-0 m-0">
                    <div className="flex">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <g filter="url(#filter0_d_2_1631)">
                          <path
                            d="M14.374 2H13.1638H5.87469C5.38997 2 5 2.39732 5 2.89119V20.1209C5 20.6148 5.38997 21.0121 5.87469 21.0121H18.1203C18.6051 21.0121 18.995 20.6148 18.995 20.1209V6.35694L17.1466 4.50854C16.8826 4.24449 14.8829 2 14.374 2Z"
                            fill="white"
                          />
                          <path
                            d="M5.875 2.15039H14.374C14.3936 2.15039 14.45 2.16496 14.5518 2.22559C14.6466 2.28208 14.7609 2.36575 14.8896 2.4707C15.147 2.68053 15.449 2.9658 15.7461 3.26172C16.0426 3.55701 16.3324 3.86037 16.5645 4.10742C16.7941 4.35186 16.9728 4.54607 17.041 4.61426L18.8447 6.41797V20.1211C18.8446 20.5347 18.5193 20.8623 18.1201 20.8623H5.875C5.4758 20.8623 5.15048 20.5347 5.15039 20.1211V2.8916C5.15039 2.47792 5.47575 2.15039 5.875 2.15039Z"
                            stroke="white"
                            stroke-width="0.3"
                          />
                        </g>
                        <path
                          d="M14.8835 2.27437L18.8631 6.09289C19.0395 6.26927 18.9951 6.53106 18.9951 6.77799V7.01709H14.978C14.4257 7.01709 13.978 6.56937 13.978 6.01709V2H14.2171C14.468 2 14.7071 2.09799 14.8835 2.27437Z"
                          fill="#5F605B"
                        />
                        <defs>
                          <filter
                            id="filter0_d_2_1631"
                            x="-1"
                            y="-3"
                            width="25.9951"
                            height="31.0122"
                            filterUnits="userSpaceOnUse"
                            color-interpolation-filters="sRGB"
                          >
                            <feFlood
                              flood-opacity="0"
                              result="BackgroundImageFix"
                            />
                            <feColorMatrix
                              in="SourceAlpha"
                              type="matrix"
                              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                              result="hardAlpha"
                            />
                            <feOffset dy="1" />
                            <feGaussianBlur stdDeviation="3" />
                            <feComposite in2="hardAlpha" operator="out" />
                            <feColorMatrix
                              type="matrix"
                              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.07 0"
                            />
                            <feBlend
                              mode="normal"
                              in2="BackgroundImageFix"
                              result="effect1_dropShadow_2_1631"
                            />
                            <feBlend
                              mode="normal"
                              in="SourceGraphic"
                              in2="effect1_dropShadow_2_1631"
                              result="shape"
                            />
                          </filter>
                        </defs>
                      </svg>
                      <span className="text-sm text-[var(--secondary)] mt-1 font-medium text-[12px]">
                        {(() => {
                          const dotIndex = fileName.lastIndexOf(".");
                          if (dotIndex === -1)
                            return fileName.length > 23
                              ? fileName.slice(0, 20) + "..."
                              : fileName;

                          const namePart = fileName.slice(0, dotIndex);
                          const extPart = fileName.slice(dotIndex); // includes the dot and extension

                          return namePart.length > 23
                            ? `${namePart.slice(0, 20)}...${extPart}`
                            : fileName;
                        })()}
                      </span>
                    </div>
                    <div className="text-sm text-[var(--secondary)] mt-1 font-medium text-[12px] flex flex-col justify-end items-end  cursor-pointer">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <path
                          d="M7 17L17 7"
                          stroke="black"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                        <path
                          d="M7 7H17V17"
                          stroke="black"
                          stroke-width="2"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                      <p className="text-sm text-[var(--primary)] mt-1 font-medium text-[12px] underline">
                        UPLOAD ANOTHER
                      </p>
                      <input
                        id="main-file-upload-again"
                        type="file"
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        onChange={handleFileChange}
                        accept=".pdf,.jpg,.jpeg,.png"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>
            <p className="text-xs text-gray-500 m-0 p-1 pl-2">
              Files Supported: PDF, JPG, JPEG, PNG
            </p>
          </div>

          {/* Additional section */}
          {haveAdditional && (
            <>
              <div className="flex justify-between items-center">
                <h2 className="font-bold pt-2 text-[14px]">
                  ADDITIONAL DOCUMENTS
                </h2>
                <button
                  className="flex items-center space-x-1 cursor-pointer"
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsOpenAlert(true);
                  }}
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="12"
                    height="13"
                    viewBox="0 0 12 13"
                    fill="none"
                  >
                    <path
                      fill-rule="evenodd"
                      clip-rule="evenodd"
                      d="M3.59159 4.5718V10.0252C3.59159 10.2804 3.69556 10.5261 3.87513 10.7057C4.0547 10.8853 4.30044 10.9892 4.55562 10.9892H8.4023C8.65748 10.9892 8.90321 10.8853 9.08279 10.7057C9.26236 10.5261 9.36633 10.2804 9.36633 10.0252V4.5718H3.59159ZM5.18886 5.85717V9.70384C5.18886 9.88342 5.33063 10.0252 5.5102 10.0252C5.68978 10.0252 5.83155 9.88342 5.83155 9.70384V5.85717C5.83155 5.6776 5.68978 5.53583 5.5102 5.53583C5.33063 5.53583 5.18886 5.6776 5.18886 5.85717ZM7.11692 5.85717V9.70384C7.11692 9.88342 7.25869 10.0252 7.43826 10.0252C7.61784 10.0252 7.75961 9.88342 7.75961 9.70384V5.85717C7.75961 5.6776 7.61784 5.53583 7.43826 5.53583C7.25869 5.53583 7.11692 5.6776 7.11692 5.85717ZM4.86752 3.29587H3.2608C3.08122 3.29587 2.93945 3.43764 2.93945 3.61722C2.93945 3.79679 3.08122 3.93856 3.2608 3.93856H9.67822C9.85779 3.93856 9.99956 3.79679 9.99956 3.61722C9.99956 3.43764 9.85779 3.29587 9.67822 3.29587H8.08095V2.97453C8.08095 2.44526 7.64619 2.0105 7.11692 2.0105H5.83155C5.30227 2.0105 4.86752 2.44526 4.86752 2.97453V3.29587ZM7.43826 2.97453V3.29587H5.5102V2.97453C5.5102 2.79495 5.65197 2.65319 5.83155 2.65319H7.11692C7.2965 2.65319 7.43826 2.79495 7.43826 2.97453Z"
                      fill="#F23E57"
                    />
                  </svg>
                  <p className="text-[#F23E57] text-[12px]">Remove</p>
                </button>
              </div>

              <div className="relative space-y-2 flex flex-col rounded-xl p-2 border border-[var(--border-color)] text-[var(--primary)] bg-white">
                <label className="text-xs p-0 m-0">Document Type</label>
                <div
                  onClick={() => setIsOpenAdd(!isOpenAdd)}
                  className="flex justify-between items-center cursor-pointer text-base border-none focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none shadow-none p-0 m-0 text-[16px]"
                >
                  <span className="text-[var(--primary)]">
                    {selectedAddDoc || "Choose Document Type"}
                  </span>
                  <ChevronDown size={18} className="text-gray-500" />
                </div>

                {isOpenAdd && (
                  <div className="absolute top-full left-0 right-0 bg-white border border-[var(--border-color)] mt-1 rounded-lg shadow-md max-h-48 overflow-y-auto z-10">
                    {docs
                      .filter((doc) => doc !== selectedDoc)
                      .map((doc) => (
                        <div
                          key={doc}
                          onClick={() => {
                            setSelectedAddDoc(doc);
                            setIsOpenAdd(false);
                          }}
                          className="px-4 py-3 text-sm hover:bg-gray-100 cursor-pointer border-b border-[var(--secondary)] last:border-0"
                        >
                          {doc}
                        </div>
                      ))}
                  </div>
                )}
              </div>

              <div className="relative flex flex-col rounded-xl p-2 border border-dashed border-[var(--border-color)] text-[var(--primary)] bg-[#F2F3EE] min-h-20">
                {!addFileName ? (
                  <>
                    <label className="text-xs pb-6 m-0 text-[var(--secondary)] font-bold">
                      {selectedAddDoc || "UPLOAD DOCUMENT"}
                    </label>
                    <div className="flex justify-between items-center cursor-pointer text-base border-none focus-visible:ring-0 focus-visible:ring-offset-0 focus:outline-none shadow-none p-0 m-0 text-[16px]">
                      <input
                        id="file-upload"
                        type="file"
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        onChange={handleAddFileChange}
                      />
                      <span className="text-[var(--primary)]">
                        <p className="text-[var(--primary-color)] font-medium text-sm flex">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="22"
                            height="22"
                            viewBox="0 0 22 22"
                            fill="none"
                          >
                            <path
                              d="M15.5003 9.5C18.8141 9.5 21.5003 12.1863 21.5003 15.5C21.5003 18.8137 18.8141 21.5 15.5003 21.5C12.1867 21.5 9.50036 18.8137 9.50036 15.5C9.50036 12.1863 12.1867 9.5 15.5003 9.5ZM15.1192 0.5C18.2258 0.5 20.7442 3.0184 20.7442 6.125V6.86842C20.7442 7.48973 20.2405 7.99342 19.6192 7.99342C18.9979 7.99342 18.4942 7.48973 18.4942 6.86842V6.125C18.4942 4.26104 16.9831 2.75 15.1192 2.75H6.11913C4.25517 2.75 2.74413 4.26104 2.74413 6.125V15.4557C2.74413 17.3196 4.25517 18.8307 6.11913 18.8307H8.07888C8.70021 18.8307 9.20388 19.3343 9.20388 19.9557C9.20388 20.5771 8.70021 21.0807 8.07888 21.0807H6.11913C3.01254 21.0807 0.494141 18.5623 0.494141 15.4557V6.125C0.494141 3.0184 3.01254 0.5 6.11913 0.5H15.1192ZM15.5003 11.3823L15.3478 11.3926C14.8486 11.4603 14.4533 11.8555 14.3857 12.3547L14.3753 12.5073V14.3764L12.5016 14.375L12.3489 14.385C11.8496 14.4522 11.4541 14.847 11.3858 15.3461L11.3754 15.4988L11.3855 15.6515C11.4527 16.1507 11.8474 16.5463 12.3465 16.6145L12.4992 16.625L14.3753 16.6264V18.5054L14.3857 18.6581C14.4533 19.1573 14.8486 19.5524 15.3478 19.6202L15.5003 19.6304L15.653 19.6202C16.1522 19.5524 16.5473 19.1573 16.6151 18.6581L16.6253 18.5054V16.6294L18.4991 16.6313L18.6518 16.6213C19.1512 16.5541 19.5467 16.1593 19.615 15.6602L19.6253 15.5075L19.6153 15.355C19.5481 14.8556 19.1533 14.46 18.6542 14.3918L18.5015 14.3813L16.6253 14.3794V12.5073L16.6151 12.3547C16.5473 11.8555 16.1522 11.4603 15.653 11.3926L15.5003 11.3823Z"
                              fill="black"
                            />
                          </svg>
                          <span>
                            &nbsp;&nbsp;
                            <span className="underline">Click here</span> to
                            browse your library
                          </span>
                        </p>
                      </span>
                    </div>
                  </>
                ) : (
                  <>
                    <label className="text-xs p-0 m-0 text-[var(--secondary)] font-bold text-base">
                      {selectedAddDoc || "UPLOAD DOCUMENT"}
                    </label>
                    <div className="flex items-end justify-between p-0 m-0">
                      <div className="flex">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <g filter="url(#filter0_d_2_1631)">
                            <path
                              d="M14.374 2H13.1638H5.87469C5.38997 2 5 2.39732 5 2.89119V20.1209C5 20.6148 5.38997 21.0121 5.87469 21.0121H18.1203C18.6051 21.0121 18.995 20.6148 18.995 20.1209V6.35694L17.1466 4.50854C16.8826 4.24449 14.8829 2 14.374 2Z"
                              fill="white"
                            />
                            <path
                              d="M5.875 2.15039H14.374C14.3936 2.15039 14.45 2.16496 14.5518 2.22559C14.6466 2.28208 14.7609 2.36575 14.8896 2.4707C15.147 2.68053 15.449 2.9658 15.7461 3.26172C16.0426 3.55701 16.3324 3.86037 16.5645 4.10742C16.7941 4.35186 16.9728 4.54607 17.041 4.61426L18.8447 6.41797V20.1211C18.8446 20.5347 18.5193 20.8623 18.1201 20.8623H5.875C5.4758 20.8623 5.15048 20.5347 5.15039 20.1211V2.8916C5.15039 2.47792 5.47575 2.15039 5.875 2.15039Z"
                              stroke="white"
                              stroke-width="0.3"
                            />
                          </g>
                          <path
                            d="M14.8835 2.27437L18.8631 6.09289C19.0395 6.26927 18.9951 6.53106 18.9951 6.77799V7.01709H14.978C14.4257 7.01709 13.978 6.56937 13.978 6.01709V2H14.2171C14.468 2 14.7071 2.09799 14.8835 2.27437Z"
                            fill="#5F605B"
                          />
                          <defs>
                            <filter
                              id="filter0_d_2_1631"
                              x="-1"
                              y="-3"
                              width="25.9951"
                              height="31.0122"
                              filterUnits="userSpaceOnUse"
                              color-interpolation-filters="sRGB"
                            >
                              <feFlood
                                flood-opacity="0"
                                result="BackgroundImageFix"
                              />
                              <feColorMatrix
                                in="SourceAlpha"
                                type="matrix"
                                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                                result="hardAlpha"
                              />
                              <feOffset dy="1" />
                              <feGaussianBlur stdDeviation="3" />
                              <feComposite in2="hardAlpha" operator="out" />
                              <feColorMatrix
                                type="matrix"
                                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.07 0"
                              />
                              <feBlend
                                mode="normal"
                                in2="BackgroundImageFix"
                                result="effect1_dropShadow_2_1631"
                              />
                              <feBlend
                                mode="normal"
                                in="SourceGraphic"
                                in2="effect1_dropShadow_2_1631"
                                result="shape"
                              />
                            </filter>
                          </defs>
                        </svg>
                        <span className="text-sm text-[var(--secondary)] mt-1 font-medium text-[12px]">
                          {(() => {
                            const dotIndex = addFileName.lastIndexOf(".");
                            if (dotIndex === -1)
                              return addFileName.length > 23
                                ? addFileName.slice(0, 20) + "..."
                                : addFileName;

                            const namePart = addFileName.slice(0, dotIndex);
                            const extPart = addFileName.slice(dotIndex); // includes the dot and extension

                            return namePart.length > 23
                              ? `${namePart.slice(0, 20)}...${extPart}`
                              : addFileName;
                          })()}
                        </span>
                      </div>
                      <div className="text-sm text-[var(--secondary)] mt-1 font-medium text-[12px] flex flex-col justify-end items-end  cursor-pointer">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                        >
                          <path
                            d="M7 17L17 7"
                            stroke="black"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                          <path
                            d="M7 7H17V17"
                            stroke="black"
                            stroke-width="2"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                          />
                        </svg>
                        <p className="text-sm text-[var(--primary)] mt-1 font-medium text-[12px] underline">
                          UPLOAD ANOTHER
                        </p>
                        <input
                          id="file-upload"
                          type="file"
                          className="absolute inset-0 opacity-0 cursor-pointer"
                          onChange={handleAddFileChange}
                        />
                      </div>
                    </div>
                  </>
                )}
              </div>
            </>
          )}

          <div className="text-right">
            <button
              type="button"
              className="text-[var(--primary)] text-sm font-medium flex items-center float-right cursor-pointer"
              onClick={handleHaveAdditional}
            >
              <span className="text-xl mr-1">+</span> Add More Documents
            </button>
          </div>

          {/* Submit Button */}
          <Button
            type="button"
            size={"lg"}
            className={`w-full bg-[#f3f3f3] py-2 text-white px-3 h-12 font-bold mt-8 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 cursor-pointer ${
              fileName ? "bg-[var(--primary)]" : ""
            }`}
            onClick={handleUpload}
          >
            Save
          </Button>
        </form>
      </div>
      {showKYCModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md mx-auto p-0 relative flex flex-col">
            <div className="flex items-center justify-between border-b border-gray-200 px-8 pt-8 pb-4">
              <h2 className="text-2xl font-bold w-full text-center">
                KYC Verification
              </h2>
              <button
                className="absolute right-6 top-6 text-gray-500 text-xl"
                onClick={() => setShowKYCModal(false)}
              >
                &times;
              </button>
            </div>
            <div className="flex flex-col items-center justify-center px-8 py-8">
              <p className="text-center text-gray-700 mb-2">
                Your documents are being uploaded.
              </p>
              <div className="my-6">
                <svg
                  width="80"
                  height="80"
                  viewBox="0 0 80 80"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="40" cy="40" r="40" fill="#F5F5F5" />
                  <rect
                    x="25"
                    y="30"
                    width="30"
                    height="35"
                    rx="5"
                    fill="white"
                    stroke="#EAEAEA"
                    strokeWidth="2"
                  />
                  <rect
                    x="32"
                    y="38"
                    width="16"
                    height="3"
                    rx="1.5"
                    fill="#EAEAEA"
                  />
                  <rect
                    x="32"
                    y="44"
                    width="16"
                    height="3"
                    rx="1.5"
                    fill="#EAEAEA"
                  />
                  <rect
                    x="32"
                    y="50"
                    width="10"
                    height="3"
                    rx="1.5"
                    fill="#EAEAEA"
                  />
                </svg>
              </div>
              <p className="text-center text-gray-500 mb-6">
                Hang tight – this usually takes under a minute.
              </p>
              <div className="w-full flex flex-col items-center">
                <div className="w-full h-3 rounded-full bg-gray-200 overflow-hidden mb-2">
                  <div
                    className="h-full bg-[#A3A3C2] rounded-full transition-all duration-500"
                    style={{ width: `${uploadProgress}%` }}
                  ></div>
                </div>
                <span className="text-center text-[#6B6B8D] font-semibold text-base">
                  <span className="font-bold">{uploadProgress}%</span>{" "}
                  <span className="italic">processed...</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md mx-auto p-0 relative flex flex-col">
            <div className="flex items-center justify-between border-b border-gray-200 px-8 pt-8 pb-4">
              <h2 className="text-2xl font-bold w-full text-center">
                Document Uploaded!
              </h2>
              <button
                className="absolute right-6 top-6 text-gray-500 text-xl"
                onClick={() => navigate("/approvalPending")}
              >
                &times;
              </button>
            </div>
            <div className="flex flex-col items-center justify-center px-8 py-8 pt-2">
              <p className="text-center text-gray-700">
                It will be reviewed shortly.
              </p>
              <div className="my-1">
                <img src="/uploadSuccess.png" alt="success image" />
              </div>
              <div className="w-full flex flex-col items-center">
                <Button
                  type="button"
                  size={"lg"}
                  className={`w-full bg-[var(--primary)] py-2 text-white px-3 h-12 font-bold mt-2 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 cursor-pointer`}
                  onClick={() => navigate("/approvalPending")}
                >
                  Okay
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
      {isOpenAlert && (
        <Dialog open={isOpenAlert} onOpenChange={setIsOpenAlert}>
          <DialogContent className="w-[90%] max-w-sm rounded-xl border-none bg-white p-6 shadow-lg">
            <DialogHeader className="relative text-center">
              <DialogClose className="absolute -right-2 -top-2 rounded-sm opacity-70 transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                <X className="h-4 w-4 text-gray-500" />
                <span className="sr-only">Close</span>
              </DialogClose>
              <DialogDescription
                className="text-[20px] text-gray-600 flex justify-center items-center"
                style={{ fontFamily: "var(--font-family)" }}
              >
                Are you sure that you want to delete the attached document?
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
                onClick={() => {
                  setIsOpenAlert(false);
                  setHaveAdditional(false);
                  setSelectedAddDoc("");
                  setAddFileName("");
                }}
              >
                Yes, Confirm
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
