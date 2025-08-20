import React from 'react';
import { Container, ListGroup, Form, Button } from 'react-bootstrap';

const messages = [
  { id: 1, sender: 'الكابتن أحمد', content: 'هل تريد تأكيد الحجز؟', time: 'منذ 10 دقائق' },
  { id: 2, sender: 'أنت', content: 'نعم، أؤكد الحجز ليوم الجمعة.', time: 'منذ 5 دقائق' },
];

const MessagesPage: React.FC = () => {
  return (
    <Container className="py-4">
      <div className="p-4 bg-white rounded shadow-sm">
        <h3 className="mb-4">💬 الرسائل</h3>

        <ListGroup className="mb-4">
          {messages.map((msg) => (
            <ListGroup.Item key={msg.id}>
              <strong>{msg.sender}:</strong> {msg.content}
              <div className="text-muted" style={{ fontSize: '0.85rem' }}>{msg.time}</div>
            </ListGroup.Item>
          ))}
        </ListGroup>

        <Form>
          <Form.Group className="d-flex gap-2">
            <Form.Control type="text" placeholder="اكتب رسالة..." />
            <Button variant="primary">إرسال</Button>
          </Form.Group>
        </Form>
      </div>
    </Container>
  );
};

export default MessagesPage;