import endpoint from "./endpoint";

export const sendOTP = async (emailOrPhone: { email?: string; mobile?: string }) => {
    if (emailOrPhone.email) {
        try {
            const response = await fetch(endpoint.sendOTP, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: emailOrPhone.email }),
            credentials: "include",
            });
            return await response.json();
        } catch (error) {
            console.error("Error sending OTP:", error);
            throw error;
        }
    } else if (emailOrPhone.mobile) {
        try {
            const response = await fetch(endpoint.sendOTP, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ mobile: emailOrPhone.mobile }),
            credentials: "include",
            });
            return await response.json();
        } catch (error) {
            console.error("Error sending OTP:", error);
            throw error;
        }
    } else {
        throw new Error("Either email or mobile must be provided");
    }
  
}

export const otpVerification = async (otp:string, contextIdentifier: string ) => {
    try {
        const response = await fetch(endpoint.otpVerification, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier: contextIdentifier, otp }),
        credentials: "include",
        });
        return await response.json();
    } catch (error) {
        console.error("Error in verifying OTP:", error);
        throw error;
    }
}

export const setupProfile = async (profileData: any) => {
    try {
        const response = await fetch(`${endpoint.setupProfile}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profileData),
        credentials: "include",
        });
        return await response.json();
    } catch (error) {
        console.error("Error in setting up profile:", error);
        throw error;
    }
}
export const uploadKycDOC = async (formData: FormData) => {
    try {

        // console.log("formData to be sent:", formData);
        const response = await fetch(`${endpoint.uploadKycDOC}`, {
        method: "POST",
        body: formData,
        credentials: "include",
        });
        return await response.json();
    } catch (error) {
        console.error("Error in uploading KYC documents:", error);
        throw error;
    }
}

export const signup = async (signupData: {mobile: string, referralCode?:string}) => {
    try {
        const response = await fetch(`${endpoint.signup}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(signupData),
        credentials: "include",
        });
        return await response.json();
    } catch (error) {
        console.error("Error in signup:", error);
        throw error;
    }
}
export const login = async (loginIdentifier: string) => {

    try {
        const response = await fetch(`${endpoint.login}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({identifier:loginIdentifier}),
        credentials: "include",
        });
        return await response.json();
    } catch (error) {
        console.error("Error in signup:", error);
        throw error;
    }
}

export const admin_getAllLoans = async () => {
    try {
        const response = await fetch(`${endpoint.admin_getAllLoans}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        });
        return await response.json();
    } catch (error) {
        console.error("Error in fetching loans:", error);
        throw error;
    }
}

export const admin_processLoan = async (loanData: {loanId: number, approved_by:string, status:string, reason?:string}) => {
    try {
        const response = await fetch(`${endpoint.admin_processLoan(loanData.loanId)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loanData),
        credentials: "include",
        });
        return await response.json();
    } catch (error) {
        console.error("Error in processing the loan:", error);
        throw error;
    }
}
export const borrower_loanRequest = async (loanRequestData: 
    {
        user_name:string,
        loan_amount: number,
        repayment_term: number,
        type_of_loan: string,
        interest_rate: number,
        purpose: string
    }
) => {
    try {
        const response = await fetch(`${endpoint.borrower_loanRequest()}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loanRequestData),
        credentials: "include",
        });
        return await response.json();
    } catch (error) {
        console.error("Error in requesting loan:", error);
        throw error;
    }
}

export const borrower_getLoans = async () => {
    try {
        const response = await fetch(`${endpoint.borrower_getLoans()}`, {
        method: "GET",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        });
        return await response.json();
    } catch (error) {
        console.error("Error in requesting loan:", error);
        throw error;
    }
}