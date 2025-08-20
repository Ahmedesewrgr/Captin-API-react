import React from 'react';
import { Container, Card, Row, Col, Badge } from 'react-bootstrap';

const CaptainProfile: React.FC = () => {
  return (
    <Container className="py-4">
      <div className="p-4 bg-white rounded shadow-sm">
        <h3 className="mb-4">👨‍✈️ ملف الكابتن</h3>

        <Row>
          <Col md={4}>
            <Card className="shadow-sm">
              <Card.Img variant="top" src="/captain.jpg" />
              <Card.Body>
                <Card.Title>الكابتن أحمد</Card.Title>
                <Card.Text>خبرة 5 سنوات في الرحلات البحرية، تقييم 4.8 من العملاء.</Card.Text>
                <Badge bg="success">متاح للحجز</Badge>
              </Card.Body>
            </Card>
          </Col>

          <Col md={8}>
            <h5>📆 جدول المواعيد</h5>
            <ul className="list-unstyled mt-3">
              <li>✅ 20 أغسطس - متاح</li>
              <li>✅ 21 أغسطس - متاح</li>
              <li>❌ 22 أغسطس - محجوز</li>
            </ul>
          </Col>
        </Row>
      </div>
    </Container>
  );
};

export default CaptainProfile;