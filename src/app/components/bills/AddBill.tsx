import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Layout } from '../layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Switch } from '../ui/switch';
import { Bill, BillCategory, User } from '../../types';
import { addBill, getUser } from '../../utils/storage';
import { ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

export function AddBill() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    amount: '',
    due_date: '',
    category: '' as BillCategory | '',
    description: '',
    recurrent: false
  });

  useEffect(() => {
    const fetchUser = async () => {
      const userData = await getUser();
      setUser(userData);
    };
    fetchUser();
  }, []);

  const categories: { value: BillCategory; label: string; icon: string }[] = [
    { value: 'loyer', label: 'Loyer', icon: '🏠' },
    { value: 'scolarite', label: 'Scolarité', icon: '🎓' },
    { value: 'electricite', label: 'Électricité', icon: '⚡' },
    { value: 'eau', label: 'Eau', icon: '💧' },
    { value: 'internet', label: 'Internet', icon: '📡' },
    { value: 'autres', label: 'Autres', icon: '📄' }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title || !formData.amount || !formData.due_date || !formData.category) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }

    if (!user) {
      toast.error('Utilisateur non connecté');
      navigate('/login');
      return;
    }

    const bill: Bill = {
      id: crypto.randomUUID(),
      user_id: user!.id,
      title: formData.title,
      amount: parseFloat(formData.amount),
      due_date: formData.due_date,
      category: formData.category,
      status: 'pending',
      description: formData.description || undefined,
      recurrent: formData.recurrent,
      created_at: new Date().toISOString()
    };

    await addBill(bill);
    toast.success('Facture ajoutée avec succès !');
    navigate('/bills');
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
          <h2 className="text-2xl font-bold text-gray-900">Ajouter une facture</h2>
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
                  onValueChange={(value: string) => setFormData({ ...formData, category: value as BillCategory })}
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
                  onCheckedChange={(checked: boolean) => setFormData({ ...formData, recurrent: checked })}
                />
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-3">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={() => navigate('/bills')}
            >
              Annuler
            </Button>
            <Button type="submit" className="flex-1">
              Ajouter
            </Button>
          </div>
        </form>
      </div>
    </Layout>
  );
}