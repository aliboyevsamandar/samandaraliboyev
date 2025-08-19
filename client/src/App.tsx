import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Navbar from "./components/navbar";
import "./App.css";
import HomePage from "./pages/HomePage";
import About from "./components/about";
import Skills from "./components/skills";
import Projects from "./components/projects";
import Contact from "./components/contact";
import Login from "./components/login";
import { useState } from "react";
import AdminLayout from "./layout/adminlayout";
import { Toaster } from "react-hot-toast";

function AppContent() {
  const [showLogin, setShowLogin] = useState(false);

  const location = useLocation();
  const isAdminPage = location.pathname.startsWith("/admin");

  return (
    <div>
      {/* Navbar faqat admin bo'lmagan sahifalarda chiqadi */}
      {!isAdminPage && <Navbar openLogin={() => setShowLogin(true)} />}

      <div className="2xl:px-72 px-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<About />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin" element={<AdminLayout />} />
        </Routes>
      </div>

      {showLogin && (
        <Login
          onClose={() => setShowLogin(false)}
        />
      )}

      <Toaster position="top-right" reverseOrder={false} />
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
