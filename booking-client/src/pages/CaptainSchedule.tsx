import React from 'react';

const CaptainSchedule: React.FC = () => {
  const bookings = [
    { id: 1, user: 'أحمد', date: '2025-08-20', time: '6:00 مساءً', status: 'مؤكد' },
    { id: 2, user: 'سارة', date: '2025-08-22', time: '8:00 مساءً', status: 'قيد الانتظار' },
  ];

  return (
    <div className="container py-5 bg-white">
      <h2 className="text-primary mb-4 text-center">جدول الكابتن 🧑‍✈️</h2>
      <p className="text-dark text-center mb-4">هنا تقدر تتابع كل الحجوزات وتحدّث حالتها بسهولة.</p>

      <div className="row">
        {bookings.map((booking) => (
          <div key={booking.id} className="col-md-6 mb-4">
            <div className="card shadow-sm border-dark">
              <div className="card-body">
                <h5 className="card-title text-dark">الحجز رقم #{booking.id}</h5>
                <p className="card-text text-dark">
                  المستخدم: {booking.user} <br />
                  التاريخ: {booking.date} <br />
                  الوقت: {booking.time} <br />
                  الحالة: <strong>{booking.status}</strong>
                </p>
                <button className="btn btn-outline-primary btn-sm">تحديث الحالة</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CaptainSchedule;