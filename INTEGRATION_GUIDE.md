# 🚀 Guide d'intégration des nouvelles fonctionnalités

## 📦 Installation

Exécutez la commande suivante pour installer les dépendances :

```bash
npm install
```

Cela installera automatiquement :
- ✅ **react-i18next** - Multilingue (FR/EN)
- ✅ **react-parallax** - Effets Parallax
- ✅ **i18next** - Configuration multilingue

## 🌍 1. Multilingue (FR/EN)

### Structure créée :
```
src/i18n/
├── config.js              # Configuration i18next
└── locales/
    ├── en.json            # Traductions anglaises
    └── fr.json            # Traductions françaises
```

### Utilisation dans vos composants :

```jsx
import { useTranslation } from 'react-i18next';

const MyComponent = () => {
  const { t } = useTranslation();
  
  return <h1>{t('hero.title')}</h1>;
};
```

### Changer la langue :
```jsx
const { i18n } = useTranslation();
i18n.changeLanguage('fr'); // Français
i18n.changeLanguage('en'); // Anglais
```

### LanguageSwitcher - Composant inclus :
Importez et utilisez le bouton de changement de langue :
```jsx
import LanguageSwitcher from './components/LanguageSwitcher';

<LanguageSwitcher />
```

## 🎬 2. Loader animé au démarrage

### Caractéristiques :
- ✨ Affiche "Loading KANDE.dev…" pendant 3 secondes
- 🎨 Design moderne avec gradient
- 📱 Responsive et accessible
- 🌈 Animation fluide avec fade-out

### Le composant est déjà intégré dans App.js !

### Personnalisation :
```jsx
<Loader 
  onComplete={() => console.log('Loader terminé')} 
/>
```

Modifiez la durée dans `src/components/Loader.jsx` :
```javascript
setTimeout(() => {
  setIsVisible(false);
  if (onComplete) onComplete();
}, 3000); // Changer ici (en ms)
```

## 🎨 3. Effets 3D / Parallax

### ParallaxSection - Composant réutilisable :

```jsx
import ParallaxSection from './components/ParallaxSection';

<ParallaxSection 
  image="path/to/your/image.jpg"
  strength={-500}
>
  <h2>Titre Parallax</h2>
  <p>Contenu avec effet parallax</p>
</ParallaxSection>
```

### Options :
- `image` - URL de l'image de fond
- `strength` - Intensité de l'effet (-500 par défaut)
  - Valeurs négatives = parallax vers le bas
  - Valeurs positives = parallax vers le haut
- `className` - Classes CSS supplémentaires

### Exemple d'utilisation complète :

```jsx
import ParallaxSection from './components/ParallaxSection';
import { useTranslation } from 'react-i18next';

const Projects = () => {
  const { t } = useTranslation();

  return (
    <>
      <ParallaxSection 
        image="https://example.com/projects-bg.jpg"
        strength={-300}
        className="projects-section"
      >
        <h2>{t('projects.title')}</h2>
        <p>Mes projets les plus récents</p>
      </ParallaxSection>
      {/* Contenu normal */}
    </>
  );
};
```

## 📝 Ajouter de nouvelles traductions

Éditez les fichiers :
- `src/i18n/locales/en.json`
- `src/i18n/locales/fr.json`

Puis utilisez dans vos composants :
```jsx
const { t } = useTranslation();
<p>{t('votre.cle.texte')}</p>
```

## 🎯 Checklist d'intégration

- ✅ Package.json mise à jour
- ✅ Configuration i18next initialisée
- ✅ Loader intégré dans App.js
- ✅ index.js importe la config i18next
- ✅ Composants Parallax et LanguageSwitcher créés
- ✅ Fichiers de traduction créés

## 🚀 Prochaines étapes

1. **Mettez à jour vos composants** avec `useTranslation()`
2. **Ajoutez des images parallax** dans vos sections
3. **Personnalisez les traductions** selon votre contenu
4. **Lancez le serveur** : `npm start`

## 📞 Support

Pour toute question sur l'utilisation :
- [react-i18next docs](https://react.i18next.com/)
- [react-parallax docs](https://github.com/jscottsmith/react-parallax)

---

Bon développement ! 🎉
