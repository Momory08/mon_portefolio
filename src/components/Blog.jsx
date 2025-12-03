import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaCalendar, FaArrowRight } from 'react-icons/fa';

function Blog() {
  const articles = [
    {
      id: 1,
      title: 'Les meilleures pratiques React en 2025',
      excerpt: 'Découvrez les patterns et hooks essentiels pour écrire du code React moderne et performant.',
      date: '15 Novembre 2025',
      category: 'React',
      image: 'https://via.placeholder.com/300x200?text=React',
    },
    {
      id: 2,
      title: 'Architecture Node.js pour applications scalables',
      excerpt: 'Guide complet pour concevoir des applications Node.js robustes et faciles à maintenir.',
      date: '10 Novembre 2025',
      category: 'Node.js',
      image: 'https://via.placeholder.com/300x200?text=Node',
    },
    {
      id: 3,
      title: 'Optimiser les performances web - Guide complet',
      excerpt: 'Techniques et outils pour améliorer la vitesse de chargement et les Core Web Vitals.',
      date: '5 Novembre 2025',
      category: 'Performance',
      image: 'https://via.placeholder.com/300x200?text=Performance',
    },
  ];

  return (
    <section id="blog" className="blog-section">
      <Container>
        <motion.h2
          className="text-center mb-5"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Blog
        </motion.h2>
        <Row>
          {articles.map((article, index) => (
            <Col md={6} lg={4} key={article.id} className="mb-4">
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <Card className="blog-card h-100">
                  <Card.Img
                    variant="top"
                    src={article.image}
                    className="blog-card-img"
                  />
                  <Card.Body className="d-flex flex-column">
                    <div className="mb-2">
                      <span className="blog-category">{article.category}</span>
                    </div>
                    <Card.Title>{article.title}</Card.Title>
                    <Card.Text className="flex-grow-1 text-muted">
                      {article.excerpt}
                    </Card.Text>
                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <small className="text-muted">
                        <FaCalendar className="me-2" />
                        {article.date}
                      </small>
                      <FaArrowRight className="blog-arrow-icon" />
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

export default Blog;
