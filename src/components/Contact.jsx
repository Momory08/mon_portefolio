import React from "react";
import { Container } from "react-bootstrap";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { motion } from "framer-motion";

function Contact() {
  return (
    <section id="contact" className="contact-section">
      <Container>
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="mb-3">Intéressé à collaborer ?</h2>
          <p style={{ fontSize: "1.1rem", marginBottom: "30px" }}>
            Je suis toujours ouvert aux nouvelles opportunités et aux projets passionnants.
            N'hésitez pas à me contacter pour discuter de vos idées !
          </p>

          <div className="social-links">
            <motion.a
              href="mailto:kande@example.com"
              className="social-link"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaEnvelope size={25} />
            </motion.a>
            <motion.a
              href="https://github.com/ton-github"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaGithub size={25} />
            </motion.a>
            <motion.a
              href="https://linkedin.com/in/ton-linkedin"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <FaLinkedin size={25} />
            </motion.a>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}

export default Contact;
