import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home"
import Login from "./pages/Login";
import Register from "./pages/Register";
import Attendee from "./pages/attendee/Attendee";
import Exhibitor from "./pages/exhibitor/Exhibitor";
import Organizer from "./pages/organizer/Organizer";
import ProtectedRoute from "./components/ProtectedRoute";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import ExpoManagement from "./pages/organizer/ExpoManagement";
import BoothManagement from "./pages/organizer/BoothManagement";
import ApplyExpo from "./pages/exhibitor/ApplyExpo";
import MyApplications from "./pages/exhibitor/MyApplications";
import OrganizerExhibitorManagement from "./pages/organizer/OrganizerExhibitorManagement";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password/:token" element={<ResetPassword />} />
      <Route path="/organizer/expos" element={<ExpoManagement />} />
      <Route path="/organizer/booths" element={<BoothManagement />} />
      <Route path="/exhibitor/apply" element={<ApplyExpo />} />
      <Route path="/exhibitor/applications" element={<MyApplications />} />
      <Route path="/organizer/exhibitors" element={<OrganizerExhibitorManagement />} />

      <Route
        path="/attendee"
        element={
          <ProtectedRoute allowedRoles={["attendee"]}>
            <Attendee />
          </ProtectedRoute>
        }
      />

      <Route
        path="/exhibitor"
        element={
          <ProtectedRoute allowedRoles={["exhibitor"]}>
            <Exhibitor />
          </ProtectedRoute>
        }
      />

      <Route
        path="/organizer"
        element={
          <ProtectedRoute allowedRoles={["organizer"]}>
            <Organizer />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}