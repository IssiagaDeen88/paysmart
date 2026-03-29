import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Layout } from '../layout/Layout';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { getBills, updateOverdueBills } from '../../utils/storage';
import { Bill } from '../../types';
import { Plus, Search } from 'lucide-react';
import { Input } from '../ui/input';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export function BillsList() {
  const navigate = useNavigate();
  const [bills, setBills] = useState<Bill[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    const loadBills = async () => {
      await updateOverdueBills();
      const billsData = await getBills();
      setBills(billsData);
    };
    loadBills();
  }, []);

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

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      loyer: 'Loyer',
      scolarite: 'Scolarité',
      electricite: 'Électricité',
      eau: 'Eau',
      internet: 'Internet',
      autres: 'Autres'
    };
    return labels[category] || 'Autres';
  };

  const getStatusBadge = (status: string) => {
    if (status === 'paid') {
      return <Badge className="bg-green-100 text-green-700">Payée</Badge>;
    }
    if (status === 'overdue') {
      return <Badge variant="destructive">En retard</Badge>;
    }
    return <Badge variant="secondary">En attente</Badge>;
  };

  const filteredBills = bills.filter((bill) => {
    const matchesSearch = bill.title.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeTab === 'all') return matchesSearch;
    if (activeTab === 'pending') return matchesSearch && bill.status === 'pending';
    if (activeTab === 'overdue') return matchesSearch && bill.status === 'overdue';
    if (activeTab === 'paid') return matchesSearch && bill.status === 'paid';
    return matchesSearch;
  });

  const sortedBills = filteredBills.sort((a, b) => {
    return new Date(a.due_date).getTime() - new Date(b.due_date).getTime();
  });

  const pendingCount = bills.filter(b => b.status === 'pending').length;
  const overdueCount = bills.filter(b => b.status === 'overdue').length;
  const paidCount = bills.filter(b => b.status === 'paid').length;

  return (
    <Layout>
      <div className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">Mes factures</h2>
          <Button onClick={() => navigate('/bills/add')}>
            <Plus className="w-4 h-4 mr-2" />
            Ajouter
          </Button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            placeholder="Rechercher une facture..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full grid grid-cols-4">
            <TabsTrigger value="all">
              Toutes ({bills.length})
            </TabsTrigger>
            <TabsTrigger value="pending">
              En attente ({pendingCount})
            </TabsTrigger>
            <TabsTrigger value="overdue">
              Retard ({overdueCount})
            </TabsTrigger>
            <TabsTrigger value="paid">
              Payées ({paidCount})
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="space-y-3 mt-4">
            {sortedBills.length === 0 ? (
              <Card>
                <CardContent className="p-8 text-center">
                  <p className="text-gray-600">Aucune facture trouvée</p>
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
              sortedBills.map((bill) => (
                <Card
                  key={bill.id}
                  className="cursor-pointer hover:shadow-md transition-shadow"
                  onClick={() => navigate(`/bills/${bill.id}`)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl ${getCategoryColor(bill.category)} flex items-center justify-center text-2xl flex-shrink-0`}>
                        {getCategoryIcon(bill.category)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-900 truncate">{bill.title}</p>
                        <p className="text-sm text-gray-600 mt-0.5">
                          {getCategoryLabel(bill.category)} • Échéance: {format(new Date(bill.due_date), 'dd MMM yyyy', { locale: fr })}
                        </p>
                        {bill.description && (
                          <p className="text-xs text-gray-500 mt-1 truncate">{bill.description}</p>
                        )}
                      </div>
                      <div className="text-right flex-shrink-0">
                        <p className="font-bold text-gray-900">{bill.amount.toLocaleString()} GNF</p>
                        <div className="mt-1">
                          {getStatusBadge(bill.status)}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}