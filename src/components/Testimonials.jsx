import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaQuoteLeft, FaStar } from 'react-icons/fa';

function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'Ahmed Ben Youssef',
      role: 'Directeur - MaMaison',
      text: 'Kande a transformé notre vision en réalité. Un développeur exceptionnel avec une grande capacité d\'écoute et de problem-solving.',
      rating: 5,
      image: 'https://via.placeholder.com/100?text=Ahmed',
    },
    {
      id: 2,
      name: 'Fatima Zahra',
      role: 'CEO - Annuaire Local',
      text: 'Professionnel, réactif et créatif. Le résultat dépasse nos attentes. Je recommande vivement Kande pour vos projets web.',
      rating: 5,
      image: 'https://via.placeholder.com/100?text=Fatima',
    },
    {
      id: 3,
      name: 'Mohamed Amine',
      role: 'Responsable IT - Dashboard Analytics',
      text: 'Un développeur full-stack complet. La qualité du code, la documentation et le support après-vente sont impeccables.',
      rating: 5,
      image: 'https://via.placeholder.com/100?text=Mohamed',
    },
  ];

  return (
    <section id="testimonials" className="testimonials-section">
      <Container>
        <motion.h2
          className="text-center mb-5"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Témoignages
        </motion.h2>
        <Row>
          {testimonials.map((testimonial, index) => (
            <Col md={6} lg={4} key={testimonial.id} className="mb-4">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="testimonial-card h-100">
                  <Card.Body className="d-flex flex-column">
                    <div className="d-flex align-items-center mb-3">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="testimonial-avatar me-3"
                      />
                      <div>
                        <Card.Title className="mb-0">{testimonial.name}</Card.Title>
                        <small className="text-muted">{testimonial.role}</small>
                      </div>
                    </div>
                    <div className="mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <FaStar key={i} className="star-icon" />
                      ))}
                    </div>
                    <FaQuoteLeft className="quote-icon mb-3" />
                    <Card.Text className="flex-grow-1">"{testimonial.text}"</Card.Text>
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

export default Testimonials;
