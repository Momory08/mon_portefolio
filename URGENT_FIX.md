# 🆘 PROBLÈME : Rien ne s'affiche dans le navigateur

## 🔴 Problème détecté : Erreur PowerShell

### Solution immédiate :

**Cliquez sur le fichier :** `start.bat`

Ce fichier lance automatiquement votre serveur !

---

## Si start.bat ne fonctionne pas :

### Option 1 : Utiliser Git Bash

1. Ouvrez **Git Bash** (clic droit dans le dossier)
2. Tapez :
```bash
npm start
```

### Option 2 : Utiliser Node directement

1. Ouvrez **Invite de commande (CMD)** (pas PowerShell)
2. Naviguez au dossier :
```cmd
cd c:\Users\oumba\Desktop\portefolio\portefo-pmo
```
3. Lancez :
```cmd
npm start
```

### Option 3 : Corriger PowerShell

1. Ouvrez **PowerShell EN TANT QU'ADMINISTRATEUR**
2. Exécutez :
```powershell
Set-ExecutionPolicy RemoteSigned
```
3. Répondez **Y** (Yes)
4. Puis relancez :
```powershell
npm start
```

---

## ✅ Quand ça fonctionne :

Vous verrez :
```
Compiled successfully!

You can now view portefo-pmo in the browser.

  Local:            http://localhost:3000
```

Et le navigateur s'ouvrira automatiquement avec :
- ✅ Le loader visible (3 secondes)
- ✅ Votre site après le loader

---

## 🔍 Vérification rapide

Ouvrez http://localhost:3000 dans votre navigateur manuellement.

Si vous voyez :
- **Loader** → Tout fonctionne ! ✅
- **Erreur** → Vérifiez la console (F12)
- **Rien** → Attendez 30 secondes et rafraîchissez

---

## 📞 Besoin d'aide ?

Consultez : **TROUBLESHOOTING.md**

---

*Essayez d'abord le fichier start.bat ! 🚀*
