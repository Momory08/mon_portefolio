# 🖥️ COMMANDES UTILES

## 🚀 Démarrage

### Installation complète
```bash
npm install
```

### Lancer le serveur de développement
```bash
npm start
```

### Compiler pour production
```bash
npm run build
```

### Tester l'application
```bash
npm test
```

---

## 🔧 Commandes NPM

### Voir les versions des packages
```bash
npm list
```

### Mettre à jour les packages
```bash
npm update
```

### Nettoyer le cache npm
```bash
npm cache clean --force
```

### Réinstaller complètement
```bash
rm -r node_modules
rm package-lock.json
npm install
```

---

## 🌐 Affichage local

### Navigateur local (DEV)
```
http://localhost:3000
```

### Réseau local (Tester sur téléphone)
Affichée dans le terminal au démarrage
```
Local:   http://localhost:3000
Network: http://192.168.X.X:3000
```

---

## 🔍 Débogage

### DevTools du navigateur
Appuyez sur : **F12**

### Console (erreurs)
Dans DevTools : Onglet **Console**

### Sources (code)
Dans DevTools : Onglet **Sources**

### Network (requêtes)
Dans DevTools : Onglet **Network**

---

## 📝 Édition

### Format le code automatiquement
```bash
npm run format
```

### Linter (vérifier le code)
```bash
npm run lint
```

---

## 🗂️ Fichiers importants

### Configuration
```
src/i18n/config.js         # Multilingue
```

### Traductions
```
src/i18n/locales/en.json   # Anglais
src/i18n/locales/fr.json   # Français
```

### Composants
```
src/components/Loader.jsx              # Loader
src/components/LanguageSwitcher.jsx    # Bouton langue
src/components/ParallaxSection.jsx     # Parallax
src/components/Navbar.jsx              # Navbar (modifié)
```

### Points d'entrée
```
src/index.js               # Entrée (modifié)
src/App.js                 # Principal (modifié)
```

---

## 📦 Gestion des dépendances

### Installer une nouvelle librairie
```bash
npm install nom-du-package
```

### Installer une librairie de développement
```bash
npm install --save-dev nom-du-package
```

### Supprimer une librairie
```bash
npm uninstall nom-du-package
```

### Voir les dépendances installées
```bash
npm list
```

### Voir les dépendances obsolètes
```bash
npm outdated
```

---

## 🎯 Commandes utiles au quotidien

### Démarrer avec clear console
```bash
npm start
# Puis Ctrl+L pour clear
```

### Redémarrer après crash
```bash
# Ctrl + C pour arrêter
# Puis relancer
npm start
```

### Arrêter le serveur
```bash
Ctrl + C
```

---

## 🐛 Dépannage par commande

### Node et npm introuvables
```bash
# Vérifier installation
node --version
npm --version

# Si erreur : Installer Node.js depuis nodejs.org
```

### Module not found
```bash
# Réinstaller
npm install
```

### Problèmes de cache
```bash
npm cache clean --force
npm install
```

### Port 3000 déjà utilisé
```bash
# Utiliser un autre port
PORT=3001 npm start
```

### Erreur de compilation
```bash
# Vérifier la console pour l'erreur
# Corriger le fichier indiqué
# npm start va recompiler automatiquement
```

---

## 📊 Vérifications

### Vérifier la structure
```bash
# Linux/Mac
ls -la src/i18n/
ls -la src/components/

# Windows PowerShell
dir src/i18n/
dir src/components/
```

### Vérifier que tout fonctionne
1. `npm install` → Pas d'erreurs
2. `npm start` → Compilé avec succès
3. Navigateur → Loader visible
4. Console (F12) → Pas d'erreurs rouges

---

## 🔐 Sécurité

### Auditer les packages
```bash
npm audit
```

### Corriger les vulnérabilités
```bash
npm audit fix
```

---

## 📈 Performance

### Analyser la taille du build
```bash
npm run build
# Voir la taille dans le dossier build/
```

### Tester le build en local
```bash
npm run build
npx serve -s build
# Puis ouvrir http://localhost:3000
```

---

## 🎓 Commandes avancées

### Éjecter (⚠️ Irréversible)
```bash
npm run eject
```

### Mettre à jour tous les packages
```bash
npm update
```

### Nettoyer complètement
```bash
npm ci
```

---

## 🌐 Variables d'environnement

### Fichier .env
Créer `.env` à la racine du projet :
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_ENV=development
```

Utiliser dans le code :
```javascript
process.env.REACT_APP_API_URL
```

---

## 📝 Notes

### Après chaque modification du code
- Sauvegarder (Ctrl+S)
- Le site se recharge automatiquement
- Vérifier la console pour erreurs

### Si une erreur apparaît
- Lire le message d'erreur
- Corriger le fichier
- Le site recharge automatiquement

### Si rien ne change
- Rafraîchir le navigateur (Ctrl+R ou F5)
- Vérifier la console (F12)
- Redémarrer npm start (Ctrl+C puis npm start)

---

## 🎯 Quick Reference

```
npm install         → Installer dépendances
npm start           → Lancer le serveur
npm run build       → Compiler pour production
npm test            → Lancer les tests
Ctrl+C              → Arrêter le serveur
F12                 → Ouvrir DevTools
Ctrl+Shift+R        → Rafraîchir (clear cache)
```

---

## 📞 Besoin d'aide ?

Consultez les guides :
- [QUICK_START.md](./QUICK_START.md)
- [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
- [INSTALLATION.md](./INSTALLATION.md)

---

*Commandes utiles - 2025*
