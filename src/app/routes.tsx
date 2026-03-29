import { createBrowserRouter } from 'react-router';
import { Login } from './components/auth/Login';
import { Register } from './components/auth/Register';
import { Dashboard } from './components/dashboard/Dashboard';
import { BillsList } from './components/bills/BillsList';
import { AddBill } from './components/bills/AddBill';
import { BillDetails } from './components/bills/BillDetails';
import { EditBill } from './components/bills/EditBill';
import { PaymentConfirmation } from './components/payments/PaymentConfirmation';
import { PaymentHistory } from './components/payments/PaymentHistory';
import { Profile } from './components/profile/Profile';
import { Wallet } from './components/wallet/Wallet';
import { Settings } from './components/settings/Settings';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Login,
  },
  {
    path: '/login',
    Component: Login,
  },
  {
    path: '/register',
    Component: Register,
  },
  {
    path: '/dashboard',
    Component: Dashboard,
  },
  {
    path: '/bills',
    Component: BillsList,
  },
  {
    path: '/bills/add',
    Component: AddBill,
  },
  {
    path: '/bills/:id',
    Component: BillDetails,
  },
  {
    path: '/bills/:id/edit',
    Component: EditBill,
  },
  {
    path: '/bills/:id/pay',
    Component: PaymentConfirmation,
  },
  {
    path: '/payments',
    Component: PaymentHistory,
  },
  {
    path: '/profile',
    Component: Profile,
  },
  {
    path: '/wallet',
    Component: Wallet,
  },
  {
    path: '/settings',
    Component: Settings,
  },
]);