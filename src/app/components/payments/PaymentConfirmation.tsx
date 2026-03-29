import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Layout } from '../layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Label } from '../ui/label';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Input } from '../ui/input';
import { getBills, updateBill, addPayment, getUser, getAccount, deductFromBalance, addTransaction } from '../../utils/storage';
import { Bill, PaymentMethod, Account } from '../../types';
import { ArrowLeft, CreditCard, Smartphone, CheckCircle, Wallet, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export function PaymentConfirmation() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [user, setUser] = useState<any>(null);
  const [bill, setBill] = useState<Bill | null>(null);
  const [account, setAccount] = useState<Account | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('mobile_money');
  const [accountNumber, setAccountNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [useWalletBalance, setUseWalletBalance] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        const userData = await getUser();
        setUser(userData);
        
        const bills = await getBills();
        const foundBill = bills.find(b => b.id === id);
        if (foundBill) {
          setBill(foundBill);
        } else {
          toast.error('Facture introuvable');
          navigate('/bills');
        }
        
        const userAccount = await getAccount();
        setAccount(userAccount);
      } catch (error) {
        toast.error('Erreur lors du chargement des données');
        navigate('/bills');
      }
    };
    loadData();
  }, [id, navigate]);

  if (!bill) return null;

  const hasEnoughBalance = account ? account.balance >= bill.amount : false;

  const handlePayment = async () => {
    if (useWalletBalance && !hasEnoughBalance) {
      toast.error('Solde insuffisant. Veuillez recharger votre compte.');
      return;
    }

    if (!useWalletBalance && !accountNumber) {
      toast.error('Veuillez entrer votre numéro de compte');
      return;
    }

    if (!user) {
      toast.error('Utilisateur non connecté');
      navigate('/login');
      return;
    }

    setIsProcessing(true);

    // Simulation du traitement du paiement
    await new Promise(resolve => setTimeout(resolve, 2000));

    try {
      // Si on utilise le solde du wallet, débiter le compte
      if (useWalletBalance) {
        const success = await deductFromBalance(bill.amount);
        if (!success) {
          setIsProcessing(false);
          toast.error('Erreur lors du débit du compte');
          return;
        }

        // Enregistrer la transaction
        const transaction = {
          id: crypto.randomUUID(),
          user_id: user.id,
          type: 'payment' as const,
          amount: bill.amount,
          description: `Paiement: ${bill.title}`,
          date: new Date().toISOString(),
          bill_id: bill.id
        };
        await addTransaction(transaction);
      }

      // Créer le paiement
      const payment = {
        id: crypto.randomUUID(),
        bill_id: bill.id,
        user_id: user.id,
        amount: bill.amount,
        payment_date: new Date().toISOString(),
        status: 'completed' as const,
        method: useWalletBalance ? 'mobile_money' : paymentMethod,
        account_number: useWalletBalance ? 'Solde paysmart' : accountNumber
      };

      await addPayment(payment);
      
      // Mettre à jour le statut de la facture
      await updateBill(bill.id, { status: 'paid' });
    } catch (error) {
      console.error('Erreur lors du paiement:', error);
      toast.error('Erreur lors du traitement du paiement');
      setIsProcessing(false);
      return;
    }

    setIsProcessing(false);
    toast.success('Paiement effectué avec succès !');
    navigate('/payments');
  };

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
          <h2 className="text-2xl font-bold text-gray-900">Confirmer le paiement</h2>
        </div>

        {/* Bill Summary */}
        <Card>
          <CardHeader>
            <CardTitle>Récapitulatif</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Facture</span>
              <span className="font-semibold">{bill.title}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Échéance</span>
              <span className="font-semibold">
                {format(new Date(bill.due_date), 'dd MMM yyyy', { locale: fr })}
              </span>
            </div>
            <div className="border-t pt-3 flex justify-between">
              <span className="text-lg font-semibold">Montant total</span>
              <span className="text-2xl font-bold text-indigo-600">
                {bill.amount.toLocaleString()} GNF
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Wallet Balance Option */}
        {account && (
          <Card className={`border-2 ${hasEnoughBalance ? 'border-green-200 bg-green-50' : 'border-amber-200 bg-amber-50'}`}>
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-lg ${hasEnoughBalance ? 'bg-green-100' : 'bg-amber-100'}`}>
                  <Wallet className={`w-5 h-5 ${hasEnoughBalance ? 'text-green-600' : 'text-amber-600'}`} />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="font-semibold text-gray-900">Solde paysmart</p>
                      <p className="text-2xl font-bold text-gray-900 mt-1">
                        {account.balance.toLocaleString()} GNF
                      </p>
                    </div>
                    {hasEnoughBalance && (
                      <input
                        type="checkbox"
                        checked={useWalletBalance}
                        onChange={(e) => setUseWalletBalance(e.target.checked)}
                        className="w-5 h-5 text-indigo-600 rounded"
                      />
                    )}
                  </div>
                  
                  {hasEnoughBalance ? (
                    <p className="text-sm text-green-700 flex items-center gap-1">
                      <CheckCircle className="w-4 h-4" />
                      Solde suffisant pour ce paiement
                    </p>
                  ) : (
                    <div>
                      <p className="text-sm text-amber-700 flex items-center gap-1 mb-2">
                        <AlertCircle className="w-4 h-4" />
                        Solde insuffisant (manque {(bill.amount - account.balance).toLocaleString()} GNF)
                      </p>
                      <Button
                        size="sm"
                        className="bg-amber-600 hover:bg-amber-700"
                        onClick={() => navigate('/wallet')}
                      >
                        Recharger le compte
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {/* External Payment Method */}
        {(!hasEnoughBalance || !useWalletBalance) && (
          <Card>
            <CardHeader>
              <CardTitle>Méthode de paiement externe</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <RadioGroup value={paymentMethod} onValueChange={(value) => setPaymentMethod(value as PaymentMethod)}>
                <div className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-gray-50">
                  <RadioGroupItem value="mobile_money" id="mobile_money" />
                  <Label htmlFor="mobile_money" className="flex items-center gap-3 cursor-pointer flex-1">
                    <div className="bg-green-100 p-2 rounded-lg">
                      <Smartphone className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold">Mobile Money</p>
                      <p className="text-sm text-gray-600">M-Pesa, Orange Money, Airtel Money</p>
                    </div>
                  </Label>
                </div>

                <div className="flex items-center space-x-3 border rounded-lg p-4 cursor-pointer hover:bg-gray-50">
                  <RadioGroupItem value="bank_account" id="bank_account" />
                  <Label htmlFor="bank_account" className="flex items-center gap-3 cursor-pointer flex-1">
                    <div className="bg-blue-100 p-2 rounded-lg">
                      <CreditCard className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold">Compte bancaire</p>
                      <p className="text-sm text-gray-600">Virement bancaire</p>
                    </div>
                  </Label>
                </div>
              </RadioGroup>

              <div className="space-y-2">
                <Label htmlFor="accountNumber">
                  {paymentMethod === 'mobile_money' ? 'Numéro de téléphone' : 'Numéro de compte'}
                </Label>
                <Input
                  id="accountNumber"
                  type="text"
                  placeholder={paymentMethod === 'mobile_money' ? '+243 800 000 000' : '0000 0000 0000 0000'}
                  value={accountNumber}
                  onChange={(e) => setAccountNumber(e.target.value)}
                />
                <p className="text-sm text-gray-500">
                  {paymentMethod === 'mobile_money' 
                    ? 'Vous recevrez une notification pour confirmer le paiement'
                    : 'Le montant sera débité de votre compte'}
                </p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Confirmation */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
          <p className="text-sm text-amber-900">
            ⚠️ Vous êtes sur le point de payer <strong>{bill.amount.toLocaleString()} GNF</strong> 
            {useWalletBalance && hasEnoughBalance && ' depuis votre solde paysmart'}. 
            Cette action sera enregistrée dans votre historique.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button
            type="button"
            variant="outline"
            className="flex-1"
            onClick={() => navigate(`/bills/${bill.id}`)}
            disabled={isProcessing}
          >
            Annuler
          </Button>
          <Button
            onClick={handlePayment}
            className="flex-1"
            disabled={isProcessing || (useWalletBalance && !hasEnoughBalance)}
          >
            {isProcessing ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Traitement...
              </>
            ) : (
              <>
                <CheckCircle className="w-4 h-4 mr-2" />
                Confirmer
              </>
            )}
          </Button>
        </div>
      </div>
    </Layout>
  );
}