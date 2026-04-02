import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Portfolio from "./pages/Portfolio";
import Cv from "./pages/Cv";
import Contact from "./pages/Contact";
import Shop from "./pages/Shop";
import AdminCvDashboard from "./pages/AdminCvDashboard";
import AdminCvCreate from "./pages/AdminCvCreate";
import AdminCvEdit from "./pages/AdminCvEdit";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminUpload from "./pages/AdminUpload";
import AdminEdit from "./pages/AdminEdit";

import ProtectedAdminRoute from "./components/ProtectedAdminRoute";

export default function App() {
  return (
    <Routes>
      {/* Public routes */}
      <Route path="/" element={<Home />} />
      <Route path="/portfolio" element={<Portfolio />} />
      <Route path="/cv" element={<Cv />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/shop" element={<Shop />} />
      
      {/* Admin login (public) */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Protected admin routes */}
      <Route
        path="/admin/cv"
        element={
          <ProtectedAdminRoute>
            <AdminCvDashboard />
          </ProtectedAdminRoute>
        }
      />

      <Route
        path="/admin/cv/new"
        element={
          <ProtectedAdminRoute>
            <AdminCvCreate />
          </ProtectedAdminRoute>
        }
      />

      <Route
        path="/admin/cv/edit/:id"
        element={
          <ProtectedAdminRoute>
            <AdminCvEdit />
          </ProtectedAdminRoute>
        }
      />
      <Route
        path="/admin"
        element={
          <ProtectedAdminRoute>
            <AdminDashboard />
          </ProtectedAdminRoute>
        }
      />

      <Route
        path="/admin/upload"
        element={
          <ProtectedAdminRoute>
            <AdminUpload />
          </ProtectedAdminRoute>
        }
      />

      <Route
        path="/admin/edit/:id"
        element={
          <ProtectedAdminRoute>
            <AdminEdit />
          </ProtectedAdminRoute>
        }
      />
    </Routes>
  );
}