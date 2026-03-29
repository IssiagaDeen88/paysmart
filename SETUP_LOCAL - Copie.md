# 🚀 Guide d'installation locale - paysmart

## Structure du projet

```
paysmart/
├── package.json
├── vite.config.ts
├── postcss.config.mjs
├── src/
│   ├── app/
│   │   ├── App.tsx
│   │   ├── routes.tsx
│   │   ├── types.ts
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   │   ├── Login.tsx
│   │   │   │   └── Register.tsx
│   │   │   ├── bills/
│   │   │   │   ├── AddBill.tsx
│   │   │   │   ├── BillDetails.tsx
│   │   │   │   ├── BillsList.tsx
│   │   │   │   └── EditBill.tsx
│   │   │   ├── dashboard/
│   │   │   │   └── Dashboard.tsx
│   │   │   ├── layout/
│   │   │   │   └── Layout.tsx
│   │   │   ├── payments/
│   │   │   │   ├── PaymentConfirmation.tsx
│   │   │   │   └── PaymentHistory.tsx
│   │   │   ├── profile/
│   │   │   │   └── Profile.tsx
│   │   │   ├── wallet/
│   │   │   │   └── Wallet.tsx
│   │   │   └── ui/ (composants d'interface)
│   │   └── utils/
│   │       └── storage.ts
│   └── styles/
│       ├── fonts.css
│       ├── index.css
│       ├── tailwind.css
│       └── theme.css
└── index.html
```

## 📋 Étapes d'installation

### 1. Créer le projet

```bash
# Créer le dossier du projet
mkdir paysmart
cd paysmart

# Initialiser npm
npm init -y
```

### 2. Installer les dépendances

Copier le contenu du fichier `package.json` ci-dessous et installer :

```bash
npm install
```

### 3. Créer les fichiers de configuration

Créer ces fichiers à la racine :
- `vite.config.ts`
- `postcss.config.mjs`
- `index.html`

### 4. Créer la structure des dossiers

```bash
mkdir -p src/app/components/auth
mkdir -p src/app/components/bills
mkdir -p src/app/components/dashboard
mkdir -p src/app/components/layout
mkdir -p src/app/components/payments
mkdir -p src/app/components/profile
mkdir -p src/app/components/wallet
mkdir -p src/app/components/ui
mkdir -p src/app/utils
mkdir -p src/styles
```

### 5. Copier tous les fichiers

Vous devez créer et copier le contenu de tous les fichiers listés dans la structure ci-dessus.

### 6. Lancer l'application

```bash
# Démarrer le serveur de développement
npm run dev

# Ouvrir http://localhost:5173 dans votre navigateur
```

## 🔧 Dépendances principales

- **React 18** - Framework UI
- **TypeScript** - Typage statique
- **Vite** - Build tool
- **Tailwind CSS v4** - Styling
- **React Router** - Navigation
- **date-fns** - Gestion des dates
- **Lucide React** - Icônes
- **Sonner** - Toast notifications

## 📱 Fonctionnalités

✅ Authentification (simulation)
✅ Tableau de bord avec statistiques
✅ Gestion complète des factures (CRUD)
✅ 6 catégories de factures
✅ Système de compte avec solde
✅ Recharge du compte
✅ Paiement des factures depuis le solde
✅ Historique des transactions
✅ Historique des paiements
✅ Notifications et alertes
✅ Interface responsive (mobile-first)
✅ Stockage local (localStorage)

## 🚀 Commandes npm

```bash
npm run dev      # Démarre le serveur de développement
npm run build    # Build pour production
npm run preview  # Preview du build de production
```

## 💡 Notes importantes

- Les données sont stockées en **localStorage**
- L'authentification est simulée (pas de vraie sécurité)
- Les paiements sont simulés (délai de 2 secondes)
- Pour une version production, intégrer Supabase pour :
  - Authentification réelle
  - Base de données persistante
  - Notifications push
  - Sécurité des données

## 📞 Support

Pour toute question ou problème, référez-vous à la documentation de chaque dépendance :
- [React](https://react.dev)
- [Vite](https://vitejs.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [React Router](https://reactrouter.com)

---

**Développé avec ❤️ pour simplifier la gestion des factures**
