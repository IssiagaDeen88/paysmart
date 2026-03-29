export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  created_at: string;
}

export interface Account {
  user_id: string;
  balance: number;
  currency: string;
  last_updated: string;
}

export type TransactionType = 'recharge' | 'payment' | 'refund';

export interface Transaction {
  id: string;
  user_id: string;
  type: TransactionType;
  amount: number;
  description: string;
  date: string;
  bill_id?: string;
  payment_method?: PaymentMethod;
}

export type BillCategory = 
  | 'loyer'
  | 'scolarite'
  | 'electricite'
  | 'eau'
  | 'internet'
  | 'autres';

export type BillStatus = 'pending' | 'paid' | 'overdue';

export interface Bill {
  id: string;
  user_id: string;
  title: string;
  amount: number;
  due_date: string;
  category: BillCategory;
  status: BillStatus;
  description?: string;
  recurrent?: boolean;
  created_at: string;
}

export type PaymentMethod = 'mobile_money' | 'bank_account';
export type PaymentStatus = 'pending' | 'completed' | 'failed';

export interface Payment {
  id: string;
  bill_id: string;
  user_id: string;
  amount: number;
  payment_date: string;
  status: PaymentStatus;
  method: PaymentMethod;
  account_number?: string;
}

export interface Notification {
  id: string;
  user_id: string;
  bill_id: string;
  message: string;
  date: string;
  read: boolean;
}