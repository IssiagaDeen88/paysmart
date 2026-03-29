#!/usr/bin/env python3
"""
Script pour remplacer toutes les occurrences de CDF par GNF dans les fichiers TypeScript/TSX
"""

import os
import re

# Liste des fichiers à modifier
files_to_modify = [
    './src/app/components/dashboard/Dashboard.tsx',
    './src/app/components/bills/BillsList.tsx',
    './src/app/components/bills/AddBill.tsx',
    './src/app/components/bills/BillDetails.tsx',
    './src/app/components/bills/EditBill.tsx',
    './src/app/components/payments/PaymentConfirmation.tsx',
    './src/app/components/payments/PaymentHistory.tsx',
    './src/app/components/wallet/Wallet.tsx',
]

def replace_currency_in_file(filepath):
    """Remplace toutes les occurrences de CDF par GNF dans un fichier"""
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()
        
        # Compter les occurrences avant
        count_before = content.count('CDF')
        
        # Remplacer CDF par GNF
        new_content = content.replace('CDF', 'GNF')
        
        # Compter les occurrences après
        count_after = new_content.count('CDF')
        
        # Écrire le fichier modifié
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
        
        print(f"✅ {filepath}: {count_before} occurrences remplacées")
        return count_before
    
    except FileNotFoundError:
        print(f"❌ {filepath}: fichier non trouvé")
        return 0
    except Exception as e:
        print(f"❌ {filepath}: erreur - {e}")
        return 0

def main():
    print("🔄 Remplacement de CDF par GNF...")
    print("="*50)
    
    total_replacements = 0
    
    for filepath in files_to_modify:
        replacements = replace_currency_in_file(filepath)
        total_replacements += replacements
    
    print("="*50)
    print(f"✨ Total: {total_replacements} occurrences remplacées")

if __name__ == '__main__':
    main()
