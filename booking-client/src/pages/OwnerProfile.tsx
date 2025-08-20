import React from 'react';
import { Container, Card, Table } from 'react-bootstrap';

const OwnerProfile: React.FC = () => {
  return (
    <Container className="py-4">
      <div className="p-4 bg-white rounded shadow-sm">
        <h3 className="mb-4">🏢 ملف المالك</h3>

        <Card className="mb-4 shadow-sm">
          <Card.Body>
            <Card.Title>منشأة البحر الأزرق</Card.Title>
            <Card.Text>إدارة يختين و3 قوارب، تقييم عام 4.6</Card.Text>
          </Card.Body>
        </Card>

        <h5>📊 الحجوزات الأخيرة</h5>
        <Table striped bordered hover className="mt-3">
          <thead>
            <tr>
              <th>رقم الحجز</th>
              <th>الخدمة</th>
              <th>التاريخ</th>
              <th>الحالة</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#201</td>
              <td>يخت فاخر</td>
              <td>2025-08-20</td>
              <td>مؤكد</td>
            </tr>
            <tr>
              <td>#202</td>
              <td>قارب سريع</td>
              <td>2025-08-21</td>
              <td>قيد الانتظار</td>
            </tr>
          </tbody>
        </Table>
      </div>
    </Container>
  );
};

export default OwnerProfile;