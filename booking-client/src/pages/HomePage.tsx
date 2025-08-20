// src/pages/HomePage.tsx
import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Container className="py-4">
      <div className="p-4 bg-white rounded shadow-sm">
        <h2 className="mb-4"> مرحبًا بك  </h2>
        <p className="text-muted">اختر الخدمة التي تريد الوصول إليها بسرعة:</p>

        <Row className="mt-4 g-4">
          <Col md={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title>📅 حجوزاتي</Card.Title>
                <Card.Text>عرض وإدارة جميع الحجوزات الخاصة بك.</Card.Text>
                <Button variant="primary" onClick={() => navigate('/bookings')}>
                  الذهاب للحجوزات
                </Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title>رسائلك</Card.Title>
                <Card.Text>اطلع علي اجدد الرسائل </Card.Text>
                <Button variant="primary" onClick={() => navigate('/messages')}>
                  عرض الرسائل
                </Button>
              </Card.Body>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <Card.Title>الاعدادات </Card.Title>
                <Card.Text> اطلع علي الاعدادات من هنا .</Card.Text>
                <Button variant="primary" onClick={() => navigate('/settings')}>
                  عرض
                </Button>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </div>
    </Container>
  );
};

export default HomePage;