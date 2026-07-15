import { BrowserRouter, Routes, Route } from "react-router-dom";
import "leaflet/dist/leaflet.css";
import "./index.css";

// Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import ReportForm from "./pages/ReportForm";
import ReportsDashboard from "./pages/ReportsDashboard";
import ReportDetails from "./pages/ReportDetails";
import MapView from "./pages/MapView";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Authentication */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Citizen */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/report" element={<ReportForm />} />
        <Route path="/reports" element={<ReportsDashboard />} />
        <Route path="/reports/:id" element={<ReportDetails />} />
        <Route path="/map" element={<MapView />} />

        {/* Administrator */}
        <Route path="/admin" element={<AdminDashboard />} />

      </Routes>
    </BrowserRouter>
  );
}