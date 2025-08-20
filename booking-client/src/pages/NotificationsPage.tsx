// src/pages/NotificationsPage.tsx
import React from 'react';
import { Container, ListGroup, Badge } from 'react-bootstrap';

const notifications = [
  { id: 1, message: 'تم تأكيد الحجز رقم #1234', type: 'booking', time: 'منذ 5 دقائق' },
  { id: 2, message: 'لديك رسالة جديدة من الكابتن أحمد', type: 'message', time: 'منذ ساعة' },
  { id: 3, message: 'تم تحديث سياسة الخصوصية', type: 'info', time: 'منذ يوم' },

];

const NotificationsPage: React.FC = () => {
  return (
    <Container className="py-4">
      <h3 className="mb-4">📬 الإشعارات</h3>
      <ListGroup>
        {notifications.map((notif) => (
          <ListGroup.Item key={notif.id} className="d-flex justify-content-between align-items-center">
            <div>
              <strong>{notif.message}</strong>
              <div className="text-muted" style={{ fontSize: '0.85rem' }}>{notif.time}</div>
            </div>
            <Badge bg={
              notif.type === 'booking' ? 'success' :
              notif.type === 'message' ? 'primary' :
              'secondary'
            }>
              {notif.type === 'booking' ? 'حجز' :
               notif.type === 'message' ? 'رسالة' :
               'تنبيه'}
            </Badge>
          </ListGroup.Item>
        ))}
      </ListGroup>
    </Container>
  );
};

export default NotificationsPage;