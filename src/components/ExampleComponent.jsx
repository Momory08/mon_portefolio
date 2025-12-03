import React from "react";
import { Container } from "react-bootstrap";
import { useTranslation } from "react-i18next";
import ParallaxSection from "./ParallaxSection";

/**
 * 📚 Exemple complet : Comment intégrer les 3 nouvelles features
 * 
 * Ce fichier montre comment utiliser :
 * 1. react-i18next pour les traductions (FR/EN)
 * 2. ParallaxSection pour l'effet parallax
 * 3. Structures modernes
 */

function ExampleComponent() {
  const { t } = useTranslation();

  return (
    <>
      {/* ===== SECTION AVEC TRADUCTION SIMPLE ===== */}
      <section id="example-simple" className="py-5">
        <Container>
          <h2>{t('about.title')}</h2>
          <p>{t('about.description')}</p>
        </Container>
      </section>

      {/* ===== SECTION AVEC PARALLAX ===== */}
      <ParallaxSection
        image="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=500&fit=crop"
        strength={-300}
        className="skills-parallax"
      >
        <h2>{t('skills.title')}</h2>
        <p>Explorez mes compétences avec un effet parallax</p>
      </ParallaxSection>

      {/* ===== SECTION AVEC CONTENU ===== */}
      <section id="example-content" className="py-5">
        <Container>
          <h2>{t('projects.title')}</h2>
          <div className="row">
            {/* Vos projets ici */}
            <p>{t('projects.viewMore')}</p>
          </div>
        </Container>
      </section>

      {/* ===== SECTION PARALLAX AVEC OVERLAY TEXTE ===== */}
      <ParallaxSection
        image="https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1200&h=500&fit=crop"
        strength={-500}
        className="contact-parallax"
      >
        <h2>{t('contact.title')}</h2>
        <p>{t('contact.message')}</p>
      </ParallaxSection>

      {/* ===== FOOTER ===== */}
      <footer className="py-3 text-center bg-dark text-white">
        <p>{t('footer.copyright')}</p>
      </footer>
    </>
  );
}

export default ExampleComponent;

/**
 * 📖 GUIDE D'UTILISATION :
 * 
 * 1️⃣ TRADUCTIONS
 * ─────────────
 * import { useTranslation } from "react-i18next";
 * const { t } = useTranslation();
 * <h1>{t('section.key')}</h1>
 * 
 * Les traductions sont dans :
 * - src/i18n/locales/en.json (English)
 * - src/i18n/locales/fr.json (Français)
 * 
 * 2️⃣ PARALLAX
 * ─────────────
 * import ParallaxSection from "./ParallaxSection";
 * 
 * <ParallaxSection
 *   image="https://example.com/image.jpg"
 *   strength={-300}
 *   className="custom-class"
 * >
 *   <h2>Votre contenu</h2>
 * </ParallaxSection>
 * 
 * Options :
 * - image (required) : URL de l'image
 * - strength (default: -500) : Force de l'effet parallax
 *   Négatif = parallax vers le bas
 *   Positif = parallax vers le haut
 * - className : Classes CSS personnalisées
 * 
 * 3️⃣ CHANGEMENT DE LANGUE
 * ─────────────────────────
 * const { i18n } = useTranslation();
 * i18n.changeLanguage('fr'); // Français
 * i18n.changeLanguage('en'); // Anglais
 * 
 * 4️⃣ AJOUTER DES TRADUCTIONS
 * ─────────────────────────────
 * 
 * Étape 1 : Ajouter dans src/i18n/locales/en.json
 * {
 *   "mySection": {
 *     "title": "My Title",
 *     "description": "My Description"
 *   }
 * }
 * 
 * Étape 2 : Ajouter dans src/i18n/locales/fr.json
 * {
 *   "mySection": {
 *     "title": "Mon Titre",
 *     "description": "Ma Description"
 *   }
 * }
 * 
 * Étape 3 : Utiliser dans votre composant
 * <h1>{t('mySection.title')}</h1>
 * <p>{t('mySection.description')}</p>
 */
