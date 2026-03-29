import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Layout } from '../layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Switch } from '../ui/switch';
import { Bill, BillCategory } from '../../types';
import { getBills, updateBill } from '../../utils/storage';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

export function EditBill() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [bill, setBill] = useState<Bill | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    due_date: '',
    category: '' as BillCategory | '',
    description: '',
    recurrent: false
  });

  useEffect(() => {
    const bills = getBills();
    const foundBill = bills.find(b => b.id === id);
    if (foundBill) {
      setBill(foundBill);
      setFormData({
        title: foundBill.title,
        amount: foundBill.amount.toString(),
        due_date: foundBill.due_date,
        category: foundBill.category,
        description: foundBill.description || '',
        recurrent: foundBill.recurrent || false
      });
    } else {
      toast.error('Facture introuvable');
      navigate('/bills');
    }
  }, [id, navigate]);

  const categories: { value: BillCategory; label: string; icon: string }[] = [
    { value: 'loyer', label: 'Loyer', icon: '🏠' },
    { value: 'scolarite', label: 'Scolarité', icon: '🎓' },
    { value: 'electricite', label: 'Électricité', icon: '⚡' },
    { value: 'eau', label: 'Eau', icon: '💧' },
    { value: 'internet', label: 'Internet', icon: '📡' },
    { value: 'autres', label: 'Autres', icon: '📄' }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.amount || !formData.due_date || !formData.category) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }

    if (!bill) return;

    updateBill(bill.id, {
      title: formData.title,
      amount: parseFloat(formData.amount),
      due_date: formData.due_date,
      category: formData.category,
      description: formData.description || undefined,
      recurrent: formData.recurrent
    });

    toast.success('Facture modifiée avec succès !');
    navigate(`/bills/${bill.id}`);
  };

  if (!bill) return null;

  return (
    <Layout>
      <div className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(`/bills/${bill.id}`)}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h2 className="text-2xl font-bold text-gray-900">Modifier la facture</h2>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Informations de la facture</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Titre *</Label>
                <Input
                  id="title"
                  placeholder="Ex: Loyer Appartement"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Catégorie *</Label>
                <Select
                  value={formData.category}
                  onValueChange={(value) => setFormData({ ...formData, category: value as BillCategory })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une catégorie" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat.value} value={cat.value}>
                        <span className="flex items-center gap-2">
                          <span>{cat.icon}</span>
                          <span>{cat.label}</span>
                        </span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="amount">Montant (GNF) *</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="Ex: 50000"
                  value={formData.amount}
                  onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="due_date">Date d'échéance *</Label>
                <Input
                  id="due_date"
                  type="date"
                  value={formData.due_date}
                  onChange={(e) => setFormData({ ...formData, due_date: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description (optionnel)</Label>
                <Textarea
                  id="description"
                  placeholder="Ajouter des détails supplémentaires..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="flex items-center justify-between py-2">
                <div className="space-y-0.5">
                  <Label htmlFor="recurrent">Facture récurrente</Label>
                  <p className="text-sm text-gray-500">
                    Cette facture revient chaque mois
                  </p>
                </div>
                <Switch
                  id="recurrent"
                  checked={formData.recurrent}
                  onCheckedChange={(checked) => setFormData({ ...formData, recurrent: checked })}
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => navigate(`/bills/${bill.id}`)}
            >
              Annuler
            </Button>
            <Button type="submit" className="flex-1">
              Enregistrer
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  );
}