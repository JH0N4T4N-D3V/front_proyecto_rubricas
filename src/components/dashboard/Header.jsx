import React from "react";
import { useNavigate } from "react-router-dom";
import { User, LogOut } from "lucide-react";
import logo from "../../assets/Ucatolica.png";

export default function Header() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <header className="bg-[#003366] text-white px-6 py-4 flex items-center justify-between shadow-lg">
      {/* Logo y nombre universidad */}
      <div className="flex items-center space-x-4">
        <img src={logo} alt="Logo UCatólica" className="h-10" />
        <span className="text-sm font-semibold uppercase">
          Universidad Católica
        </span>
      </div>

      {/* Título del sistema */}
      <h1 className="text-xl font-bold text-yellow-400">
        Sistema de Gestión de Rúbricas
      </h1>

      {/* Usuario y Cerrar Sesión */}
      <div className="flex items-center space-x-4">
        <div className="flex items-center space-x-2">
          <User className="w-5 h-5" />
          <div className="text-right">
            <p className="text-sm font-semibold">Prof. Carlos López</p>
            <p className="text-xs text-gray-300">Docente</p>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span className="text-sm font-medium">Salir</span>
        </button>
      </div>
    </header>
  );
}