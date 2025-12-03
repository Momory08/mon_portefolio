import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { motion } from "framer-motion";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaDatabase, FaGit, FaFigma } from "react-icons/fa";

function Skills() {
  const skills = [
    { icon: <FaHtml5 size={50} color="#E34F26" />, name: "HTML", level: "Expert" },
    { icon: <FaCss3Alt size={50} color="#1572B6" />, name: "CSS", level: "Expert" },
    { icon: <FaJs size={50} color="#F7DF1E" />, name: "JavaScript", level: "Avancé" },
    { icon: <FaReact size={50} color="#61DBFB" />, name: "React", level: "Avancé" },
    { icon: <FaNodeJs size={50} color="#3C873A" />, name: "Node.js", level: "Avancé" },
    { icon: <FaDatabase size={50} color="#4DB33D" />, name: "MongoDB", level: "Intermédiaire" },
    { icon: <FaGit size={50} color="#F1502F" />, name: "Git", level: "Avancé" },
    { icon: <FaFigma size={50} color="#F24E1E" />, name: "Figma", level: "Intermédiaire" },
  ];

  return (
    <section id="skills" className="skills-section">
      <Container>
        <motion.h2
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Compétences
        </motion.h2>
        <Row>
          {skills.map((skill, index) => (
            <Col md={4} lg={3} className="mb-4" key={index}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="skill-card text-center">
                  {skill.icon}
                  <h6 className="mt-3 mb-2">{skill.name}</h6>
                  <small style={{ color: "#999" }}>{skill.level}</small>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
}

export default Skills;
