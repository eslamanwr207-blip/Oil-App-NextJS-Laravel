"use client";
import '../login/auth.css';
import axios from "axios";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const register = async () => {
    try {
      const response = await axios.post(
        "http://localhost/first_shop/public/api/register",
        form
      );

      const jwt = response.data.token;
      if (jwt) {
        localStorage.setItem("email", form.email);
        localStorage.setItem("token", jwt);
        alert("✅ تم إنشاء الحساب وتسجيل الدخول بنجاح");
        router.push("/"); // توجيه إلى الصفحة الرئيسية بعد التسجيل
      } else {
        alert("⚠️ فشل إنشاء الحساب، تحقق من البيانات");
      }
    } catch (err) {
      console.error("Register error:", err.response?.data || err.message);
      alert("❌ فشل إنشاء الحساب، حاول مرة أخرى");
    }
  };

  return (
    <div className="auth container mt-5">
      <h3 className="mb-3 text-center">إنشاء حساب جديد</h3>

      <div className="form">
        <label>الاسم</label>
        <input
          type="text"
          className="form-control my-2"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <label>البريد الإلكتروني</label>
        <input
          type="email"
          className="form-control my-2"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />

        <label>كلمة المرور</label>
        <input
          type="password"
          className="form-control my-2"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        <label>تأكيد كلمة المرور</label>
        <input
          type="password"
          className="form-control my-2"
          onChange={(e) =>
            setForm({ ...form, password_confirmation: e.target.value })
          }
        />

        <div className="text-center mt-3">
          <button className="btn btn-success" onClick={register}>
            إنشاء حساب
          </button>
        </div>
      </div>

      <div className="text-center mt-3">
        <a id="another_button" href="/auth/login">
          تسجيل الدخول
        </a>
      </div>
    </div>
  );
}
