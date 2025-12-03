import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { motion } from "framer-motion";
import profileImage from "../assets/profil.jpg";

function About() {
  return (
    <section id="about" className="about-section">
      <Container>
        <motion.h2
          className="text-center mb-5"
          style={{ fontSize: "2.5rem", color: "#667eea", fontWeight: "700" }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          À propos de moi
        </motion.h2>

        <Row className="align-items-center">
          <Col md={6} className="text-center mb-4 mb-md-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <img
                src={profileImage}
                alt="Profil KANDE"
                className="profile-image"
              />
            </motion.div>
          </Col>

          <Col md={6}>
            <motion.div
              className="about-text"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2>Qui suis-je ?</h2>
              <p>
                Je suis un développeur web passionné par les technologies modernes et l'innovation.
                Avec une solide expérience en développement Full-Stack, je crée des solutions
                web intuitives, performantes et évolutives.
              </p>
              <p>
                Mon objectif est de transformer des idées en réalité numérique, en mettant l'accent
                sur l'expérience utilisateur et la qualité du code. Je suis toujours enthousiaste
                d'apprendre de nouvelles technologies et de relever des défis stimulants.
              </p>
              <p>
                En dehors de la programmation, j'aime explorer les dernières tendances en design
                web, contribuer à des projets open-source, et échanger avec la communauté des développeurs.
              </p>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default About;
