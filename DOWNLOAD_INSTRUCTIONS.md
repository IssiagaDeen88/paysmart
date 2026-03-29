# 📥 COMMENT OBTENIR LE CODE EN LOCAL

## 🎯 3 Options pour récupérer le code

---

## ✨ OPTION 1 : Export automatique depuis Figma Make (PLUS SIMPLE)

Si vous utilisez Figma Make, cherchez le bouton **"Export"**, **"Download"** ou **"Télécharger"** dans l'interface. Cela téléchargera automatiquement tout le projet avec tous les fichiers.

---

## 📋 OPTION 2 : Copie manuelle fichier par fichier

### Étape 1 : Préparer l'environnement

```bash
# Créer le dossier du projet
mkdir paysmart
cd paysmart

# Créer la structure de dossiers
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

### Étape 2 : Créer les fichiers de configuration

#### 📄 `package.json`
Créez ce fichier et copiez le contenu depuis INSTALLATION_GUIDE.md

#### 📄 `vite.config.ts`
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

#### 📄 `postcss.config.mjs`
```javascript
export default {
  plugins: {
    tailwindcss: {},
  },
};
```

#### 📄 `tsconfig.json`
Voir le contenu dans INSTALLATION_GUIDE.md

#### 📄 `index.html`
```html
<!doctype html>
<html lang="fr">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>paysmart - Gestion de factures</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

#### 📄 `src/main.tsx`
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

### Étape 3 : Installer les dépendances

```bash
npm install
```

### Étape 4 : Copier tous les fichiers source

Vous devez maintenant copier le contenu de chaque fichier. Voici la liste complète :

#### 🔹 Fichiers principaux
1. `src/app/App.tsx` - Composant principal
2. `src/app/routes.tsx` - Configuration des routes
3. `src/app/types.ts` - Types TypeScript
4. `src/app/utils/storage.ts` - Gestion du localStorage

#### 🔹 Composants d'authentification
5. `src/app/components/auth/Login.tsx`
6. `src/app/components/auth/Register.tsx`

#### 🔹 Composants de factures
7. `src/app/components/bills/AddBill.tsx`
8. `src/app/components/bills/BillDetails.tsx`
9. `src/app/components/bills/BillsList.tsx`
10. `src/app/components/bills/EditBill.tsx`

#### 🔹 Tableau de bord
11. `src/app/components/dashboard/Dashboard.tsx`

#### 🔹 Layout
12. `src/app/components/layout/Layout.tsx`

#### 🔹 Paiements
13. `src/app/components/payments/PaymentConfirmation.tsx`
14. `src/app/components/payments/PaymentHistory.tsx`

#### 🔹 Profil et Wallet
15. `src/app/components/profile/Profile.tsx`
16. `src/app/components/wallet/Wallet.tsx`

#### 🔹 Composants UI (dans src/app/components/ui/)
17. `badge.tsx`
18. `button.tsx`
19. `card.tsx`
20. `checkbox.tsx`
21. `input.tsx`
22. `label.tsx`
23. `radio-group.tsx`
24. `sonner.tsx`
25. `utils.ts`
26. Et tous les autres fichiers UI...

#### 🔹 Styles
27. `src/styles/fonts.css`
28. `src/styles/index.css`
29. `src/styles/tailwind.css`
30. `src/styles/theme.css`

### Étape 5 : Lancer l'application

```bash
npm run dev
```

Ouvrez http://localhost:5173 dans votre navigateur.

---

## 💻 OPTION 3 : Script automatique (Pour utilisateurs avancés)

Si vous avez accès à l'interface Figma Make avec les fichiers visibles :

### 1. Créer un script de téléchargement

```bash
# download_project.sh
#!/bin/bash

# Créer la structure
mkdir -p paysmart
cd paysmart
# ... (créer tous les dossiers)

# Copier tous les fichiers depuis l'interface
# (nécessite l'accès aux fichiers)
```

---

## 🔍 VÉRIFICATION DE L'INSTALLATION

Après avoir tout copié, vérifiez que vous avez :

```
paysmart/
├── ✅ package.json
├── ✅ vite.config.ts
├── ✅ postcss.config.mjs
├── ✅ tsconfig.json
├── ✅ index.html
├── ✅ node_modules/ (après npm install)
├── ✅ src/
│   ├── ✅ main.tsx
│   ├── ✅ app/
│   │   ├── ✅ App.tsx
│   │   ├── ✅ routes.tsx
│   │   ├── ✅ types.ts
│   │   ├── ✅ components/ (tous les composants)
│   │   └── ✅ utils/storage.ts
│   └── ✅ styles/ (tous les fichiers CSS)
```

---

## 🚀 COMMANDES DISPONIBLES

```bash
npm run dev      # Lancer en mode développement
npm run build    # Build pour production
npm run preview  # Prévisualiser le build
```

---

## 🆘 BESOIN D'AIDE ?

### Si vous avez des erreurs :

1. **Erreur de dépendances manquantes**
   ```bash
   npm install
   ```

2. **Port déjà utilisé**
   ```bash
   npm run dev -- --port 3000
   ```

3. **Erreurs TypeScript**
   - Vérifiez que tous les fichiers sont bien copiés
   - Vérifiez le tsconfig.json

### Pour obtenir le contenu d'un fichier spécifique :

Demandez-moi : "Donne-moi le contenu du fichier [nom_du_fichier]"

Par exemple :
- "Donne-moi le contenu de src/app/App.tsx"
- "Donne-moi le contenu de src/app/types.ts"
- etc.

---

## 📧 MÉTHODE ALTERNATIVE : Demander fichier par fichier

Si vous préférez, je peux vous donner le contenu de chaque fichier un par un. Dites-moi simplement :

"Commence par me donner les fichiers de configuration"

Puis ensuite :
- "Donne-moi les fichiers principaux"
- "Donne-moi les composants d'authentification"
- "Donne-moi les composants de factures"
- etc.

Je vous fournirai le contenu complet de chaque fichier à copier-coller.

---

**🎉 Bon courage avec votre installation !**
