
import React from 'react';
import { Container, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const NotFoundPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Container className="py-5 text-center">
      <h1 style={{ fontSize: '5rem' }}>404</h1>
      <h4 className="mb-3">عذرًا، الصفحة غير موجودة</h4>
      <p className="text-muted mb-4">الرابط الذي أدخلته غير صحيح أو لم يعد متاحًا.</p>
      <Button variant="primary" onClick={() => navigate('/home')}>
        العودة إلى الصفحة الرئيسية
      </Button>
    </Container>
  );
};

export default NotFoundPage;