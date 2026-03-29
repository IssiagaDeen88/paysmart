# 📦 FICHIERS DE CONFIGURATION À CRÉER

## 1. package.json

```json
{
  "name": "paysmart",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@radix-ui/react-checkbox": "1.1.4",
    "@radix-ui/react-dialog": "1.1.6",
    "@radix-ui/react-label": "2.1.2",
    "@radix-ui/react-radio-group": "1.2.3",
    "@radix-ui/react-slot": "1.1.2",
    "class-variance-authority": "0.7.1",
    "clsx": "2.1.1",
    "date-fns": "3.6.0",
    "lucide-react": "0.487.0",
    "react": "18.3.1",
    "react-dom": "18.3.1",
    "react-router": "7.13.0",
    "sonner": "2.0.3",
    "tailwind-merge": "3.2.0"
  },
  "devDependencies": {
    "@tailwindcss/vite": "4.1.12",
    "@types/react": "^18.3.1",
    "@types/react-dom": "^18.3.0",
    "@vitejs/plugin-react": "4.7.0",
    "tailwindcss": "4.1.12",
    "typescript": "^5.6.3",
    "vite": "6.3.5"
  }
}
```

## 2. vite.config.ts

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
});
```

## 3. postcss.config.mjs

```javascript
export default {
  plugins: {
    tailwindcss: {},
  },
};
```

## 4. tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

## 5. tsconfig.node.json

```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

## 6. index.html (à la racine)

```html
<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>paysmart - Gestion de factures</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

## 7. src/main.tsx

```typescript
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './app/App';
import './styles/index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

## 8. .gitignore

```
# Logs
logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*
lerna-debug.log*

node_modules
dist
dist-ssr
*.local

# Editor directories and files
.vscode/*
!.vscode/extensions.json
.idea
.DS_Store
*.suo
*.ntvs*
*.njsproj
*.sln
*.sw?
```

---

## 🚀 INSTALLATION RAPIDE

```bash
# 1. Créer le dossier
mkdir paysmart && cd paysmart

# 2. Créer les fichiers de configuration ci-dessus

# 3. Installer les dépendances
npm install

# 4. Créer la structure de dossiers
mkdir -p src/app/components/{auth,bills,dashboard,layout,payments,profile,wallet,ui}
mkdir -p src/app/utils
mkdir -p src/styles

# 5. Copier tous les fichiers du code source (voir liste complète)

# 6. Lancer l'application
npm run dev
```

## 📁 LISTE DES FICHIERS SOURCE À CRÉER

Vous devez maintenant créer et copier le contenu de ces fichiers :

### Fichiers principaux
- `src/app/App.tsx`
- `src/app/routes.tsx`
- `src/app/types.ts`
- `src/app/utils/storage.ts`

### Composants Auth
- `src/app/components/auth/Login.tsx`
- `src/app/components/auth/Register.tsx`

### Composants Bills
- `src/app/components/bills/AddBill.tsx`
- `src/app/components/bills/BillDetails.tsx`
- `src/app/components/bills/BillsList.tsx`
- `src/app/components/bills/EditBill.tsx`

### Composants Dashboard
- `src/app/components/dashboard/Dashboard.tsx`

### Composants Layout
- `src/app/components/layout/Layout.tsx`

### Composants Payments
- `src/app/components/payments/PaymentConfirmation.tsx`
- `src/app/components/payments/PaymentHistory.tsx`

### Composants Profile
- `src/app/components/profile/Profile.tsx`

### Composants Wallet
- `src/app/components/wallet/Wallet.tsx`

### Composants UI (tous les fichiers dans src/app/components/ui/)
- badge.tsx
- button.tsx
- card.tsx
- checkbox.tsx
- input.tsx
- label.tsx
- radio-group.tsx
- sonner.tsx
- utils.ts
- etc.

### Styles
- `src/styles/fonts.css`
- `src/styles/index.css`
- `src/styles/tailwind.css`
- `src/styles/theme.css`

---

**Note :** Demandez-moi le contenu de chaque fichier spécifique si nécessaire. Je peux vous les fournir un par un ou par groupe.
