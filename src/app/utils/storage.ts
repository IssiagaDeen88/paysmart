import { User, Bill, Payment, Notification, Account, Transaction } from '../types';
import { supabase, TABLES } from './supabase';

const STORAGE_KEYS = {
  USER: 'paysmart_user',
  BILLS: 'paysmart_bills',
  PAYMENTS: 'paysmart_payments',
  NOTIFICATIONS: 'paysmart_notifications',
  ACCOUNT: 'paysmart_account',
  TRANSACTIONS: 'paysmart_transactions',
};

// Helper function to check if Supabase is configured
const isSupabaseConfigured = () => {
  return import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY;
};

// User functions with Supabase support
export const saveUser = async (user: User) => {
  if (isSupabaseConfigured()) {
    try {
      const { error } = await supabase
        .from(TABLES.USERS)
        .upsert(user);
      if (error) throw error;
    } catch (error) {
      console.error('Error saving user to Supabase:', error);
      // Fallback to localStorage
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    }
  } else {
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  }
};

export const getUser = async (): Promise<User | null> => {
  if (isSupabaseConfigured()) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data, error } = await supabase
          .from(TABLES.USERS)
          .select('*')
          .eq('id', user.id)
          .single();

        if (error && error.code !== 'PGRST116') throw error; // PGRST116 = not found
        return data || null;
      }
    } catch (error) {
      console.error('Error getting user from Supabase:', error);
    }
  }

  // Fallback to localStorage
  const user = localStorage.getItem(STORAGE_KEYS.USER);
  return user ? JSON.parse(user) : null;
};

export const removeUser = async () => {
  if (isSupabaseConfigured()) {
    try {
      await supabase.auth.signOut();
      const { error } = await supabase
        .from(TABLES.USERS)
        .delete()
        .eq('id', (await supabase.auth.getUser()).data.user?.id);

      if (error) throw error;
    } catch (error) {
      console.error('Error removing user from Supabase:', error);
    }
  }

  localStorage.removeItem(STORAGE_KEYS.USER);
};

// Bills functions with Supabase support
export const saveBills = async (bills: Bill[]) => {
  if (isSupabaseConfigured()) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        // Delete existing bills for this user
        await supabase.from(TABLES.BILLS).delete().eq('user_id', user.id);

        // Insert new bills
        const billsWithUserId = bills.map(bill => ({ ...bill, user_id: user.id }));
        const { error } = await supabase.from(TABLES.BILLS).insert(billsWithUserId);
        if (error) throw error;
      }
    } catch (error) {
      console.error('Error saving bills to Supabase:', error);
      // Fallback to localStorage
      localStorage.setItem(STORAGE_KEYS.BILLS, JSON.stringify(bills));
    }
  } else {
    localStorage.setItem(STORAGE_KEYS.BILLS, JSON.stringify(bills));
  }
};

export const getBills = async (): Promise<Bill[]> => {
  if (isSupabaseConfigured()) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data, error } = await supabase
          .from(TABLES.BILLS)
          .select('*')
          .eq('user_id', user.id);

        if (error) throw error;
        return data || [];
      }
    } catch (error) {
      console.error('Error getting bills from Supabase:', error);
    }
  }

  // Fallback to localStorage
  const bills = localStorage.getItem(STORAGE_KEYS.BILLS);
  return bills ? JSON.parse(bills) : [];
};

export const addBill = async (bill: Bill) => {
  if (isSupabaseConfigured()) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { error } = await supabase
          .from(TABLES.BILLS)
          .insert({ ...bill, user_id: user.id });

        if (error) throw error;
        return;
      }
    } catch (error) {
      console.error('Error adding bill to Supabase:', error);
    }
  }

  // Fallback to localStorage
  const bills = await getBills();
  bills.push(bill);
  localStorage.setItem(STORAGE_KEYS.BILLS, JSON.stringify(bills));
};

export const updateBill = async (billId: string, updates: Partial<Bill>) => {
  if (isSupabaseConfigured()) {
    try {
      const { error } = await supabase
        .from(TABLES.BILLS)
        .update(updates)
        .eq('id', billId);

      if (error) throw error;
      return;
    } catch (error) {
      console.error('Error updating bill in Supabase:', error);
    }
  }

  // Fallback to localStorage
  const bills = await getBills();
  const index = bills.findIndex(b => b.id === billId);
  if (index !== -1) {
    bills[index] = { ...bills[index], ...updates };
    localStorage.setItem(STORAGE_KEYS.BILLS, JSON.stringify(bills));
  }
};

export const deleteBill = async (billId: string) => {
  if (isSupabaseConfigured()) {
    try {
      const { error } = await supabase
        .from(TABLES.BILLS)
        .delete()
        .eq('id', billId);

      if (error) throw error;
      return;
    } catch (error) {
      console.error('Error deleting bill from Supabase:', error);
    }
  }

  // Fallback to localStorage
  const bills = await getBills();
  const filtered = bills.filter(b => b.id !== billId);
  localStorage.setItem(STORAGE_KEYS.BILLS, JSON.stringify(filtered));
};

// Payments functions with Supabase support
export const savePayments = async (payments: Payment[]) => {
  if (isSupabaseConfigured()) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        // Delete existing payments for this user
        await supabase.from(TABLES.PAYMENTS).delete().eq('user_id', user.id);

        // Insert new payments
        const paymentsWithUserId = payments.map(payment => ({ ...payment, user_id: user.id }));
        const { error } = await supabase.from(TABLES.PAYMENTS).insert(paymentsWithUserId);
        if (error) throw error;
      }
    } catch (error) {
      console.error('Error saving payments to Supabase:', error);
      // Fallback to localStorage
      localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify(payments));
    }
  } else {
    localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify(payments));
  }
};

export const getPayments = async (): Promise<Payment[]> => {
  if (isSupabaseConfigured()) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data, error } = await supabase
          .from(TABLES.PAYMENTS)
          .select('*')
          .eq('user_id', user.id);

        if (error) throw error;
        return data || [];
      }
    } catch (error) {
      console.error('Error getting payments from Supabase:', error);
    }
  }

  // Fallback to localStorage
  const payments = localStorage.getItem(STORAGE_KEYS.PAYMENTS);
  return payments ? JSON.parse(payments) : [];
};

export const addPayment = async (payment: Payment) => {
  if (isSupabaseConfigured()) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { error } = await supabase
          .from(TABLES.PAYMENTS)
          .insert({ ...payment, user_id: user.id });

        if (error) throw error;
        return;
      }
    } catch (error) {
      console.error('Error adding payment to Supabase:', error);
    }
  }

  // Fallback to localStorage
  const payments = await getPayments();
  payments.push(payment);
  localStorage.setItem(STORAGE_KEYS.PAYMENTS, JSON.stringify(payments));
};

// Notifications functions with Supabase support
export const saveNotifications = async (notifications: Notification[]) => {
  if (isSupabaseConfigured()) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        // Delete existing notifications for this user
        await supabase.from(TABLES.NOTIFICATIONS).delete().eq('user_id', user.id);

        // Insert new notifications
        const notificationsWithUserId = notifications.map(notification => ({ ...notification, user_id: user.id }));
        const { error } = await supabase.from(TABLES.NOTIFICATIONS).insert(notificationsWithUserId);
        if (error) throw error;
      }
    } catch (error) {
      console.error('Error saving notifications to Supabase:', error);
      // Fallback to localStorage
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
    }
  } else {
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  }
};

export const getNotifications = async (): Promise<Notification[]> => {
  if (isSupabaseConfigured()) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data, error } = await supabase
          .from(TABLES.NOTIFICATIONS)
          .select('*')
          .eq('user_id', user.id);

        if (error) throw error;
        return data || [];
      }
    } catch (error) {
      console.error('Error getting notifications from Supabase:', error);
    }
  }

  // Fallback to localStorage
  const notifications = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
  return notifications ? JSON.parse(notifications) : [];
};

export const addNotification = async (notification: Notification) => {
  if (isSupabaseConfigured()) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { error } = await supabase
          .from(TABLES.NOTIFICATIONS)
          .insert({ ...notification, user_id: user.id });

        if (error) throw error;
        return;
      }
    } catch (error) {
      console.error('Error adding notification to Supabase:', error);
    }
  }

  // Fallback to localStorage
  const notifications = await getNotifications();
  notifications.push(notification);
  localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
};

export const markNotificationAsRead = async (notificationId: string) => {
  if (isSupabaseConfigured()) {
    try {
      const { error } = await supabase
        .from(TABLES.NOTIFICATIONS)
        .update({ read: true })
        .eq('id', notificationId);

      if (error) throw error;
      return;
    } catch (error) {
      console.error('Error updating notification in Supabase:', error);
    }
  }

  // Fallback to localStorage
  const notifications = await getNotifications();
  const index = notifications.findIndex(n => n.id === notificationId);
  if (index !== -1) {
    notifications[index].read = true;
    localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
  }
};

// Check for overdue bills and update status
export const updateOverdueBills = async () => {
  const bills = await getBills();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  let updated = false;
  bills.forEach(bill => {
    const dueDate = new Date(bill.due_date);
    dueDate.setHours(0, 0, 0, 0);
    
    if (bill.status === 'pending' && dueDate < today) {
      bill.status = 'overdue';
      updated = true;
    }
  });
  
  if (updated) {
    await saveBills(bills);
  }
};

// Account functions with Supabase support
export const saveAccount = async (account: Account) => {
  if (isSupabaseConfigured()) {
    try {
      const { error } = await supabase
        .from(TABLES.ACCOUNTS)
        .upsert(account);

      if (error) throw error;
    } catch (error) {
      console.error('Error saving account to Supabase:', error);
      // Fallback to localStorage
      localStorage.setItem(STORAGE_KEYS.ACCOUNT, JSON.stringify(account));
    }
  } else {
    localStorage.setItem(STORAGE_KEYS.ACCOUNT, JSON.stringify(account));
  }
};

export const getAccount = async (): Promise<Account | null> => {
  if (isSupabaseConfigured()) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data, error } = await supabase
          .from(TABLES.ACCOUNTS)
          .select('*')
          .eq('user_id', user.id)
          .single();

        if (error && error.code !== 'PGRST116') throw error; // PGRST116 = not found
        return data || null;
      }
    } catch (error) {
      console.error('Error getting account from Supabase:', error);
    }
  }

  // Fallback to localStorage
  const account = localStorage.getItem(STORAGE_KEYS.ACCOUNT);
  return account ? JSON.parse(account) : null;
};

export const initializeAccount = async (userId: string): Promise<Account> => {
  const account: Account = {
    user_id: userId,
    balance: 0,
    currency: 'GNF',
    last_updated: new Date().toISOString()
  };

  await saveAccount(account);
  return account;
};

export const updateAccountBalance = async (newBalance: number) => {
  const account = await getAccount();
  if (account) {
    account.balance = newBalance;
    account.last_updated = new Date().toISOString();
    await saveAccount(account);
  }
};

export const addToBalance = async (amount: number) => {
  const account = await getAccount();
  if (account) {
    account.balance += amount;
    account.last_updated = new Date().toISOString();
    await saveAccount(account);
  }
};

export const deductFromBalance = async (amount: number): Promise<boolean> => {
  const account = await getAccount();
  if (account && account.balance >= amount) {
    account.balance -= amount;
    account.last_updated = new Date().toISOString();
    await saveAccount(account);
    return true;
  }
  return false;
};

// Transactions functions with Supabase support
export const saveTransactions = async (transactions: Transaction[]) => {
  if (isSupabaseConfigured()) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        // Delete existing transactions for this user
        await supabase.from(TABLES.TRANSACTIONS).delete().eq('user_id', user.id);

        // Insert new transactions
        const transactionsWithUserId = transactions.map(transaction => ({ ...transaction, user_id: user.id }));
        const { error } = await supabase.from(TABLES.TRANSACTIONS).insert(transactionsWithUserId);
        if (error) throw error;
      }
    } catch (error) {
      console.error('Error saving transactions to Supabase:', error);
      // Fallback to localStorage
      localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
    }
  } else {
    localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
  }
};

export const getTransactions = async (): Promise<Transaction[]> => {
  if (isSupabaseConfigured()) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { data, error } = await supabase
          .from(TABLES.TRANSACTIONS)
          .select('*')
          .eq('user_id', user.id);

        if (error) throw error;
        return data || [];
      }
    } catch (error) {
      console.error('Error getting transactions from Supabase:', error);
    }
  }

  // Fallback to localStorage
  const transactions = localStorage.getItem(STORAGE_KEYS.TRANSACTIONS);
  return transactions ? JSON.parse(transactions) : [];
};

export const addTransaction = async (transaction: Transaction) => {
  if (isSupabaseConfigured()) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        const { error } = await supabase
          .from(TABLES.TRANSACTIONS)
          .insert({ ...transaction, user_id: user.id });

        if (error) throw error;
        return;
      }
    } catch (error) {
      console.error('Error adding transaction to Supabase:', error);
    }
  }

  // Fallback to localStorage
  const transactions = await getTransactions();
  transactions.push(transaction);
  localStorage.setItem(STORAGE_KEYS.TRANSACTIONS, JSON.stringify(transactions));
};