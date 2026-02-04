import { Routes, Route, Navigate } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import SignupPassword from "./pages/SignupPassword";
import SignupUserInfo from "./pages/SignupUserInfo";
import LoginCode from "./pages/LoginCode";
import LoginPassword from "./pages/LoginPassword";
import EmailLogin from "./pages/EmailLogin";
import ForgotPassword from "./pages/ForgotPassword";
import DashboardLayout from "./components/DashboardLayout";
import Home from "./pages/Home";
import Properties from "./pages/Properties";
import Analytics from "./pages/Analytics";
import Payments from "./pages/Payments";
import Notifications from "./pages/Notifications";
export default function App() {
  return (
    <div className="bg-bg min-h-screen">
      <Routes>
        {/* Auth Pages */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/signup-password" element={<SignupPassword />} />
        <Route path="/signup-userinfo" element={<SignupUserInfo />} />
        <Route path="/login-code" element={<LoginCode />} />
        <Route path="/login-password" element={<LoginPassword />} />
        <Route path="/login-email" element={<EmailLogin />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        
        {/* Dashboard Layout - Wraps all dashboard pages */}
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/dashboard/home" replace />} />
          <Route path="home" element={<Home />} />
          <Route path="properties" element={<Properties />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="payments" element={<Payments />} />
          <Route path="notifications" element={<Notifications />} />
        </Route>
      </Routes>
    </div>
  );
}