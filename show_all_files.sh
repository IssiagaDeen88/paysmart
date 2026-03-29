#!/bin/bash

# Script pour afficher tous les fichiers du projet paysmart
# Utilisation: bash show_all_files.sh

echo "==================================="
echo "PROJET PAYSMART - TOUS LES FICHIERS"
echo "==================================="
echo ""

# Fonction pour afficher un fichier
show_file() {
    local file=$1
    echo "📄 FICHIER: $file"
    echo "-----------------------------------"
    cat "$file"
    echo ""
    echo ""
}

# Configuration files
echo "📦 FICHIERS DE CONFIGURATION"
echo "==================================="
show_file "package.json"
show_file "vite.config.ts"
show_file "postcss.config.mjs"

# Source files
echo "📝 FICHIERS SOURCE PRINCIPAUX"
echo "==================================="
show_file "src/app/App.tsx"
show_file "src/app/routes.tsx"
show_file "src/app/types.ts"
show_file "src/app/utils/storage.ts"

# Auth components
echo "🔐 COMPOSANTS D'AUTHENTIFICATION"
echo "==================================="
show_file "src/app/components/auth/Login.tsx"
show_file "src/app/components/auth/Register.tsx"

# Bills components
echo "📋 COMPOSANTS DE GESTION DES FACTURES"
echo "==================================="
show_file "src/app/components/bills/AddBill.tsx"
show_file "src/app/components/bills/BillDetails.tsx"
show_file "src/app/components/bills/BillsList.tsx"
show_file "src/app/components/bills/EditBill.tsx"

# Dashboard
echo "📊 COMPOSANT DASHBOARD"
echo "==================================="
show_file "src/app/components/dashboard/Dashboard.tsx"

# Layout
echo "🎨 COMPOSANT LAYOUT"
echo "==================================="
show_file "src/app/components/layout/Layout.tsx"

# Payments
echo "💳 COMPOSANTS DE PAIEMENT"
echo "==================================="
show_file "src/app/components/payments/PaymentConfirmation.tsx"
show_file "src/app/components/payments/PaymentHistory.tsx"

# Profile
echo "👤 COMPOSANT PROFIL"
echo "==================================="
show_file "src/app/components/profile/Profile.tsx"

# Wallet
echo "💰 COMPOSANT WALLET"
echo "==================================="
show_file "src/app/components/wallet/Wallet.tsx"

# UI Components (principaux)
echo "🎨 COMPOSANTS UI PRINCIPAUX"
echo "==================================="
show_file "src/app/components/ui/button.tsx"
show_file "src/app/components/ui/card.tsx"
show_file "src/app/components/ui/input.tsx"
show_file "src/app/components/ui/label.tsx"
show_file "src/app/components/ui/badge.tsx"
show_file "src/app/components/ui/checkbox.tsx"
show_file "src/app/components/ui/radio-group.tsx"
show_file "src/app/components/ui/sonner.tsx"
show_file "src/app/components/ui/utils.ts"

# Styles
echo "🎨 FICHIERS DE STYLE"
echo "==================================="
show_file "src/styles/fonts.css"
show_file "src/styles/index.css"
show_file "src/styles/tailwind.css"
show_file "src/styles/theme.css"

echo "==================================="
echo "✅ FIN DU LISTING"
echo "==================================="
