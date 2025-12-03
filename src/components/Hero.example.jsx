import React from "react";
import { Container, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import { FaArrowDown } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import TypewriterEffect from "./TypewriterEffect";
import ParallaxSection from "./ParallaxSection";

function Hero() {
  const { t } = useTranslation();

  return (
    <>
      {/* Section Hero classique */}
      <section id="home" className="hero-section d-flex align-items-center vh-100">
        <Container>
          <div className="hero-content">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <h1 className="display-4 fw-bold">
                {t('hero.title')} <span style={{ color: "#ffd700" }}>
                  <TypewriterEffect text="KANDE" speed={120} />
                </span>
              </h1>
              <p className="lead mt-3">
                {t('hero.subtitle')}
              </p>
              <p className="text-muted">
                {t('hero.description')}
              </p>
              <div className="mt-4">
                <Button className="hero-btn me-3" href="#contact">
                  Me contacter
                </Button>
                <Button
                  className="hero-btn"
                  style={{ background: "transparent", border: "2px solid #ffd700", color: "#ffd700" }}
                  href="#projects"
                >
                  Voir mes projets
                </Button>
              </div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              style={{ marginTop: "50px" }}
            >
              <FaArrowDown size={30} color="#ffd700" />
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Section Parallax Optionnelle */}
      {/* Décommenter pour utiliser avec une image parallax */}
      {/* <ParallaxSection 
        image="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=500&fit=crop"
        strength={-300}
        className="hero-parallax"
      >
        <h2>Créons quelque chose d'incroyable ensemble</h2>
        <p>Transformez vos idées en réalité avec expertise et passion</p>
      </ParallaxSection> */}
    </>
  );
}

export default Hero;
