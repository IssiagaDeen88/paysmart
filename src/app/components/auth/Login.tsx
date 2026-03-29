import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { User } from '../../types';
import { saveUser, initializeAccount } from '../../utils/storage';
import { toast } from 'sonner';
import logo from '../../../assets/icon.png';

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !password) {
      toast.error('Veuillez remplir tous les champs');
      return;
    }

    // Simulation de connexion - En production, cela serait une vraie authentification
    const user: User = {
      id: crypto.randomUUID(),
      name: 'Utilisateur Demo',
      email: email,
      phone: '+243 800 000 000',
      created_at: new Date().toISOString()
    };

    saveUser(user);
    initializeAccount(user.id); // Initialize account with 0 balance
    toast.success('Connexion réussie !');
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-white p-3 rounded-2xl mb-4 shadow-lg w-20 h-20 flex items-center justify-center">
            <img src={logo} alt="PaySmart" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900">paysmart</h1>
          <p className="text-gray-600 mt-2">Gérez vos factures intelligemment</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Connexion</CardTitle>
            <CardDescription>Connectez-vous à votre compte</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="jean@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Mot de passe</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <Button type="submit" className="w-full">
                Se connecter
              </Button>

              <div className="text-center">
                <Button
                  type="button"
                  variant="link"
                  onClick={() => navigate('/register')}
                >
                  Pas de compte ? S'inscrire
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}