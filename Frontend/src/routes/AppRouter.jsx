import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";
import DashboardLayout from "../components/layout/DashboardLayout/DashboardLayout";
import Login from "../pages/auth/Login/Login";
import Register from "../pages/auth/Register/Register";
import Dashboard from "../pages/Dashboard/Dashboard";
import Questions from "../pages/Questions/Questions";
import Practice from "../pages/Practice/Practice";
import AIAssistant from "../pages/AIAssistant/AIAssistant";
import Applications from "../pages/Applications/Applications";
import Analytics from "../pages/Analytics/Analytics";
import Profile from "../pages/Profile/Profile";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/" element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="questions" element={<Questions />} />
          <Route path="practice" element={<Practice />} />
          <Route path="ai-assistant" element={<AIAssistant />} />
          <Route path="applications" element={<Applications />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default AppRouter;
