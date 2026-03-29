# Configuration Supabase pour paysmart

## 🚀 Configuration rapide

### 1. Créer un projet Supabase
1. Allez sur [supabase.com](https://supabase.com)
2. Créez un nouveau projet
3. Notez l'URL du projet et la clé API

### 2. Configurer les variables d'environnement
1. Copiez `.env.example` vers `.env`
2. Remplissez les valeurs :
```env
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

### 3. Créer les tables
1. Allez dans l'onglet "SQL Editor" de votre projet Supabase
2. Copiez-collez le contenu du fichier `supabase-schema.sql`
3. Exécutez le script

### 4. Activer l'authentification
1. Dans "Authentication" > "Settings"
2. Configurez les providers souhaités (Email, Google, etc.)
3. Pour les tests, activez "Enable email confirmations" à OFF

## 🔧 Fonctionnement

L'application utilise maintenant **Supabase en priorité** avec **localStorage en fallback** :

- ✅ **Supabase configuré** → Données stockées dans la base
- ❌ **Supabase non configuré** → Données stockées en localStorage

## 📊 Tables créées

- `users` - Utilisateurs
- `bills` - Factures
- `payments` - Paiements
- `accounts` - Comptes utilisateur
- `transactions` - Transactions
- `notifications` - Notifications

## 🔒 Sécurité

- **Row Level Security (RLS)** activé sur toutes les tables
- **Politiques RLS** créées pour isoler les données par utilisateur
- **Authentification Supabase** intégrée

## 🧪 Test

Après configuration, l'application :
1. Crée automatiquement un compte utilisateur
2. Stocke les données dans Supabase
3. Synchronise entre appareils connectés

## 📝 Migration des données existantes

Si vous aviez des données en localStorage, elles seront automatiquement migrées vers Supabase lors de la première connexion.