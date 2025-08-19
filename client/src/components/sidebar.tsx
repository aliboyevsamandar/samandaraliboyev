import React from "react";
import {
  FaAddressBook,
  FaHome,
  FaProjectDiagram,
  FaTools,
} from "react-icons/fa";
import { Link } from "react-router-dom";

type PageName = "skills" | "projects" | "contacts";

interface SidebarProps {
  setCurrentPage: (page: PageName) => void;
}

const pages: { name: PageName; label: string; icon: React.ReactNode }[] = [
  { name: "skills", label: "Skills", icon: <FaTools /> },
  { name: "projects", label: "Projects", icon: <FaProjectDiagram /> },
  { name: "contacts", label: "Contacts", icon: <FaAddressBook /> },
];

export default function Sidebar({ setCurrentPage }: SidebarProps) {
  return (
    <div className="w-full h-screen text-white flex flex-col bg-gray-900 p-1 md:p-8">
      <h1 className="text-3xl font-extrabold hidden sm:block">ADMIN</h1>

      <div className="mt-12 space-y-4">
        {pages.map((item) => (
          <button
            key={item.name}
            onClick={() => setCurrentPage(item.name)}
            className="flex justify-center items-center gap-3 text-2xl font-semibold cursor-pointer hover:bg-gray-50/20 p-4 rounded-full w-full transition-colors duration-300"
            type="button"
          >
            {item.icon}
            <span className="hidden lg:block">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-auto flex justify-center">
        <Link to="/">
          <button
            className="md:px-8 px-2 py-2 rounded-full font-semibold uppercase text-lg bg-blue-500 hover:bg-blue-600 transition-colors duration-300 flex items-center justify-center gap-2"
            type="button"
          >
            <span className="hidden sm:block">home</span>
            <FaHome className="sm:hidden block" />
          </button>
        </Link>
      </div>
    </div>
  );
}
