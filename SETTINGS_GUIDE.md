# 🌍 Système de Paramètres - Guide d'utilisation

## Vue d'ensemble

Un système complet de paramètres a été intégré à votre application PaySmart. Cela vous permet de:
- **Changer la langue** (Français, English, Español, العربية)
- **Changer l'apparence** (Clair, Sombre, Système)
- **Persister les paramètres** dans le navigateur

---

## 📁 Structure des fichiers créés

```
src/app/
├── context/
│   └── SettingsContext.tsx           # Context global pour les paramètres
├── components/
│   └── settings/
│       ├── SettingsDialog.tsx        # Dialogue rapide dans le top bar
│       └── Settings.tsx              # Page complète des paramètres
├── utils/
│   ├── translations.ts               # Dictionnaire multilingue
│   └── useTranslation.ts             # Hook pour utiliser les traductions
└── routes.tsx                        # Routes mises à jour
```

---

## 🚀 Comment ça marche

### 1. **Context API (SettingsContext.tsx)**
- Gère l'état global: `language` et `theme`
- Persiste les valeurs dans `localStorage`
- Applique le thème au DOM automatiquement

### 2. **Translations (translations.ts)**
- Dictionnaire complet des traductions
- Supporte 4 langues
- Facilement extensible

### 3. **Hook useTranslation.ts**
- Fournit les traductions dans tous les composants
- Réactiv aux changements de langue

### 4. **Composants**
- **SettingsDialog.tsx**: Accès rapide depuis le top bar (icône ⚙️)
- **Settings.tsx**: Page dédiée aux paramètres (`/settings`)

---

## 💾 Utilisation du système

### Dans un composant React:

```tsx
import { useSettings } from '../../context/SettingsContext';
import { useTranslation } from '../../utils/useTranslation';

export function MonComposant() {
  const { language, setLanguage, theme, setTheme } = useSettings();
  const t = useTranslation();

  return (
    <div>
      <p>{t.common.settings}</p>
      <p>Langue actuelle: {language}</p>
      <p>Thème actuel: {theme}</p>
    </div>
  );
}
```

---

## 🎨 Utiliser les traductions

```tsx
const t = useTranslation();

// Accéder aux traductions
console.log(t.common.save);      // "Enregistrer"
console.log(t.bills.title);      // "Factures"
console.log(t.auth.login);       // "Connexion"
```

### Ajouter de nouvelles traductions:

1. Ouvrez `src/app/utils/translations.ts`
2. Ajoutez la clé dans chaque langue:

```tsx
export const translations = {
  en: {
    mySection: {
      myKey: 'My value'
    }
  },
  fr: {
    mySection: {
      myKey: 'Ma valeur'
    }
  },
  // ... autres langues
};
```

---

## 🔧 Ajouter une nouvelle langue

1. Ajoutez la langue dans `translations.ts`:

```tsx
// Dans le type Language
type Language = 'en' | 'fr' | 'es' | 'ar' | 'de'; // Ajout de 'de' pour l'allemand

// Ajoutez les traductions
export const translations = {
  de: {
    common: { /* ... */ },
    dashboard: { /* ... */ },
    // ...
  }
};
```

2. Mettez à jour le sélecteur dans `SettingsDialog.tsx` et `Settings.tsx`:

```tsx
<SelectItem value="de">🇩🇪 Deutsch</SelectItem>
```

---

## 🌓 Fonctionnement du thème

Le système applique automatiquement:
- **Light**: Classe `light` non appliquée
- **Dark**: Ajoute la classe `dark` au `<html>`
- **System**: Détecte les préférences système avec `prefers-color-scheme`

Les changements sont persistés dans `localStorage` avec la clé `app-theme`.

---

## 📱 Accès aux paramètres

### Accès rapide (Top Bar):
Cliquez sur l'icône ⚙️ dans le coin supérieur droit

### Accès complet:
Allez à `/settings` ou utilisez la navigation

---

## 🔒 Stockage des données

Toutes les préférences sont stockées en local:
- **localStorage**: Clés `app-language` et `app-theme`
- Aucune donnée n'est envoyée au serveur
- Persiste entre les sessions navigateur

Pour nettoyer:
```javascript
localStorage.removeItem('app-language');
localStorage.removeItem('app-theme');
```

---

## 🐛 Dépannage

**Q: Les traductions ne s'affichent pas?**
- Assurez-vous que le composant est entouré par `SettingsProvider`
- Vérifiez le hook `useTranslation()`

**Q: Le thème ne change pas?**
- Vérifiez la console du navigateur pour les erreurs
- Vérifiez que votre CSS supporte la classe `dark`

**Q: Les paramètres ne se persistent pas?**
- Vérifiez les paramètres du navigateur pour localStorage
- Essayez en mode incognito

---

## 🚀 Prochaines étapes possibles

- [ ] Synchroniser avec Supabase (profil utilisateur)
- [ ] Ajouter des thèmes personnalisés
- [ ] Ajouter des paramètres de notifications
- [ ] Ajouter des paramètres de confidentialité
- [ ] Exporter/Importer les paramètres

---

## 📝 Notes

- Les traductions couvrent tous les éléments majeurs de l'application
- Le système est facilement extensible
- Les performances sont optimisées avec les hooks React
- Compatible avec Tailwind CSS et next-themes (si utilisé)
