import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

function Projects() {
  const projects = [
    {
      id: 1,
      title: "MaMaison",
      description: "Plateforme immobilière interactive avec React et Node.js. Permettez aux utilisateurs de rechercher, filtrer et consulter les propriétés disponibles.",
      technologies: ["React", "Node.js", "MongoDB", "Bootstrap"],
      github: "https://github.com/ton-projet",
      link: "https://mamaison.com",
      image: "https://images.unsplash.com/photo-1570129477492-45a003537e1f?w=500&h=300&fit=crop",
    },
    {
      id: 2,
      title: "Annuaire Local",
      description: "Application web de services locaux avec carte interactive Leaflet. Connectez les utilisateurs avec les services et commerces locaux.",
      technologies: ["React", "Leaflet", "Express.js", "MongoDB"],
      github: "https://github.com/ton-projet",
      link: "https://annuaire-local.com",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=500&h=300&fit=crop",
    },
    {
      id: 3,
      title: "Dashboard Analytics",
      description: "Tableau de bord moderne pour la visualisation des données. Interface intuitive pour suivre les métriques clés en temps réel.",
      technologies: ["React", "Chart.js", "Node.js", "PostgreSQL"],
      github: "https://github.com/ton-projet",
      link: "https://dashboard-analytics.com",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=300&fit=crop",
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <Container>
        <motion.h2
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Mes Projets
        </motion.h2>
        <Row>
          {projects.map((project, index) => (
            <Col md={6} lg={4} key={project.id} className="mb-4">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="project-card h-100">
                  <div style={{ position: "relative", overflow: "hidden", height: "200px" }}>
                    <img
                      src={project.image}
                      alt={project.title}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "transform 0.3s ease-in-out",
                      }}
                      onMouseEnter={(e) => (e.target.style.transform = "scale(1.1)")}
                      onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
                    />
                  </div>
                  <Card.Body className="d-flex flex-column">
                    <Card.Title>{project.title}</Card.Title>
                    <Card.Text className="flex-grow-1">
                      {project.description}
                    </Card.Text>
                    <div className="mb-3">
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                        {project.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            style={{
                              background: "#667eea",
                              color: "white",
                              padding: "4px 10px",
                              borderRadius: "20px",
                              fontSize: "0.85rem",
                              fontWeight: "500",
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: "10px" }}>
                      <Button
                        className="project-btn flex-grow-1"
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FaGithub style={{ marginRight: "5px" }} />
                        Code
                      </Button>
                      <Button
                        className="project-btn flex-grow-1"
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FaExternalLinkAlt style={{ marginRight: "5px" }} />
                        Voir
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Projects;
