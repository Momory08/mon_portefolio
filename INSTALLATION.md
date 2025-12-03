# 🎯 GUIDE D'INSTALLATION ÉTAPE PAR ÉTAPE

## Prérequis

Assurez-vous que vous avez :
- ✅ Node.js installé (version 14+)
- ✅ npm installé
- ✅ Un terminal/console ouvert

**Vérifier :**
```bash
node --version  # Devrait afficher v14.0.0 ou plus
npm --version   # Devrait afficher une version
```

---

## 🚀 ÉTAPE 1 : Ouvrir le terminal

### Windows (PowerShell)
1. Appuyez sur `Win + R`
2. Tapez : `powershell`
3. Appuyez sur Entrée

### Windows (CMD)
1. Appuyez sur `Win + R`
2. Tapez : `cmd`
3. Appuyez sur Entrée

### macOS / Linux
Ouvrez le terminal depuis Applications

---

## 📂 ÉTAPE 2 : Naviguer au dossier du projet

```bash
cd c:\Users\oumba\Desktop\portefolio\portefo-pmo
```

**Vous devriez voir dans le terminal :**
```
PS C:\Users\oumba\Desktop\portefolio\portefo-pmo>
```

ou

```
C:\Users\oumba\Desktop\portefolio\portefo-pmo>
```

---

## 📦 ÉTAPE 3 : Installer les dépendances

```bash
npm install
```

**Le terminal affichera :**
```
added 150 packages in 30s
```

✅ C'est bon ! Les dépendances sont installées.

---

## ▶️ ÉTAPE 4 : Lancer l'application

```bash
npm start
```

**Attendez quelques secondes...**

**Vous devriez voir :**
```
Compiled successfully!

You can now view portefo-pmo in the browser.

  Local:            http://localhost:3000
  On Your Network:  http://192.168.x.x:3000
```

Et le navigateur s'ouvre automatiquement.

---

## 🎉 ÉTAPE 5 : Tester les features

### 1️⃣ Loader (3 secondes)
- [ ] Le loader s'affiche avec "Loading KANDE.dev…"
- [ ] Il disparaît après 3 secondes
- [ ] Animation fade-out fluide

### 2️⃣ Multilingue
- [ ] Regardez en haut à droite (Navbar)
- [ ] Vous voyez 🇬🇧 **EN** (ou 🇫🇷 **FR**)
- [ ] Cliquez sur le bouton
- [ ] Le texte change en français/anglais

Avant : `About | Skills | Projects...`
Après : `À Propos | Compétences | Projets...`

### 3️⃣ Console (Vérification)
- [ ] Appuyez sur `F12`
- [ ] Onglet "Console"
- [ ] Aucune erreur en rouge

---

## 🛑 ÉTAPE 6 : Arrêter l'application

Pour arrêter l'application :
1. Dans le terminal
2. Appuyez sur `Ctrl + C`
3. Appuyez sur `Y` et Entrée

---

## 🔄 ÉTAPE 7 : Redémarrer l'application

Pour relancer :
```bash
npm start
```

Le loader apparaîtra à nouveau !

---

## 📝 ÉTAPE 8 : Maintenant, mettez à jour vos composants

### Mettre à jour Hero.jsx

Ouvrez `src/components/Hero.jsx` et modifiez :

**DE :**
```jsx
<h1 className="display-4 fw-bold">
  Salut, je suis <span>KANDE</span>
</h1>
```

**À :**
```jsx
import { useTranslation } from 'react-i18next';

function Hero() {
  const { t } = useTranslation();
  
  return (
    <h1 className="display-4 fw-bold">
      {t('hero.title')} <span>KANDE</span>
    </h1>
  );
}
```

Sauvegardez (Ctrl+S) et le site se met à jour automatiquement !

---

## 🎨 ÉTAPE 9 : Ajouter une section Parallax

Exemple dans un composant :

```jsx
import ParallaxSection from './components/ParallaxSection';
import { useTranslation } from 'react-i18next';

function Projects() {
  const { t } = useTranslation();
  
  return (
    <ParallaxSection 
      image="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=500&fit=crop"
      strength={-300}
    >
      <h2>{t('projects.title')}</h2>
      <p>Mes projets avec un effet parallax</p>
    </ParallaxSection>
  );
}
```

---

## ✅ ÉTAPE 10 : Vérification complète

Checklist finale :

- [ ] Terminal : `npm install` réussi
- [ ] Terminal : `npm start` compilé correctement
- [ ] Navigateur : Loader affiche 3 sec
- [ ] Navigateur : Bouton langue visible
- [ ] Navigateur : Changement langue fonctionne
- [ ] Console (F12) : Aucune erreur rouge
- [ ] Mobile : Site responsive

---

## 🎯 Prochaines étapes recommandées

### Immédiat
1. ✅ Vérifier tous les tests ci-dessus
2. ✅ Explorer les fichiers créés
3. ✅ Lire `QUICK_START.md`

### Court terme (15 min)
1. Mettre à jour Hero.jsx avec traductions
2. Tester le changement de langue
3. Ajouter une section Parallax

### Moyen terme (30-45 min)
1. Mettre à jour tous les composants
2. Ajouter toutes les traductions
3. Ajouter plusieurs sections Parallax

### Long terme (1-2h)
1. Personnaliser les couleurs
2. Optimiser les images
3. Compléter le contenu multilingue

---

## 🐛 Problèmes ?

### Le site ne s'ouvre pas au démarrage
**Solution :**
1. Allez manuellement sur http://localhost:3000
2. Rafraîchissez la page (F5)

### Erreur "npm: command not found"
**Solution :**
1. Installez Node.js
2. Redémarrez le terminal
3. Réessayez

### "Module not found"
**Solution :**
```bash
npm install
```

### Loader n'apparaît pas
**Solution :**
1. Vérifier F12 Console pour erreurs
2. Rafraîchissez la page (F5)
3. Redémarrez `npm start`

**Besoin d'aide ?** → Voir `TROUBLESHOOTING.md`

---

## 📚 Ressources

Maintenant que c'est installé :

1. **Lire la doc :** [INDEX.md](./INDEX.md)
2. **Guide rapide :** [QUICK_START.md](./QUICK_START.md)
3. **Dépannage :** [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
4. **Exemples :** [ExampleComponent.jsx](./src/components/ExampleComponent.jsx)

---

## 🎉 Bravo !

Vous avez installe avec succès :
- ✅ Multilingue FR/EN
- ✅ Loader animé
- ✅ Effets Parallax

**À vous de jouer ! 🚀**

---

**Questions ?** Consultez les guides de documentation ou les commentaires dans les fichiers de code.

*Installation Guide - v1.0 - 2025*
