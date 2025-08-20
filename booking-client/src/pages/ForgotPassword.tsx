import React from 'react';
import { Link } from 'react-router-dom';

const ForgotPassword: React.FC = () => {
  return (
    <div className="container d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card p-4 shadow-sm" style={{ maxWidth: '450px', width: '100%' }}>
        
        {/* عنوان إنساني */}
        <h2 className="text-center mb-3 text-primary">نسيت كلمة المرور؟ </h2>
       

        {/* نموذج استعادة الحساب */}
        <form>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">البريد الإلكتروني</label>
            <input
              type="email"
              id="email"
              className="form-control"
              placeholder="  E-mail"
            />
          </div>

        
<Link to="/verify-code" className="btn btn-primary w-100">
  أرسل رمز الاستعادة
</Link>


          <div className="text-center mt-3">
            <div className="text-center mt-3">
                       <Link to="/">الرجوع لصفحة التسجيل</Link>
                      </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;