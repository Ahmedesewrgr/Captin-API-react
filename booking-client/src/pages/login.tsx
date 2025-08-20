import React from 'react';
import { Link } from 'react-router-dom';

// صفحة تسجيل الدخول
const Login: React.FC = () => {
  return (
    <div className="container d-flex justify-content-center align-items-center vh-100 bg-light">
      {/* كارت تسجيل الدخول */}
      <div className="card p-4 shadow-sm" style={{ maxWidth: '400px', width: '100%' }}>
        
        {/* عنوان ترحيبي */}
        <h2 className="text-center mb-3 text-primary">Captain Club💪💪</h2>
       
        {/* نموذج تسجيل الدخول */}
        <form>
          {/* حقل البريد الإلكتروني */}
          <div className="mb-3">
            <label htmlFor="email" className="form-label">البريد الإلكتروني</label>
            <input
              type="email"
              id="email"
              className="form-control"
              placeholder="E-mail"
            />
          </div>

          {/* حقل كلمة المرور */}
          <div className="mb-3">
            <label htmlFor="password" className="form-label">كلمة المرور</label>
            <input
              type="password"
              id="password"
              className="form-control"
              placeholder="password"
            />
          </div>

          {/* زر تسجيل الدخول */}
          <Link to="/home" className="btn btn-primary w-100">
     دخول
          </Link>
          

          {/* رابط لإنشاء حساب جديد */}
          <div className="text-center mt-3">
           <Link to="/register">انشاء حساب </Link>

          </div>
          <div className="text-center mt-3">
         <Link to="/forgot-password">نسيت كلمة المرور؟</Link>


          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;