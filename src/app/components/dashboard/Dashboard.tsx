import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Layout } from '../layout/Layout';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { getBills, getPayments, getUser, updateOverdueBills, getAccount, initializeAccount } from '../../utils/storage';
import { Bill, Payment, Account } from '../../types';
import { Plus, AlertCircle, CheckCircle, Clock, TrendingUp, Calendar, Wallet, ArrowRight } from 'lucide-react';
import { format, isToday, isTomorrow, differenceInDays } from 'date-fns';
import { fr } from 'date-fns/locale';

export function Dashboard() {
  const navigate = useNavigate();
  const [bills, setBills] = useState<Bill[]>([]);
  const [payments, setPayments] = useState<Payment[]>([]);
  const [user, setUser] = useState<User | null>(null);
  const [account, setAccount] = useState<Account | null>(null);

  useEffect(() => {
    const loadData = async () => {
      const userData = await getUser();
      setUser(userData);

      await updateOverdueBills();

      const billsData = await getBills();
      setBills(billsData);

      const paymentsData = await getPayments();
      setPayments(paymentsData);

      if (userData) {
        let userAccount = await getAccount();
        if (!userAccount) {
          userAccount = await initializeAccount(userData.id);
        }
        setAccount(userAccount);
      }
    };

    loadData();
  }, []);

  const upcomingBills = bills
    .filter(b => b.status === 'pending')
    .sort((a, b) => new Date(a.due_date).getTime() - new Date(b.due_date).getTime())
    .slice(0, 3);

  const overdueBills = bills.filter(b => b.status === 'overdue');
  const paidBills = bills.filter(b => b.status === 'paid');

  const totalMonthly = bills.reduce((sum, bill) => sum + bill.amount, 0);
  const totalPending = bills
    .filter(b => b.status === 'pending')
    .reduce((sum, bill) => sum + bill.amount, 0);

  const getCategoryIcon = (category: string) => {
    const icons: Record<string, string> = {
      loyer: '🏠',
      scolarite: '🎓',
      electricite: '⚡',
      eau: '💧',
      internet: '📡',
      autres: '📄'
    };
    return icons[category] || '📄';
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      loyer: 'bg-purple-100 text-purple-700',
      scolarite: 'bg-blue-100 text-blue-700',
      electricite: 'bg-yellow-100 text-yellow-700',
      eau: 'bg-cyan-100 text-cyan-700',
      internet: 'bg-green-100 text-green-700',
      autres: 'bg-gray-100 text-gray-700'
    };
    return colors[category] || 'bg-gray-100 text-gray-700';
  };

  const getDueDateText = (dueDate: string) => {
    const date = new Date(dueDate);
    if (isToday(date)) return 'Aujourd\'hui';
    if (isTomorrow(date)) return 'Demain';
    const days = differenceInDays(date, new Date());
    if (days > 0) return `Dans ${days} jours`;
    return format(date, 'dd MMM', { locale: fr });
  };

  return (
    <Layout>
      <div className="p-4 space-y-6">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white">
          <h2 className="text-2xl font-bold mb-2">Bonjour {user?.name?.split(' ')[0]} 👋</h2>
          <p className="text-indigo-100">Gérez vos factures en toute simplicité</p>
        </div>

        {/* Account Balance Card */}
        <Card 
          className="bg-gradient-to-br from-green-500 to-emerald-600 text-white cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => navigate('/wallet')}
        >
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Wallet className="w-5 h-5" />
                  <span className="text-green-100">Solde du compte</span>
                </div>
                <p className="text-3xl font-bold">
                  {account?.balance.toLocaleString() || '0'} GNF
                </p>
                <p className="text-green-100 text-sm mt-1">Cliquez pour gérer</p>
              </div>
              <ArrowRight className="w-6 h-6 text-green-100" />
            </div>
          </CardContent>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total mensuel</p>
                  <p className="text-xl font-bold text-gray-900 mt-1">
                    {totalMonthly.toLocaleString()} GNF
                  </p>
                </div>
                <div className="bg-indigo-100 p-2 rounded-lg">
                  <TrendingUp className="w-5 h-5 text-indigo-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600">En attente</p>
                  <p className="text-xl font-bold text-orange-600 mt-1">
                    {totalPending.toLocaleString()} GNF
                  </p>
                </div>
                <div className="bg-orange-100 p-2 rounded-lg">
                  <Clock className="w-5 h-5 text-orange-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600">Payées</p>
                  <p className="text-xl font-bold text-green-600 mt-1">{paidBills.length}</p>
                </div>
                <div className="bg-green-100 p-2 rounded-lg">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-600">En retard</p>
                  <p className="text-xl font-bold text-red-600 mt-1">{overdueBills.length}</p>
                </div>
                <div className="bg-red-100 p-2 rounded-lg">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Low Balance Warning */}
        {account && totalPending > 0 && account.balance < totalPending && (
          <Card className="border-amber-200 bg-amber-50">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
                <div className="flex-1">
                  <p className="font-semibold text-amber-900">
                    Solde insuffisant
                  </p>
                  <p className="text-sm text-amber-700 mt-1">
                    Votre solde ({account.balance.toLocaleString()} GNF) est inférieur au total des factures en attente ({totalPending.toLocaleString()} GNF).
                  </p>
                  <Button
                    size="sm"
                    className="mt-3 bg-amber-600 hover:bg-amber-700"
                    onClick={() => navigate('/wallet')}
                  >
                    Recharger le compte
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Overdue Bills Alert */}
        {overdueBills.length > 0 && (
          <Card className="border-red-200 bg-red-50">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
                <div className="flex-1">
                  <p className="font-semibold text-red-900">
                    {overdueBills.length} facture{overdueBills.length > 1 ? 's' : ''} en retard
                  </p>
                  <p className="text-sm text-red-700 mt-1">
                    Veuillez effectuer les paiements dès que possible
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Upcoming Bills */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Prochaines échéances</h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/bills')}
            >
              Voir tout
            </Button>
          </div>

          {upcomingBills.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-600">Aucune facture à venir</p>
                <Button
                  onClick={() => navigate('/bills/add')}
                  className="mt-4"
                  size="sm"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Ajouter une facture
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {upcomingBills.map((bill) => (
                <Card
                  key={bill.id}
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => navigate(`/bills/${bill.id}`)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl ${getCategoryColor(bill.category)} flex items-center justify-center text-2xl`}>
                        {getCategoryIcon(bill.category)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-900 truncate">{bill.title}</p>
                        <p className="text-sm text-gray-600 mt-0.5">
                          {getDueDateText(bill.due_date)}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">{bill.amount.toLocaleString()} GNF</p>
                        <Badge
                          variant={bill.status === 'overdue' ? 'destructive' : 'secondary'}
                          className="mt-1"
                        >
                          {bill.status === 'pending' ? 'En attente' : 'En retard'}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Quick Add Button */}
        <Button
          onClick={() => navigate('/bills/add')}
          className="w-full"
          size="lg"
        >
          <Plus className="w-5 h-5 mr-2" />
          Ajouter une facture
        </Button>
      </div>
    </Layout>
  );
}