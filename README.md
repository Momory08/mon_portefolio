# 🚀 Portfolio KANDE - Version 2.0 (Enhanced)

Portfolio personnel moderne avec **multilingue FR/EN**, **loader animé** et **effets parallax**.

## ✨ Nouvelles Features (v2.0)

### 🌍 Multilingue FR/EN
- Support complet du français et anglais
- Changement de langue en temps réel
- Langue sauvegardée dans le navigateur
- Bouton de sélection de langue intégré

### 🎬 Loader Animé
- Affichage au démarrage (3 secondes)
- Message "Loading KANDE.dev…"
- Design moderne avec animations fluides
- Dégradé violet/or

### 🎨 Effets Parallax
- Composant `ParallaxSection` réutilisable
- Effets parallax fluides au scroll
- Responsive et optimisé
- Facile à intégrer dans n'importe quelle section

## 📚 Documentation

Consultez les guides pour démarrer rapidement :

- **[QUICK_START.md](./QUICK_START.md)** - 🚀 Guide rapide (5 min)
- **[INTEGRATION_GUIDE.md](./INTEGRATION_GUIDE.md)** - 📖 Guide complet
- **[SETUP_CHECKLIST.md](./SETUP_CHECKLIST.md)** - ✅ Checklist détaillée
- **[FEATURES_SUMMARY.md](./FEATURES_SUMMARY.md)** - 📊 Résumé des features
- **[TROUBLESHOOTING.md](./TROUBLESHOOTING.md)** - 🔧 Dépannage
- **[INDEX.md](./INDEX.md)** - 📚 Index complet
- **[SUMMARY.md](./SUMMARY.md)** - 🎉 Résumé complet

## 🚀 Démarrage rapide

### Installation

```bash
npm install
```

### Lancer en développement

```bash
npm start
```

Ouvrez [http://localhost:3000](http://localhost:3000) pour voir le résultat.

Le loader de 3 secondes s'affichera au démarrage. Testez le bouton de langue en haut à droite !

## 📦 Dépendances ajoutées

```json
{
  "i18next": "^23.7.0",           // Multilingue
  "react-i18next": "^13.5.0",     // Intégration React
  "react-parallax": "^3.5.1"      // Effets parallax
}
```

## 💻 Utilisation rapide

### Ajouter une traduction

```jsx
import { useTranslation } from 'react-i18next';

function MyComponent() {
  const { t } = useTranslation();
  return <h1>{t('section.title')}</h1>;
}
```

### Ajouter un effet parallax

```jsx
import ParallaxSection from './components/ParallaxSection';

<ParallaxSection 
  image="https://example.com/image.jpg"
  strength={-300}
>
  <h2>Mon Titre</h2>
</ParallaxSection>
```

### Changer la langue

```jsx
const { i18n } = useTranslation();
i18n.changeLanguage('fr'); // Français
i18n.changeLanguage('en'); // Anglais
```

## 📁 Structure du projet

```
src/
├── i18n/
│   ├── config.js                 # Configuration multilingue
│   └── locales/
│       ├── en.json               # Traductions anglaises
│       └── fr.json               # Traductions françaises
├── components/
│   ├── Loader.jsx                # Composant loader
│   ├── LanguageSwitcher.jsx      # Bouton changement langue
│   ├── ParallaxSection.jsx       # Composant parallax
│   └── ... autres composants
├── App.js                        # Point d'entrée (Loader intégré)
└── index.js                      # Import i18n config
```

## 🎯 Prochaines étapes

1. **Lire le guide rapide** : [QUICK_START.md](./QUICK_START.md)
2. **Tester les features** : Loader, Langue, Parallax
3. **Mettre à jour composants** : Ajouter traductions
4. **Ajouter sections parallax** : Pour plus d'impact visuel

## 🔗 Ressources

- [React Documentation](https://react.dev/)
- [react-i18next](https://react.i18next.com/)
- [react-parallax](https://github.com/jscottsmith/react-parallax)
- [Bootstrap](https://react-bootstrap.github.io/)

## 📋 Scripts disponibles

### `npm start`
Lance l'app en mode développement.

### `npm build`
Compile l'app pour production.

### `npm test`
Lance les tests.

### `npm run eject`
⚠️ Action irréversible ! Utiliser seulement si nécessaire.

## 🎨 Personnalisation

### Changer la durée du loader
Éditer `src/components/Loader.jsx` ligne 12.

### Changer les couleurs du loader
Éditer `src/components/Loader.css`.

### Ajouter des traductions
1. Ajouter clé dans `src/i18n/locales/en.json`
2. Ajouter traduction dans `src/i18n/locales/fr.json`
3. Utiliser : `{t('section.key')}`

## ✅ Checklist de démarrage

- [ ] `npm install` exécuté
- [ ] `npm start` fonctionne
- [ ] Loader visible au démarrage
- [ ] Bouton langue fonctionne
- [ ] Pas d'erreurs en console
- [ ] Site responsive sur mobile

## 📞 Support

Consultez les guides et documentation inclus :
- Problème d'installation ? → [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
- Besoin d'exemples ? → [ExampleComponent.jsx](./src/components/ExampleComponent.jsx)
- Guide complet ? → [INTEGRATION_GUIDE.md](./INTEGRATION_GUIDE.md)

## 📄 License

MIT

---

**Portfolio KANDE v2.0** - Créé avec ❤️
*Dernière mise à jour : 2025*

