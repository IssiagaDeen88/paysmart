import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { Layout } from '../layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { getAccount, getUser, initializeAccount, addToBalance, addTransaction, getTransactions } from '../../utils/storage';
import { Account, Transaction, PaymentMethod, User } from '../../types';
import { ArrowLeft, Wallet as WalletIcon, Plus, ArrowUpCircle, ArrowDownCircle, TrendingUp, CreditCard, Smartphone } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { toast } from 'sonner';

export function Wallet() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [account, setAccount] = useState<Account | null>(null);
  const [showRechargeDialog, setShowRechargeDialog] = useState(false);
  const [rechargeAmount, setRechargeAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('mobile_money');
  const [accountNumber, setAccountNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    const loadUser = async () => {
      const userData = await getUser();
      setUser(userData);
    };
    loadUser();
  }, []);

  useEffect(() => {
    const loadWalletData = async () => {
      if (user) {
        let userAccount = await getAccount();
        if (!userAccount) {
          userAccount = await initializeAccount(user.id);
        }
        setAccount(userAccount);
        
        const allTransactions = await getTransactions();
        const userTransactions = allTransactions.filter(t => t.user_id === user.id);
        setTransactions(userTransactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
      }
    };
    loadWalletData();
  }, [user]);

  const handleRecharge = async () => {
    const amount = parseFloat(rechargeAmount);
    
    if (!amount || amount <= 0) {
      toast.error('Veuillez entrer un montant valide');
      return;
    }

    if (amount < 1000) {
      toast.error('Le montant minimum de recharge est de 1,000 GNF');
      return;
    }

    if (!accountNumber) {
      toast.error('Veuillez entrer votre numéro de compte');
      return;
    }

    if (!user) {
      toast.error('Utilisateur non connecté');
      return;
    }

    setIsProcessing(true);

    // Simulation du traitement
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Ajouter le montant au solde
    await addToBalance(amount);

    // Enregistrer la transaction
    const transaction: Transaction = {
      id: crypto.randomUUID(),
      user_id: user.id,
      type: 'recharge',
      amount: amount,
      description: `Recharge via ${paymentMethod === 'mobile_money' ? 'Mobile Money' : 'Compte bancaire'}`,
      date: new Date().toISOString(),
      payment_method: paymentMethod
    };
    await addTransaction(transaction);

    // Rafraîchir les données
    const updatedAccount = await getAccount();
    setAccount(updatedAccount);
    const allTransactions = await getTransactions();
    const userTransactions = allTransactions.filter(t => t.user_id === user.id);
    setTransactions(userTransactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));

    setIsProcessing(false);
    setShowRechargeDialog(false);
    setRechargeAmount('');
    setAccountNumber('');
    toast.success(`Compte rechargé de ${amount.toLocaleString()} GNF`);
  };

  const getTransactionIcon = (type: string) => {
    if (type === 'recharge') {
      return <ArrowUpCircle className="w-5 h-5 text-green-600" />;
    }
    return <ArrowDownCircle className="w-5 h-5 text-red-600" />;
  };

  const getTransactionColor = (type: string) => {
    if (type === 'recharge') {
      return 'text-green-600';
    }
    return 'text-red-600';
  };

  const quickAmounts = [5000, 10000, 25000, 50000, 100000, 250000];

  return (
    <Layout>
      <div className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate('/profile')}
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h2 className="text-2xl font-bold text-gray-900">Mon compte</h2>
        </div>

        {/* Balance Card */}
        <Card className="bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="flex items-center gap-2 mb-2">
              <WalletIcon className="w-5 h-5" />
              <span className="text-indigo-100">Solde disponible</span>
            </div>
            <p className="text-4xl font-bold mb-4">
              {account?.balance.toLocaleString() || '0'} {account?.currency || 'GNF'}
            </p>
            <Button
              onClick={() => setShowRechargeDialog(true)}
              className="w-full bg-white text-indigo-600 hover:bg-indigo-50"
            >
              <Plus className="w-4 h-4 mr-2" />
              Recharger le compte
            </Button>
          </CardContent>
        </Card>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <ArrowUpCircle className="w-5 h-5 text-green-600" />
                <span className="text-sm text-gray-600">Recharges</span>
              </div>
              <p className="text-xl font-bold text-gray-900">
                {transactions.filter(t => t.type === 'recharge').reduce((sum, t) => sum + t.amount, 0).toLocaleString()} GNF
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <ArrowDownCircle className="w-5 h-5 text-red-600" />
                <span className="text-sm text-gray-600">Paiements</span>
              </div>
              <p className="text-xl font-bold text-gray-900">
                {transactions.filter(t => t.type === 'payment').reduce((sum, t) => sum + t.amount, 0).toLocaleString()} GNF
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Transaction History */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Historique des transactions</h3>
          
          {transactions.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <TrendingUp className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-600">Aucune transaction</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {transactions.slice(0, 10).map((transaction) => (
                <Card key={transaction.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${transaction.type === 'recharge' ? 'bg-green-100' : 'bg-red-100'}`}>
                        {getTransactionIcon(transaction.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-900 truncate">
                          {transaction.description}
                        </p>
                        <p className="text-sm text-gray-600">
                          {format(new Date(transaction.date), 'dd MMM yyyy à HH:mm', { locale: fr })}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className={`font-bold ${getTransactionColor(transaction.type)}`}>
                          {transaction.type === 'recharge' ? '+' : '-'}{transaction.amount.toLocaleString()} GNF
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Recharge Dialog */}
        {showRechargeDialog && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-md max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <CardTitle>Recharger le compte</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="amount">Montant (GNF)</Label>
                  <Input
                    id="amount"
                    type="number"
                    placeholder="Ex: 50000"
                    value={rechargeAmount}
                    onChange={(e) => setRechargeAmount(e.target.value)}
                  />
                  <p className="text-sm text-gray-500">Minimum: 1,000 GNF</p>
                </div>

                {/* Quick amounts */}
                <div>
                  <Label className="mb-2 block">Montants rapides</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {quickAmounts.map((amount) => (
                      <Button
                        key={amount}
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => setRechargeAmount(amount.toString())}
                      >
                        {(amount / 1000).toLocaleString()}K
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Payment Method */}
                <div className="space-y-2">
                  <Label>Méthode de paiement</Label>
                  <RadioGroup value={paymentMethod} onValueChange={(value) => setPaymentMethod(value as PaymentMethod)}>
                    <div className="flex items-center space-x-3 border rounded-lg p-3 cursor-pointer hover:bg-gray-50">
                      <RadioGroupItem value="mobile_money" id="recharge_mobile" />
                      <Label htmlFor="recharge_mobile" className="flex items-center gap-2 cursor-pointer flex-1">
                        <Smartphone className="w-4 h-4 text-green-600" />
                        <span className="text-sm">Mobile Money</span>
                      </Label>
                    </div>

                    <div className="flex items-center space-x-3 border rounded-lg p-3 cursor-pointer hover:bg-gray-50">
                      <RadioGroupItem value="bank_account" id="recharge_bank" />
                      <Label htmlFor="recharge_bank" className="flex items-center gap-2 cursor-pointer flex-1">
                        <CreditCard className="w-4 h-4 text-blue-600" />
                        <span className="text-sm">Compte bancaire</span>
                      </Label>
                    </div>
                  </RadioGroup>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="rechargeAccountNumber">
                    {paymentMethod === 'mobile_money' ? 'Numéro de téléphone' : 'Numéro de compte'}
                  </Label>
                  <Input
                    id="rechargeAccountNumber"
                    type="text"
                    placeholder={paymentMethod === 'mobile_money' ? '+243 800 000 000' : '0000 0000 0000 0000'}
                    value={accountNumber}
                    onChange={(e) => setAccountNumber(e.target.value)}
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    onClick={() => {
                      setShowRechargeDialog(false);
                      setRechargeAmount('');
                      setAccountNumber('');
                    }}
                    disabled={isProcessing}
                  >
                    Annuler
                  </Button>
                  <Button
                    onClick={handleRecharge}
                    className="flex-1"
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                        Traitement...
                      </>
                    ) : (
                      'Confirmer'
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </Layout>
  );
}