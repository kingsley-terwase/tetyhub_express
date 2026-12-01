import AdminRequestPage from "@/pages/dashboard/AdminDashboard/AdminRequest";
import { LoginPage, RegisterPage } from "@/pages/public";
import ForgotPasswordPage from "@/pages/public/Auth/ForgotPassword";
import VerifyEmailPage from "@/pages/public/Auth/VerifyEmail";
import GoogleCallbackPage from "@/pages/public/Auth/GoogleCallback";
import { Route } from "react-router-dom";

/** Route definitions (kept out of the main router so each file stays short). */
export function authRoutes() {
  return (
    <>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/auth/google/callback" element={<GoogleCallbackPage />} />
      <Route path="/verify-email" element={<VerifyEmailPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
      <Route path="/admin/invitations/accept" element={<AdminRequestPage />} />
    </>
  );
}
