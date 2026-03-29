# 📋 Exemples d'Intégration

## Exemple 1: Composant avec Traductions Multilingues

```tsx
import { useTranslation } from '../../utils/useTranslation';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export function MonComposant() {
  const t = useTranslation();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.bills.title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p>{t.bills.description}</p>
        <button className="btn">
          {t.bills.add}
        </button>
      </CardContent>
    </Card>
  );
}
```

---

## Exemple 2: Formulaire Traduit

```tsx
import { useTranslation } from '../../utils/useTranslation';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';

export function LoginForm() {
  const t = useTranslation();

  return (
    <form className="space-y-4">
      <div>
        <Label>{t.auth.email}</Label>
        <Input type="email" placeholder={t.auth.email} />
      </div>
      
      <div>
        <Label>{t.auth.password}</Label>
        <Input type="password" placeholder={t.auth.password} />
      </div>
      
      <Button className="w-full">
        {t.auth.login}
      </Button>
      
      <p className="text-center text-sm">
        {t.auth.dontHaveAccount}{' '}
        <a href="/register" className="text-indigo-600">
          {t.auth.signUp}
        </a>
      </p>
    </form>
  );
}
```

---

## Exemple 3: Composant Réactif aux Paramètres

```tsx
import { useSettings } from '../../context/SettingsContext';
import { useTranslation } from '../../utils/useTranslation';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export function InfoPanel() {
  const { language, theme } = useSettings();
  const t = useTranslation();

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.common.settings}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        <p>Langue active: <strong>{language.toUpperCase()}</strong></p>
        <p>Thème actif: <strong>{theme}</strong></p>
        <div className={`p-3 rounded ${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'}`}>
          Cet élément se met à jour selon le thème!
        </div>
      </CardContent>
    </Card>
  );
}
```

---

## Exemple 4: Ajouter des Traductions Personnalisées

### Étape 1: Ajouter dans `translations.ts`

```tsx
export const translations = {
  en: {
    // ... traductions existantes ...
    invoice: {
      title: 'Invoices',
      billNumber: 'Invoice Number',
      dueDate: 'Due Date',
      status: 'Status',
      amount: 'Amount',
      paid: 'Paid',
      pending: 'Pending',
      overdue: 'Overdue',
    }
  },
  fr: {
    invoice: {
      title: 'Factures',
      billNumber: 'Numéro de facture',
      dueDate: 'Date d\'échéance',
      status: 'Statut',
      amount: 'Montant',
      paid: 'Payée',
      pending: 'En attente',
      overdue: 'En retard',
    }
  },
  // ...
};
```

### Étape 2: Utiliser dans le composant

```tsx
import { useTranslation } from '../../utils/useTranslation';

export function InvoiceCard({ invoice }) {
  const t = useTranslation();

  return (
    <div className="border rounded p-4">
      <h3>{t.invoice.billNumber}: {invoice.id}</h3>
      <p>{t.invoice.dueDate}: {invoice.dueDate}</p>
      <p>{t.invoice.amount}: ${invoice.amount}</p>
      <span className="badge">
        {invoice.status === 'paid' && t.invoice.paid}
        {invoice.status === 'pending' && t.invoice.pending}
        {invoice.status === 'overdue' && t.invoice.overdue}
      </span>
    </div>
  );
}
```

---

## Exemple 5: Menu Conditionnel par Langue

```tsx
import { useTranslation } from '../../utils/useTranslation';
import { useSettings } from '../../context/SettingsContext';

export function LanguageSpecificMenu() {
  const t = useTranslation();
  const { language } = useSettings();

  return (
    <div>
      {language === 'ar' && (
        <div className="text-right">
          {/* Menu spécifique à l'arabe */}
          <p>{t.common.settings}</p>
        </div>
      )}
      
      {['fr', 'en', 'es'].includes(language) && (
        <div className="text-left">
          {/* Menu standard */}
          <p>{t.common.settings}</p>
        </div>
      )}
    </div>
  );
}
```

---

## Exemple 6: Message Dynamique

```tsx
import { useTranslation } from '../../utils/useTranslation';
import { toast } from 'sonner';

export function SaveButton() {
  const t = useTranslation();

  const handleSave = async () => {
    try {
      // Votre logique de sauvegarde...
      toast.success(t.common.save); // Message traduit!
    } catch (error) {
      toast.error('Erreur lors de la sauvegarde');
    }
  };

  return (
    <button onClick={handleSave}>
      {t.common.save}
    </button>
  );
}
```

---

## Exemple 7: Composant Dashboard Complet

```tsx
import { useTranslation } from '../../utils/useTranslation';
import { Layout } from '../layout/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';

export function Dashboard() {
  const t = useTranslation();

  return (
    <Layout>
      <div className="p-4 space-y-4">
        <h1 className="text-3xl font-bold">
          {t.common.welcome}!
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>{t.bills.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{t.bills.description}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t.payments.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p>{t.payments.description}</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}
```

---

## Raccourcis Utiles

### Importer et utiliser en une ligne
```tsx
import { useTranslation } from '../../utils/useTranslation';

const MyComponent = () => {
  const t = useTranslation();
  return <h1>{t.common.settings}</h1>;
};
```

### Ne pas oublier d'importer le hook
```tsx
// ❌ Ceci ne fonctionnera pas:
export function MyComponent() {
  return <h1>{t.common.settings}</h1>; // t n'est pas défini
}

// ✅ Ceci fonctionne:
import { useTranslation } from '../../utils/useTranslation';

export function MyComponent() {
  const t = useTranslation();
  return <h1>{t.common.settings}</h1>;
}
```

---

## Styles Recommandés pour l'Apparence

### Dans vos composants
```tsx
import { useSettings } from '../../context/SettingsContext';

export function MonComposant() {
  const { theme } = useSettings();

  return (
    <div className={`
      ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-white text-black'}
      p-4 rounded transition-colors
    `}>
      Contenu
    </div>
  );
}
```

Ou utilisez directement les classes Tailwind `dark:` que Tailwind applique quand la classe `dark` est sur l'élément `<html>`.

---

## ✨ Tips & Tricks

1. **Réutiliser les traductions** - Créez des objets partagés
```tsx
const errorMessages = {
  required: t.auth.email, // Réutiliser
};
```

2. **Traductions dynamiques** - Construire des clés
```tsx
const getTranslation = (key: string) => {
  const keys = key.split('.');
  let value: any = t;
  for (const k of keys) {
    value = value[k];
  }
  return value;
};
```

3. **Fallback si traduction manquante**
```tsx
const translate = (key: string, fallback: string) => {
  return translations[language]?.[key] || fallback;
};
```

---

## 🎉 Vous êtes prêt à utiliser le système!

Tous les exemples ci-dessus sont prêts à copier-coller dans vos composants.
