// frontend/src/components/AdminRoute.js
import React from "react";
import { Navigate, Outlet } from "react-router-dom";

function AdminRoute() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // إذا لم يكن مسجلاً → إلى صفحة الدخول
  if (!token) {
    return <Navigate to="/auth" replace />;
  }

  // إذا لم يكن أدمن → إلى صفحة الكتب
  if (role !== "admin") {
    return <Navigate to="/welcome" replace />;
  }

  // إذا كان أدمن → يسمح له بالدخول
  return <Outlet />;
}

export default AdminRoute;