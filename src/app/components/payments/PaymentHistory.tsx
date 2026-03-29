import { useState, useEffect } from 'react';
import { Layout } from '../layout/Layout';
import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { getPayments, getBills } from '../../utils/storage';
import { Payment, Bill } from '../../types';
import { CheckCircle, Calendar, CreditCard, Smartphone, FileText } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export function PaymentHistory() {
  const [payments, setPayments] = useState<Payment[]>([]);
  const [bills, setBills] = useState<Bill[]>([]);

  useEffect(() => {
    const loadData = async () => {
      const paymentsData = await getPayments();
      setPayments(paymentsData);

      const billsData = await getBills();
      setBills(billsData);
    };

    loadData();
  }, []);

  const getBillForPayment = (billId: string) => {
    return bills.find(b => b.id === billId);
  };

  const getPaymentMethodIcon = (method: string) => {
    if (method === 'mobile_money') {
      return <Smartphone className="w-5 h-5 text-green-600" />;
    }
    return <CreditCard className="w-5 h-5 text-blue-600" />;
  };

  const getPaymentMethodLabel = (method: string) => {
    if (method === 'mobile_money') return 'Mobile Money';
    return 'Compte bancaire';
  };

  const sortedPayments = [...payments].sort((a, b) => {
    return new Date(b.payment_date).getTime() - new Date(a.payment_date).getTime();
  });

  const totalPaid = payments.reduce((sum, payment) => sum + payment.amount, 0);

  // Group payments by month
  const paymentsByMonth: { [key: string]: Payment[] } = {};
  sortedPayments.forEach(payment => {
    const monthKey = format(new Date(payment.payment_date), 'MMMM yyyy', { locale: fr });
    if (!paymentsByMonth[monthKey]) {
      paymentsByMonth[monthKey] = [];
    }
    paymentsByMonth[monthKey].push(payment);
  });

  return (
    <Layout>
      <div className="p-4 space-y-4">
        {/* Header */}
        <h2 className="text-2xl font-bold text-gray-900">Historique des paiements</h2>

        {/* Total Paid */}
        <Card className="bg-gradient-to-br from-green-500 to-emerald-600 text-white">
          <CardContent className="p-6">
            <p className="text-green-100 mb-2">Total payé</p>
            <p className="text-3xl font-bold">{totalPaid.toLocaleString()} GNF</p>
            <p className="text-green-100 mt-2">{payments.length} paiement{payments.length > 1 ? 's' : ''} effectué{payments.length > 1 ? 's' : ''}</p>
          </CardContent>
        </Card>

        {/* Payments List */}
        {sortedPayments.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <FileText className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-600">Aucun paiement effectué</p>
              <p className="text-sm text-gray-500 mt-2">
                Vos paiements apparaîtront ici
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {Object.entries(paymentsByMonth).map(([month, monthPayments]) => (
              <div key={month}>
                <h3 className="text-sm font-semibold text-gray-600 uppercase mb-3 px-1">
                  {month}
                </h3>
                <div className="space-y-3">
                  {monthPayments.map((payment) => {
                    const bill = getBillForPayment(payment.bill_id);
                    return (
                      <Card key={payment.id}>
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <div className="bg-green-100 p-3 rounded-xl">
                              <CheckCircle className="w-6 h-6 text-green-600" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-gray-900 truncate">
                                {bill?.title || 'Facture supprimée'}
                              </p>
                              <div className="flex flex-wrap items-center gap-2 mt-2 text-sm text-gray-600">
                                <div className="flex items-center gap-1">
                                  <Calendar className="w-4 h-4" />
                                  <span>
                                    {format(new Date(payment.payment_date), 'dd MMM yyyy', { locale: fr })}
                                  </span>
                                </div>
                                <span>•</span>
                                <div className="flex items-center gap-1">
                                  {getPaymentMethodIcon(payment.method)}
                                  <span>{getPaymentMethodLabel(payment.method)}</span>
                                </div>
                              </div>
                              {payment.account_number && (
                                <p className="text-xs text-gray-500 mt-1">
                                  {payment.account_number}
                                </p>
                              )}
                            </div>
                            <div className="text-right flex-shrink-0">
                              <p className="font-bold text-gray-900">
                                {payment.amount.toLocaleString()} GNF
                              </p>
                              <Badge className="bg-green-100 text-green-700 mt-1">
                                {payment.status === 'completed' ? 'Complété' : 'En attente'}
                              </Badge>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}