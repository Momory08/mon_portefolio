# 🆘 GUIDE DE DÉPANNAGE IMMÉDIAT

## Problème : Rien ne s'affiche dans le navigateur

---

## ⚡ Solution n°1 : FICHIER start.bat (PLUS SIMPLE)

### Étape 1
Allez dans le dossier : `c:\Users\oumba\Desktop\portefolio\portefo-pmo`

### Étape 2
Trouvez le fichier : **start.bat**

### Étape 3
Double-cliquez dessus

**Attendez 30 secondes...**

✅ Si une fenêtre s'ouvre et affiche des messages → C'est bon !
✅ Le navigateur devrait s'ouvrir automatiquement

---

## ⚡ Solution n°2 : Git Bash

### Étape 1
Clic droit dans le dossier `portefo-pmo`

### Étape 2
Choisir **"Git Bash Here"**

### Étape 3
Une console s'ouvre, tapez :
```bash
npm start
```

### Étape 4
Attendez le message "Compiled successfully!"

---

## ⚡ Solution n°3 : CMD (Invite de commande)

### Étape 1
Appuyez sur : **Win + R**

### Étape 2
Tapez : **cmd**

### Étape 3
Appuyez sur Entrée

### Étape 4
Tapez :
```cmd
cd c:\Users\oumba\Desktop\portefolio\portefo-pmo
npm start
```

### Étape 5
Attendez le message "Compiled successfully!"

---

## ⚡ Solution n°4 : PowerShell (si les autres ne marchent pas)

### Étape 1
Clic droit sur **PowerShell** → Exécuter en tant qu'administrateur

### Étape 2
Tapez :
```powershell
Set-ExecutionPolicy RemoteSigned
```

### Étape 3
Appuyez sur **Y** (Yes) et Entrée

### Étape 4
Tapez :
```powershell
cd c:\Users\oumba\Desktop\portefolio\portefo-pmo
npm start
```

### Étape 5
Attendez le message "Compiled successfully!"

---

## ✅ Quand ça fonctionne

Vous verrez :
```
> portefo-pmo@0.1.0 start
> react-scripts start

Compiled successfully!

You can now view portefo-pmo in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://xxx.xxx.xxx.xxx:3000
```

Et automatiquement :
- Un navigateur s'ouvre
- Vous voyez le **Loader** (3 secondes)
- Puis le site

---

## 🔍 Troubleshooting

### J'ai lancé start.bat mais rien ne se passe
```
Solution : Attendez 60 secondes, c'est long la première fois
```

### Le navigateur ne s'ouvre pas automatiquement
```
Allez manuellement à : http://localhost:3000
```

### J'ai une erreur "npm: command not found"
```
Solution : Node.js n'est pas installé
Téléchargez depuis https://nodejs.org/
```

### J'ai une erreur de module
```
Solution : Exécutez en premier
npm install
```

### J'ai "Port 3000 is already in use"
```
Solution : Un autre processus utilise le port
Tapez : npx kill-port 3000
Puis relancez npm start
```

### Rien n'affiche toujours
```
Vérifiez :
1. Pas d'erreurs rouges dans la console
2. Appuyez sur F12 dans le navigateur
3. Onglet Console pour voir les erreurs
```

---

## 🎯 Ordre de priorité de solutions

1. **start.bat** (plus simple) ← ESSAYER D'ABORD
2. **Git Bash** (si start.bat ne fonctionne pas)
3. **CMD** (si Git Bash ne fonctionne pas)
4. **PowerShell** (dernière option)

---

## ✨ Signes que ça marche

Vous verrez :
- ✅ Loader "Loading KANDE.dev…"
- ✅ Bouton langue en haut à droite (🇬🇧/🇫🇷)
- ✅ Site se charge après 3 secondes
- ✅ Pas d'erreurs en rouge en console (F12)

---

## 📞 Si toujours rien

Consultez **TROUBLESHOOTING.md** pour plus de détails

Ou essayez les 4 solutions dans cet ordre :
1. start.bat
2. Git Bash
3. CMD
4. PowerShell

---

**Bon courage ! 🚀**

*Mise à jour : 2025*
