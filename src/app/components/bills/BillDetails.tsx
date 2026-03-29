import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Layout } from '../layout/Layout';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '../ui/alert-dialog';
import { getBills, deleteBill } from '../../utils/storage';
import { Bill } from '../../types';
import { ArrowLeft, Edit, Trash2, CreditCard, Calendar, Tag } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { toast } from 'sonner';

export function BillDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [bill, setBill] = useState<Bill | null>(null);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  useEffect(() => {
    const loadBill = async () => {
      const bills = await getBills();
      const foundBill = bills.find(b => b.id === id);
      if (foundBill) {
        setBill(foundBill);
      } else {
        toast.error('Facture introuvable');
        navigate('/bills');
      }
    };
    loadBill();
  }, [id, navigate]);

  if (!bill) return null;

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

  const handleDelete = () => {
    deleteBill(bill.id);
    toast.success('Facture supprimée');
    navigate('/bills');
  };

  const handlePayment = () => {
    navigate(`/bills/${bill.id}/pay`);
  };

  return (
    <Layout>
      <div className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/bills')}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h2 className="text-2xl font-bold text-gray-900 flex-1">Détails de la facture</h2>
        </div>

        {/* Bill Card */}
        <Card>
          <CardContent className="p-6 space-y-6">
            {/* Icon and Title */}
            <div className="flex items-start gap-4">
              <div className={`w-16 h-16 rounded-2xl ${getCategoryColor(bill.category)} flex items-center justify-center text-3xl`}>
                {getCategoryIcon(bill.category)}
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-gray-900">{bill.title}</h3>
                <div className="mt-2">
                  {getStatusBadge(bill.status)}
                </div>
              </div>
            </div>

            {/* Amount */}
            <div className="bg-indigo-50 rounded-xl p-6">
              <p className="text-sm text-indigo-700">Montant</p>
              <p className="text-3xl font-bold text-indigo-900 mt-1">
                {bill.amount.toLocaleString()} GNF
              </p>
            </div>

            {/* Details */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Date d'échéance</p>
                  <p className="font-semibold text-gray-900">
                    {format(new Date(bill.due_date), 'dd MMMM yyyy', { locale: fr })}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Tag className="w-5 h-5 text-gray-400" />
                <div>
                  <p className="text-sm text-gray-600">Catégorie</p>
                  <p className="font-semibold text-gray-900">{getCategoryLabel(bill.category)}</p>
                </div>
              </div>

              {bill.description && (
                <div>
                  <p className="text-sm text-gray-600 mb-1">Description</p>
                  <p className="text-gray-900">{bill.description}</p>
                </div>
              )}

              {bill.recurrent && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                  <p className="text-sm text-blue-900">
                    🔄 Cette facture est récurrente (mensuelle)
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="space-y-3">
          {bill.status !== 'paid' && (
            <Button
              onClick={handlePayment}
              className="w-full"
              size="lg"
            >
              <CreditCard className="w-5 h-5 mr-2" />
              Payer maintenant
            </Button>
          )}

          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="outline"
              onClick={() => navigate(`/bills/${bill.id}/edit`)}
            >
              <Edit className="w-4 h-4 mr-2" />
              Modifier
            </Button>
            <Button
              variant="destructive"
              onClick={() => setShowDeleteDialog(true)}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Supprimer
            </Button>
          </div>
        </div>

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Supprimer la facture ?</AlertDialogTitle>
              <AlertDialogDescription>
                Cette action est irréversible. La facture "{bill.title}" sera définitivement supprimée.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Annuler</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete}>
                Supprimer
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </Layout>
  );
}