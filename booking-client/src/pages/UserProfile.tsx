// src/pages/UserProfile.tsx
import React, { useRef, useState } from 'react';
import { Container, Form, Button, Image, Row, Col } from 'react-bootstrap';

const UserProfile: React.FC = () => {
  const [profileSrc, setProfileSrc] = useState('/default-avatar.png');
  const [name, setName] = useState('أحمد');
  const [email, setEmail] = useState('ahmed@example.com');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setProfileSrc(imageUrl);
    }
  };

  return (
    <Container className="py-4">
      <div className="p-4 bg-white rounded shadow-sm">
        <h3 className="mb-4">👤 الملف الشخصي</h3>

        <Row className="align-items-center mb-4">
          <Col xs="auto">
            <div style={{ position: 'relative', width: 80, height: 80 }}>
              <Image
                src={profileSrc}
                roundedCircle
                width={80}
                height={80}
                style={{ objectFit: 'cover', cursor: 'pointer' }}
                onClick={() => fileInputRef.current?.click()}
              />
              <span
                style={{
                  position: 'absolute',
                  bottom: -5,
                  right: -5,
                  background: '#fff',
                  borderRadius: '50%',
                  padding: '4px',
                  fontSize: 14,
                  boxShadow: '0 0 2px rgba(0,0,0,0.2)',
                }}
              >
                ➕
              </span>
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                style={{ display: 'none' }}
                onChange={handleImageChange}
              />
            </div>
          </Col>
          <Col>
            <h5>{name}</h5>
            <p className="text-muted">{email}</p>
          </Col>
        </Row>

        <Form>
          <Form.Group className="mb-3">
            <Form.Label>الاسم</Form.Label>
            <Form.Control
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>البريد الإلكتروني</Form.Label>
            <Form.Control
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </Form.Group>

          <Button variant="primary">💾 حفظ التغييرات</Button>
        </Form>
      </div>
    </Container>
  );
};

export default UserProfile;