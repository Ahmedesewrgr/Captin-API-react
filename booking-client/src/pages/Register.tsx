import React from 'react';
import { Link } from 'react-router-dom';
const Register: React.FC = () => {
  return (
    <div className="container d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card p-4 shadow-sm" style={{ maxWidth: '450px', width: '100%' }}>
        
        {/* عنوان ترحيبي */}
        <h2 className="text-center mb-3 text-success">أهلاً وسهلاً </h2>
        <p className="text-muted text-center mb-4">
          خلينا نبدأ صفحة جديدة! أنشئ حسابك وابدأ الحجز بكل سهولة.
        </p>

        {/* نموذج إنشاء الحساب */}
        <form>
          <div className="mb-3">
            <label htmlFor="name" className="form-label">الاسم الكامل</label>
            <input
              type="text"
              id="name"
              className="form-control"
              placeholder="اكتب اسمك هنا"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label">البريد الإلكتروني</label>
            <input
              type="email"
              id="email"
              className="form-control"
              placeholder="example@email.com"
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label">كلمة المرور</label>
            <input
              type="password"
              id="password"
              className="form-control"
              placeholder="••••••••"
            />
          </div>

          <button type="submit" className="btn btn-success w-100">
            إنشاء الحساب
          </button>

          <div className="text-center mt-3">
           <Link to="/">لديك حساب بالفعل؟ <strong>قم بالتسجيل</strong></Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;