import React from "react";
import { Container } from "react-bootstrap";

function Footer() {
  return (
    <footer className="footer-section">
      <Container>
        <p>© {new Date().getFullYear()} KANDE - Développeur Web Full-Stack. Tous droits réservés.</p>
        <p style={{ fontSize: "0.9rem", marginTop: "10px" }}>
          Conçu et développé avec <span style={{ color: "#ffd700" }}>♥</span> par KANDE
        </p>
      </Container>
    </footer>
  );
}

export default Footer;
