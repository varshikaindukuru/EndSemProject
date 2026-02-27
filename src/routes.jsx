import { BrowserRouter, Routes, Route } from "react-router-dom";

import TicketDashboard from "./pages/TicketDashboard";
import TicketDetail from "./pages/TicketDetail";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProtectedRoute from "./components/ProtectedRoute";
import DashboardLayout from "./components/DashboardLayout";

export default function AppRoutes() {
  return (
    <BrowserRouter basename="/EndSemProject">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<DashboardLayout />}>
            <Route path="/" element={<TicketDashboard />} />
            <Route path="/ticket/:id" element={<TicketDetail />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}