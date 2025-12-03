import React from "react";
import { Container, Nav, Navbar as BSNavbar, Button } from "react-bootstrap";
import { FaMoon, FaSun } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { useTheme } from "../context/ThemeContext";
import LanguageSwitcher from "./LanguageSwitcher";
import CV from "../assets/CV_KANDE.pdf";

function Navbar() {
  const { isDarkMode, toggleDarkMode } = useTheme();
  const { t } = useTranslation();

  // Open CV in a new tab by linking to the bundled file URL (provided by import)

  return (
    <BSNavbar expand="lg" className="navbar-custom" fixed="top">
      <Container>
        <BSNavbar.Brand href="#home" style={{ fontWeight: "700", fontSize: "1.5rem", letterSpacing: "2px" }}>
          KANDE
        </BSNavbar.Brand>
        <BSNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BSNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto d-flex align-items-center gap-2">
            <Nav.Link href="#about">{t('navbar.about')}</Nav.Link>
            <Nav.Link href="#skills">{t('navbar.skills')}</Nav.Link>
            <Nav.Link href="#projects">{t('navbar.projects')}</Nav.Link>
            <Nav.Link href="#blog">{t('navbar.blog')}</Nav.Link>
            <Nav.Link href="#testimonials">{t('navbar.testimonials')}</Nav.Link>
            <Nav.Link href="#contact">{t('navbar.contact')}</Nav.Link>
            <Button
              variant="link"
              className="nav-theme-toggle"
              onClick={toggleDarkMode}
              title={isDarkMode ? "Mode clair" : "Mode sombre"}
            >
              {isDarkMode ? <FaSun size={20} /> : <FaMoon size={20} />}
            </Button>
            <LanguageSwitcher />
            <Button
              as="a"
              href={CV}
              target="_blank"
              rel="noreferrer"
              className="cv-download-btn"
            >
              CV PDF
            </Button>
          </Nav>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  );
}

export default Navbar;
