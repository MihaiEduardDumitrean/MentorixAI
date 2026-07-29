import { Navigate, Route, Routes } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";

import Dashboard from "../pages/Dashboard/Dashboard";
import Business from "../pages/Business/Business";
import Documents from "../pages/Documents/Documents";
import Marketing from "../pages/Marketing/Marketing";
import Security from "../pages/Security/Security";
import Education from "../pages/Education/Education";
import Travel from "../pages/Travel/Travel";
import Developers from "../pages/Developers/Developers";
import Templates from "../pages/Templates/Templates";
import History from "../pages/History/History";
import Billing from "../pages/Billing/Billing";
import Settings from "../pages/Settings/Settings";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";

import Chat from "../pages/ai/Chat";

function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />

          <Route path="dashboard" element={<Dashboard />} />
          <Route path="business" element={<Business />} />
          <Route path="documents" element={<Documents />} />
          <Route path="marketing" element={<Marketing />} />
          <Route path="security" element={<Security />} />
          <Route path="education" element={<Education />} />
          <Route path="travel" element={<Travel />} />
          <Route path="developers" element={<Developers />} />
          <Route path="templates" element={<Templates />} />
          <Route path="history" element={<History />} />
          <Route path="billing" element={<Billing />} />
          <Route path="settings" element={<Settings />} />
          <Route path="ai" element={<Chat />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
}

export default AppRouter;