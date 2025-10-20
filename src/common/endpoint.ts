import { baseNodeUrl, baseGoUrl } from './config';

const endpoint = {
    otpVerification : `${baseNodeUrl}/borrower/verify-otp`,
    login : `${baseNodeUrl}/borrower/login`,
    sendOTP : `${baseNodeUrl}/borrower/send-otp`,
    me : `${baseNodeUrl}/borrower/me`,
    setupProfile : `${baseNodeUrl}/borrower/setup-profile`,
    uploadKycDOC : `${baseNodeUrl}/borrower/upload`,
    signup : `${baseNodeUrl}/borrower/signup`,
    admin_getAllLoans : `${baseGoUrl}/api/admin/loans`,
    admin_processLoan : (loanId: number)=> `${baseGoUrl}/api/admin/${loanId}/processLoan`,
    borrower_loanRequest : ()=> `${baseGoUrl}/api/borrower/request`,
    borrower_getLoans : ()=> `${baseGoUrl}/api/borrower/loans`,
}

export default endpoint;
    // logout : `${baseUrl}/api/auth/logout`,
