# ✅ Checklist de Configuration & Utilisation

## 📋 Phase 1 : Installation (À faire)

- [ ] Ouvrir un terminal
- [ ] Exécuter : `npm install`
- [ ] Attendre la fin de l'installation
- [ ] Vérifier pas d'erreurs critiques

## 📋 Phase 2 : Vérification

- [ ] `src/i18n/config.js` existe ✅
- [ ] `src/i18n/locales/en.json` existe ✅
- [ ] `src/i18n/locales/fr.json` existe ✅
- [ ] `src/components/Loader.jsx` existe ✅
- [ ] `src/components/Loader.css` existe ✅
- [ ] `src/components/LanguageSwitcher.jsx` existe ✅
- [ ] `src/components/LanguageSwitcher.css` existe ✅
- [ ] `src/components/ParallaxSection.jsx` existe ✅
- [ ] `src/components/ParallaxSection.css` existe ✅
- [ ] `src/index.js` importe i18n config ✅
- [ ] `src/App.js` intègre Loader ✅
- [ ] `src/components/Navbar.jsx` intègre LanguageSwitcher ✅

## 🚀 Phase 3 : Tester les fonctionnalités

### Test 1 : Loader au démarrage
```bash
npm start
```
- [ ] Loader s'affiche 3 secondes
- [ ] Affiche "Loading KANDE.dev…"
- [ ] Disparaît avec animation fade-out
- [ ] Le site charge normal après

### Test 2 : Changement de langue
- [ ] Bouton langue visible en haut à droite (Navbar)
- [ ] Cliquer sur le bouton change la langue
- [ ] Navbar affiche "About" ou "À Propos"
- [ ] Langue persiste après rechargement

### Test 3 : Parallax (optionnel)
- [ ] Créer une section Parallax
- [ ] Vérifier l'effet au scroll
- [ ] Tester sur mobile (responsive)

## 📝 Phase 4 : Mise à jour de vos composants

### Pour chaque composant (About, Projects, Blog, etc.)

- [ ] Ajouter : `import { useTranslation } from 'react-i18next';`
- [ ] Ajouter dans la fonction : `const { t } = useTranslation();`
- [ ] Remplacer textes par traductions : `{t('section.key')}`
- [ ] Ajouter clés dans `src/i18n/locales/en.json`
- [ ] Ajouter clés dans `src/i18n/locales/fr.json`

### Exemple About.jsx :

```jsx
// AVANT
function About() {
  return <h2>À Propos de Moi</h2>;
}

// APRÈS
import { useTranslation } from 'react-i18next';

function About() {
  const { t } = useTranslation();
  return <h2>{t('about.title')}</h2>;
}
```

### Ajouter à `en.json` :
```json
{
  "about": {
    "title": "About Me"
  }
}
```

### Ajouter à `fr.json` :
```json
{
  "about": {
    "title": "À Propos de Moi"
  }
}
```

---

## 🎨 Phase 5 : Personnalisation (Optionnel)

### Changer la couleur du Loader
Éditer `src/components/Loader.css` :
```css
.loader-container {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  /* Changer les couleurs ici */
}
```

### Changer la durée du Loader
Éditer `src/components/Loader.jsx` ligne 12 :
```javascript
}, 3000); // Changer 3000 (3 sec) par 5000 (5 sec)
```

### Ajouter Parallax à une section
```jsx
import ParallaxSection from './components/ParallaxSection';

<ParallaxSection 
  image="https://votre-image.jpg"
  strength={-300}
>
  <h2>Votre titre</h2>
</ParallaxSection>
```

---

## 📚 Composants créés et prêts à l'emploi

### ✅ Loader.jsx
- Import : `import Loader from './components/Loader';`
- Déjà intégré dans App.js
- Durée : 3 secondes
- Personnalisable

### ✅ LanguageSwitcher.jsx
- Import : `import LanguageSwitcher from './components/LanguageSwitcher';`
- Déjà intégré dans Navbar
- Affiche 🇬🇧 EN ou 🇫🇷 FR
- Sauvegarde la langue

### ✅ ParallaxSection.jsx
- Import : `import ParallaxSection from './components/ParallaxSection';`
- À utiliser dans vos sections
- Props : `image`, `strength`, `className`
- Responsive

---

## 🐛 Dépannage

### Le loader n'apparaît pas
- Vérifier que `src/App.js` importe Loader
- Vérifier que `<Loader />` est avant les autres composants
- Vérifier la console (F12) pour erreurs

### La langue ne change pas
- Vérifier que `src/index.js` importe `'./i18n/config'`
- Vérifier les fichiers `en.json` et `fr.json`
- Effacer le localStorage : `localStorage.clear()`

### Parallax ne fonctionne pas
- Vérifier l'URL de l'image (accessible)
- Vérifier que react-parallax est installé : `npm list react-parallax`
- Vérifier la console pour erreurs

### Erreur "Module not found"
- Exécuter : `npm install`
- Vérifier le chemins d'import

---

## 📞 Documentation rapide

**Traduire un texte :**
```jsx
const { t } = useTranslation();
<h1>{t('section.key')}</h1>
```

**Changer de langue programmatiquement :**
```jsx
const { i18n } = useTranslation();
i18n.changeLanguage('fr'); // Français
i18n.changeLanguage('en'); // Anglais
```

**Utiliser Parallax :**
```jsx
<ParallaxSection image="url" strength={-300}>
  <h2>Contenu</h2>
</ParallaxSection>
```

---

## ✨ État final attendu

✅ Loader de 3 sec au démarrage
✅ Navigation en FR/EN avec bouton
✅ Tout le contenu en FR/EN
✅ Sections Parallax (optionnel)
✅ Langue sauvegardée
✅ Application responsive

---

## 🎯 Priorisation des mises à jour

1. **HIGH** - Ajouter traductions à Navbar ✅ (déjà fait)
2. **HIGH** - Ajouter traductions à Hero
3. **MEDIUM** - Ajouter traductions aux autres composants
4. **MEDIUM** - Ajouter Parallax aux sections principales
5. **LOW** - Personnaliser les couleurs/durées

---

## 🎉 Quand vous avez terminé...

1. ✅ npm install réussi
2. ✅ npm start fonctionne
3. ✅ Loader apparaît 3 sec
4. ✅ Langue change avec le bouton
5. ✅ Tout le contenu est bilingue
6. ✅ Pas d'erreurs en console

**Votre portfolio est prêt ! 🚀**

---

*Dernière mise à jour : $(date)*
