import React from 'react';

const BookingForm: React.FC = () => {
  return (
    <div className="container d-flex justify-content-center align-items-center vh-100 bg-white">
      <div className="card p-4 shadow-sm" style={{ maxWidth: '500px', width: '100%' }}>
        
        {/* عنوان الصفحة */}
        <h2 className="text-center mb-3 text-primary">إنشاء حجز جديد </h2>
        <p className="text-dark text-center mb-4">
          اختر التاريخ والوقت المناسب، وسنقوم بتأكيد الحجز فورًا.
        </p>

        {/* نموذج الحجز */}
        <form>
          <div className="mb-3">
            <label htmlFor="date" className="form-label">التاريخ</label>
            <input
              type="date"
              id="date"
              className="form-control"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="time" className="form-label">الوقت</label>
            <input
              type="time"
              id="time"
              className="form-control"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="notes" className="form-label">ملاحظات إضافية (اختياري)</label>
            <textarea
              id="notes"
              className="form-control"
              rows={3}
              placeholder="أي تفاصيل إضافية تحب تضيفها؟"
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            تأكيد الحجز
          </button>

          <div className="text-center mt-3">
            <a href="/dashboard" className="text-decoration-none text-dark">
              الرجوع للوحة التحكم
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;