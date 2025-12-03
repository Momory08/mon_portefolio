import React from "react";
import { Container, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import { FaArrowDown } from "react-icons/fa";
import TypewriterEffect from "./TypewriterEffect";

function Hero() {
  return (
    <section id="home" className="hero-section d-flex align-items-center vh-100">
      <Container>
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="display-4 fw-bold">
              Salut, je suis <span style={{ color: "#ffd700" }}>
                <TypewriterEffect text="KANDE" speed={120} />
              </span>
            </h1>
            <p className="lead mt-3">
              Développeur Web Full-Stack passionné par la création de solutions modernes,
              innovantes et performantes.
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
  );
}

export default Hero;
