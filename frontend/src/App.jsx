import { Navigate, Route, Routes, Outlet } from "react-router";
import ChatPage from "./pages/ChatPage";
import LoginPage from "./pages/LoginPage";
import SignUpPage from "./pages/SignUpPage";
import SettingsPage from "./pages/SettingsPage";
import AdminDashboard from "./pages/AdminDashboard";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import IncomingCallPopup from "./components/calling/IncomingCallPopup";
import CallOverlay from "./components/calling/CallOverlay";
import { useAuthStore } from "./store/useAuthStore";
import { useCallStore } from "./store/useCallStore";
import { useEffect } from "react";
import PageLoader from "./components/PageLoader";

import { Toaster } from "react-hot-toast";

function ChatLayout() {
  const { isCheckingAuth } = useAuthStore();

  if (isCheckingAuth) return <PageLoader />;

  return (
    <div className="min-h-screen bg-slate-900 relative flex items-center justify-center p-4 overflow-hidden w-full">
      {/* DECORATORS - GRID BG & GLOW SHAPES */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px]" />
      <div className="absolute top-0 -left-4 size-96 bg-pink-500 opacity-20 blur-[100px]" />
      <div className="absolute bottom-0 -right-4 size-96 bg-cyan-500 opacity-20 blur-[100px]" />

      <Outlet />

      {/* Global calling screens */}
      <IncomingCallPopup />
      <CallOverlay />
    </div>
  );
}

function App() {
  const { checkAuth, authUser } = useAuthStore();
  const { setupGroupCallListeners } = useCallStore();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  useEffect(() => {
    if (authUser) {
      setupGroupCallListeners();
    }
  }, [authUser, setupGroupCallListeners]);

  return (
    <>
      <Routes>
        {/* Chat Application as Primary Root App */}
        <Route path="/" element={<ChatLayout />}>
          <Route index element={authUser ? <ChatPage /> : <Navigate to="/login" />} />
          <Route path="login" element={!authUser ? <LoginPage /> : <Navigate to="/" />} />
          <Route path="signup" element={!authUser ? <SignUpPage /> : <Navigate to="/" />} />
          <Route path="forgot-password" element={!authUser ? <ForgotPasswordPage /> : <Navigate to="/" />} />
          <Route path="reset-password/:token" element={!authUser ? <ResetPasswordPage /> : <Navigate to="/" />} />
          <Route path="settings" element={authUser ? <SettingsPage /> : <Navigate to="/login" />} />
          <Route
            path="admin"
            element={authUser?.role === "admin" ? <AdminDashboard /> : <Navigate to="/" />}
          />
        </Route>
      </Routes>
      <Toaster />
    </>
  );
}
export default App;

