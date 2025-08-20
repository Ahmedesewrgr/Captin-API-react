import React from 'react';

const BookingDetails: React.FC = () => {
  // بيانات وهمية مؤقتة
  const booking = {
    id: 3,
    date: '2025-08-25',
    time: '7:30 مساءً',
    status: 'مؤكد',
    location: 'ملعب دمياط الجديدة',
    notes: 'يرجى الحضور قبل الموعد بـ 15 دقيقة',
  };

  return (
    <div className="container py-5 bg-white">
      <div className="card shadow-sm border-dark mx-auto" style={{ maxWidth: '500px' }}>
        <div className="card-body">
          <h3 className="text-primary mb-3 text-center">تفاصيل الحجز رقم #{booking.id}</h3>

          <ul className="list-group list-group-flush mb-3">
            <li className="list-group-item text-dark">
              <strong>📅 التاريخ:</strong> {booking.date}
            </li>
            <li className="list-group-item text-dark">
              <strong>⏰ الوقت:</strong> {booking.time}
            </li>
            <li className="list-group-item text-dark">
              <strong>📍 المكان:</strong> {booking.location}
            </li>
            <li className="list-group-item text-dark">
              <strong>📌 الحالة:</strong> {booking.status}
            </li>
            <li className="list-group-item text-dark">
              <strong>📝 ملاحظات:</strong> {booking.notes}
            </li>
          </ul>

          <div className="text-center">
            <a href="/dashboard" className="btn btn-primary w-100">
              الرجوع للوحة التحكم
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingDetails;