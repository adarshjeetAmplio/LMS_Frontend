export type ILoan = {
  id: number;
  user_name: string;
  user_id: string; // MongoDB _id
  loan_amount: number;
  repayment_term: number; // in months
  type_of_loan: string;
  interest_rate: number;
  purpose?: string; // optional field, as it can be null or missing
  status: 'pending' | 'approved' | 'rejected' | 'closed'; // enum of possible statuses
  approval_date?: string | null; // optional field with null possibility, can be a string representing a date
  approved_by?: string; // MongoDB admin _id
  emi_amount?: number;
  remaining_principal: number;
  reason?: string; // optional field, as it can be null or missing
  CreatedAt: string; // ISO date string
  UpdatedAt: string; // ISO date string

  // Relationships
  emis: IEMI[] | null; // Assuming EMI is another interface defined elsewhere
}

export type IEMI = {
  id: number;
  loan_id: number;
  month_no: number;
  due_date: string; // ISO date string
  principal_component: number;
  interest_component: number;
  total_amount: number;
  status: 'unpaid' | 'paid' | 'overdue'; // Enum for the status
  paid_date?: string | null; // Optional, null allowed, string for date format
  overdue_days: number;
  penalty_amount: number;
  created_at: string; // ISO date string

  // Relationships
  payments: IPayment[] | null; // Assuming Payment is another interface defined elsewhere
}

export type IPayment = {
  id: number;
  emiId: number;
  amountPaid: number;
  paymentDate: string; // ISO date string
  paymentMode: string; // e.g., UPI, Bank Transfer
  transactionId: string;
  remarks?: string; // Optional field, as it can be null or missing
  createdAt: string; // ISO date string
}


