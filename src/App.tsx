
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from 'react-hot-toast';
import Login from '@/components/Login';
import SignUpPage from '@/components/Signup';
import { OtpForm } from "./components/OTPForm";
import  ProfileSetupForm  from "./components/SetupProfile";
import UploadKYCDoc from "./components/UploadKYCDoc";
import Dashboard from "./components/Dashboard";
import AdminDashboard from "./components/AdminDashboard";
import ApplyLoan from "./components/ApplyLoan";
import { AuthProvider } from './context/borrower-context';
import { useState } from "react";
import WaitingScreen from "./components/WaitingScreen";
import Repayment from "./components/Repayment";
function App() {
  // const [contextEmail, setContextEmail] = useState("");
  const [_contextMobile, setContextMobile] = useState("");
  const [contextIdentifier, setContextIdentifier] = useState("");
  return (
    <BrowserRouter>
      <AuthProvider>
        {/* react-hot-toast container */}
        <Toaster position="top-center" />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login setContextIdentifier={setContextIdentifier} />} />

          <Route path="/signup" element={<SignUpPage setContextMobile={setContextMobile}/>} />
          <Route path="/otpForm" element={<OtpForm contextIdentifier={contextIdentifier} />} />
          <Route path="/setupProfile" element={<ProfileSetupForm />} />
          <Route path="/uploadKYCDoc" element={<UploadKYCDoc />} />
          <Route path="/adminDashboard" element={<AdminDashboard />} />
          <Route path="/applyLoan" element={<ApplyLoan />} />
          <Route path="/approvalPending" element={<WaitingScreen />} />
          <Route path="/repayment" element={<Repayment />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
    
  )
}

export default App
