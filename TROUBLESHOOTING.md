# 🔧 Troubleshooting & FAQ

## 🆘 Problèmes courants et solutions

---

## 📦 Problèmes d'installation

### ❌ "npm: command not found"
**Cause :** Node.js n'est pas installé ou pas dans le PATH

**Solution :**
1. Téléchargez Node.js depuis https://nodejs.org/
2. Installez la version LTS
3. Redémarrez votre terminal
4. Vérifiez : `node --version` et `npm --version`

---

### ❌ "npm ERR! code ERESOLVE"
**Cause :** Conflit de versions de dépendances

**Solution :**
```bash
npm install --legacy-peer-deps
```

Ou complètement réinitialiser :
```bash
# Supprimer node_modules et package-lock.json
rm -r node_modules
rm package-lock.json

# Réinstaller
npm install
```

---

### ❌ "Module not found: Can't resolve 'react-i18next'"
**Cause :** Dépendances non installées

**Solution :**
```bash
npm install
# Ou installer spécifiquement
npm install i18next react-i18next react-parallax
```

---

## 🎬 Problèmes du Loader

### ❌ Le loader n'apparaît pas
**Checklist :**
1. Vérifier que `src/App.js` contient :
   ```jsx
   import Loader from "./components/Loader";
   ```
2. Vérifier que le Loader est rendu :
   ```jsx
   {!loaderComplete && <Loader onComplete={() => setLoaderComplete(true)} />}
   ```
3. Vérifier la console pour erreurs (F12)
4. Actualiser la page (F5)

**Si toujours rien :**
- Vérifier que `src/components/Loader.jsx` existe
- Vérifier que `src/components/Loader.css` existe

---

### ❌ Le loader ne disparaît pas
**Cause :** `onComplete` n'est pas appelé

**Solution dans `Loader.jsx` :**
```javascript
// Vérifier la ligne 12 (setTimeout)
const timer = setTimeout(() => {
  setIsVisible(false);
  if (onComplete) onComplete();  // ← Assurez-vous que c'est là
}, 3000);
```

---

### ❌ Le loader dure trop longtemps (ou trop court)
**Solution :** Éditer `src/components/Loader.jsx`

```javascript
// Ligne 12, changer 3000 par le nombre de ms désiré
setTimeout(() => {
  setIsVisible(false);
  if (onComplete) onComplete();
}, 3000); // 3000ms = 3 secondes
          // 5000ms = 5 secondes
```

---

### ❌ Le texte du loader ne s'affiche pas
**Cause :** Traductions non chargées

**Solution :**
1. Vérifier que `src/i18n/config.js` existe
2. Vérifier que `src/index.js` importe i18n :
   ```jsx
   import './i18n/config';
   ```
3. Vérifier que `src/i18n/locales/en.json` contient :
   ```json
   { "common": { "loading": "Loading" } }
   ```

---

## 🌍 Problèmes du Multilingue

### ❌ "ReferenceError: useTranslation is not defined"
**Cause :** Import manquant

**Solution :** Ajouter au-dessus de votre composant :
```jsx
import { useTranslation } from 'react-i18next';

function MyComponent() {
  const { t } = useTranslation(); // ← Ajouter cette ligne
  return <h1>{t('section.title')}</h1>;
}
```

---

### ❌ La langue ne change pas
**Checklist :**
1. Vérifier que le bouton existe dans Navbar
2. Actualiser la page (F5)
3. Vérifier la console pour erreurs (F12)
4. Vérifier que les fichiers JSON existent :
   - `src/i18n/locales/en.json`
   - `src/i18n/locales/fr.json`

**Réinitialiser localStorage :**
```javascript
// Dans la console du navigateur (F12)
localStorage.clear();
location.reload();
```

---

### ❌ Texte manquant ou "[object Object]"
**Cause :** Clé de traduction inexistante

**Exemple :**
```jsx
<h1>{t('hero.title')}</h1> // ← Cette clé n'existe pas
```

**Solution :**
1. Ajouter la clé dans les fichiers JSON
2. **En anglais** `src/i18n/locales/en.json` :
   ```json
   { "hero": { "title": "Hi, I'm KANDE" } }
   ```
3. **En français** `src/i18n/locales/fr.json` :
   ```json
   { "hero": { "title": "Salut, je suis KANDE" } }
   ```

---

### ❌ Le texte apparaît en anglais alors que c'est configuré FR
**Cause :** Fallback ou localStorage

**Solution :**
```javascript
// Dans la console (F12)
localStorage.getItem('language'); // Voir quelle langue est sauvée
localStorage.setItem('language', 'fr');
location.reload();
```

---

### ❌ Les traductions ne s'affichent pas pour un composant
**Checklist :**
1. Le composant importe `useTranslation()` ?
   ```jsx
   import { useTranslation } from 'react-i18next';
   const { t } = useTranslation();
   ```
2. Les clés existent dans les fichiers JSON ?
3. La syntaxe est correcte ?
   ```jsx
   {t('section.key')}      // ✅ Correct
   {t('section key')}      // ❌ Incorrect (espace)
   {t('sectionkey')}       // ❌ Incorrect (pas de point)
   ```

---

## 🎨 Problèmes du Parallax

### ❌ Le parallax ne fonctionne pas
**Checklist :**
1. Vérifier que `react-parallax` est installé :
   ```bash
   npm list react-parallax
   ```
2. Vérifier l'import dans le composant :
   ```jsx
   import ParallaxSection from './components/ParallaxSection';
   ```
3. Vérifier que l'URL de l'image est valide
4. Vérifier la console pour erreurs (F12)

---

### ❌ L'image parallax ne s'affiche pas
**Causes possibles :**
1. URL cassée
   - Tester l'URL directement dans le navigateur
   - Utiliser une URL HTTPS si possible

2. Image bloquée par CORS
   - Utiliser une URL publique (Unsplash, Pexels, etc.)
   - Ou image locale dans `/public`

3. Chemin incorrect
   ```jsx
   // Mauvais
   image="/images/my-image.jpg"
   
   // Bon (pour image dans public/)
   image={`${process.env.PUBLIC_URL}/images/my-image.jpg`}
   
   // Bon (URL externe)
   image="https://example.com/image.jpg"
   ```

---

### ❌ Le parallax ralentit la page
**Cause :** Trop d'effets parallax ou images trop lourdes

**Solutions :**
1. Réduire le nombre de sections parallax
2. Compresser les images (utiliser tinypng.com)
3. Utiliser des images plus petites en résolution
4. Sur mobile, désactiver le parallax :
   ```jsx
   {/* Mobile n'a pas assez de puissance */}
   {!isMobile && (
     <ParallaxSection image="..." strength={-300}>
       Content
     </ParallaxSection>
   )}
   ```

---

### ❌ Valeur de force (strength) pas correcte
**Comprendre strength :**
- `-500` (négatif) = effet plus fort vers le bas
- `-300` (moins négatif) = effet modéré
- `0` = pas d'effet
- `300` (positif) = effet vers le haut

**Tester :**
```jsx
<ParallaxSection image="..." strength={-100}>...</ParallaxSection>
<ParallaxSection image="..." strength={-300}>...</ParallaxSection>
<ParallaxSection image="..." strength={-500}>...</ParallaxSection>
```

---

## 🔍 Erreurs lors du démarrage

### ❌ "Compiled with problems"
**Solution :**
1. Lire les erreurs en rouge dans le terminal
2. Aller au fichier indiqué
3. Corriger l'erreur (souvent un import manquant)
4. Sauvegarder (Ctrl+S)
5. Le site se rechargera automatiquement

**Erreur courante :** import/export mal écrit
```jsx
// ❌ Mauvais
import Navbar from './Navbar'; // Navbar n'existe pas

// ✅ Correct
import Navbar from './components/Navbar';
```

---

### ❌ "Cannot find module './i18n/config'"
**Cause :** Le fichier config.js n'existe pas

**Solution :**
Vérifier que `src/i18n/config.js` existe et contient :
```javascript
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import frTranslation from './locales/fr.json';
import enTranslation from './locales/en.json';
// ... reste du code
```

---

### ❌ "ParallaxSection is defined but never used"
**Cause :** Vous l'avez importé mais pas utilisé

**Solutions :**
1. Utiliser le composant :
   ```jsx
   <ParallaxSection image="..." strength={-300}>
     Content
   </ParallaxSection>
   ```
2. Ou supprimer l'import si inutile

---

## 🌐 Problèmes de navigateur

### ❌ Langue ne persiste pas après refresh
**Cause :** localStorage non configuré

**Vérifier dans `LanguageSwitcher.jsx` :**
```javascript
localStorage.setItem('language', newLang); // Doit être là
```

**Si manquant, ajouter dans la fonction :**
```javascript
const toggleLanguage = () => {
  const newLang = i18n.language === 'en' ? 'fr' : 'en';
  i18n.changeLanguage(newLang);
  localStorage.setItem('language', newLang); // ← Ajouter ceci
};
```

---

### ❌ Console errors mais site fonctionne
**Normal !** Les warnings n'empêchent pas le fonctionnement.

**Types courants (ignorables) :**
- "Warning: Each child in a list should have a key prop"
- "ExternalBeacon not found"

**Types critiques (à corriger) :**
- "Cannot read property X of undefined"
- "Module not found"
- "ReferenceError"

---

## 📱 Problèmes Responsive

### ❌ Parallax cassé sur mobile
**Normal !** Le parallax peut ne pas bien fonctionner sur mobile.

**Solution :** Adapter pour mobile
```jsx
import { useEffect, useState } from 'react';

function MyComponent() {
  const [isMobile, setIsMobile] = useState(false);
  
  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);
  
  return (
    <>
      {isMobile ? (
        <div>Image statique</div>
      ) : (
        <ParallaxSection image="..." strength={-300}>
          Content
        </ParallaxSection>
      )}
    </>
  );
}
```

---

### ❌ Loader trop grand sur mobile
**Solution :** Adapter le CSS dans `Loader.css`
```css
@media (max-width: 768px) {
  .loader-text {
    font-size: 1.5rem; /* Au lieu de 2rem */
  }
  
  .spinner {
    width: 40px;
    height: 40px;
  }
}
```

---

## 🔄 Réinitialisation complète

Si vraiment rien ne fonctionne :

```bash
# 1. Supprimer tous les fichiers node
rm -r node_modules
rm package-lock.json

# 2. Supprimer cache npm
npm cache clean --force

# 3. Réinstaller tout
npm install

# 4. Redémarrer
npm start
```

---

## 📝 Vérifier les fichiers critiques

### Fichiers qui DOIVENT exister :

```
✅ src/i18n/config.js
✅ src/i18n/locales/en.json
✅ src/i18n/locales/fr.json
✅ src/components/Loader.jsx
✅ src/components/Loader.css
✅ src/components/LanguageSwitcher.jsx
✅ src/components/LanguageSwitcher.css
✅ src/components/ParallaxSection.jsx
✅ src/components/ParallaxSection.css
```

### Vérifier avec cette commande (Windows) :
```bash
# Vérifier que les fichiers existent
dir src\i18n\config.js
dir src\components\Loader.jsx
dir src\components\ParallaxSection.jsx
```

---

## 🚨 Code d'erreur courant

| Code | Signification | Solution |
|------|---------------|----------|
| ENOENT | Fichier non trouvé | Vérifier le chemin |
| MODULE_NOT_FOUND | Dépendance manquante | `npm install` |
| SyntaxError | Erreur dans le code | Vérifier la syntaxe |
| CORS | Image bloquée | Utiliser URL HTTPS/publique |

---

## 💬 Où trouver de l'aide

1. **Console du navigateur** (F12)
   - Lire les erreurs rouges
   - Copier-coller dans Google

2. **Documentation officielle**
   - react-i18next.com
   - github.com/jscottsmith/react-parallax

3. **Stack Overflow**
   - Chercher l'erreur exacte
   - Poser une nouvelle question si nécessaire

---

## ✅ Checklist Vérification rapide

- [ ] `npm install` exécuté sans erreur
- [ ] `npm start` compile sans problème
- [ ] Pas d'erreurs rouges dans la console
- [ ] Loader visible au démarrage
- [ ] Bouton langue visible en haut à droite
- [ ] Changement langue fonctionne
- [ ] Pas de "Cannot read property" errors

---

**Besoin de plus d'aide ? Consultez :**
- `QUICK_START.md` - Guide rapide
- `INTEGRATION_GUIDE.md` - Guide complet
- `ExampleComponent.jsx` - Exemples de code

Bonne chance ! 🚀
