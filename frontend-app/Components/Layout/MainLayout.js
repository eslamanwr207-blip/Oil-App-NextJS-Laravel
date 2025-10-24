"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import NavBar from "./NavBar/NavBar";
import Footer from "./Footer/Footer";

export default function MainLayout({ children }) {
  const [hasToken, setHasToken] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      setHasToken(true);
      // إذا المستخدم عنده توكن، لا تعيده لصفحة تسجيل الدخول
      if (pathname === "/login" || pathname === "/register") {
        router.replace("/"); // مثلاً إلى الصفحة الرئيسية
      }
    } else {
      setHasToken(false);
      // لو مفيش توكن والمستخدم مش في صفحات الدخول أو التسجيل، رجّعه لتسجيل الدخول
      if (pathname !== "/login" && pathname !== "/register") {
        router.replace("/login");
      }
    }
  }, [router, pathname]);
  return (
    <>
      {hasToken && <NavBar />}
      {children}
      {hasToken && <Footer />}
    </>
  );
}
