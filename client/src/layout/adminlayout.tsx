import { useEffect, useState } from "react";
import Contactsadmin from "../components/contactadmin";
import Skillsadmin from "../components/skillsadmin";
import Projectsadmin from "../components/projectsadmin";
import Sidebar from "../components/sidebar";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

interface JwtPayload {
  exp: number;
  [key: string]: any;
}

export default function AdminLayout() {
  const [currentPage, setCurrentPage] = useState<"skills" | "projects" | "contacts">("skills");
  const navigate = useNavigate();

  const renderPage = () => {
    switch (currentPage) {
      case "skills":
        return <Skillsadmin />;
      case "projects":
        return <Projectsadmin />;
      case "contacts":
        return <Contactsadmin />;
      default:
        return <Contactsadmin />;
    }
  };

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      return;
    }

    try {
      const decoded = jwtDecode<JwtPayload>(token);
      const currentTime = Date.now() / 1000;

      if (decoded.exp < currentTime) {
        localStorage.removeItem("token");
        navigate("/");
      }
    } catch (error) {
      localStorage.removeItem("token");
      navigate("/");
    }
  }, [navigate]);

  return (
    <div className="w-full">
      <div className="max-w-7xl flex justify-between">
        <div className="md:w-1/4">
          <Sidebar setCurrentPage={setCurrentPage} />
        </div>
        <div className="w-full">{renderPage()}</div>
      </div>
    </div>
  );
}
