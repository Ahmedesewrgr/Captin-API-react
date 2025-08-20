import React from "react";
import { Link } from "react-router-dom";
const Dashboard: React.FC = () => {
  // بيانات وهمية مؤقتة لعرض الحجوزات
  const bookings = [
    { id: 1, date: "2025-08-20", time: "6:00 مساءً", status: "مؤكد" },
    { id: 2, date: "2025-08-22", time: "8:00 مساءً", status: "قيد الانتظار" },
  ];

  return (
    <div className="container py-5 bg-white">
      {/* عنوان الصفحة */}
      <h2 className="text-primary mb-4 text-center">Dashboard</h2>

      {/* زر إنشاء حجز جديد */}
      <div className="text-center mb-4">
        <Link to="/booking" className="btn btn-primary">
          أنشاء حجز جديد
        </Link>
      </div>

      {/* عرض الحجوزات */}
      <div className="row">
        {bookings.map((booking) => (
          <div key={booking.id} className="col-md-6 mb-4">
            <div className="card shadow-sm border-dark">
              <div className="card-body">
                <h5 className="card-title text-dark">
                  الحجز رقم #{booking.id}
                </h5>
                <p className="card-text text-dark">
                  التاريخ: {booking.date} <br />
                  الوقت: {booking.time} <br />
                  الحالة: <strong>{booking.status}</strong>
                </p>
                <Link to="/booking-details" className="btn btn-outline-dark btn-sm">
                  عرض التفاصيل
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
