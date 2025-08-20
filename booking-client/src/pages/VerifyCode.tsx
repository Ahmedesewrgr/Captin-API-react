import React from 'react';

const VerifyCode: React.FC = () => {
  return (
    <div className="container d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card p-4 shadow-sm" style={{ maxWidth: '400px', width: '100%' }}>
        
        {/* عنوان إنساني */}
        <h2 className="text-center mb-3 text-primary">تحقق من الرمز </h2>
        <p className="text-muted text-center mb-4">
          تم ارسال رمز التحقق عبر البريد الالكتروني 
        </p>

        {/* نموذج إدخال الرمز */}
        <form>
          <div className="mb-3">
            <label htmlFor="code" className="form-label">رمز التحقق</label>
            <input
              type="text"
              id="code"
              className="form-control text-center"
              placeholder="******"
              maxLength={6}
            />
          </div>

          <button type="submit" className="btn btn-primary w-100">
            تأكيد الرمز
          </button>

          <div className="text-center mt-3">
            <a href="/forgot-password" className="text-decoration-none">
            <strong>أعد الإرسال</strong>
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default VerifyCode;