import React from "react";
import { useNavigate } from "react-router-dom";
import { Users, GraduationCap, FileText, CheckCircle, LogOut, User } from "lucide-react";
import logo from "../assets/Ucatolica.png";
import StatsCard from "../components/admin/StatsCard";
import ActividadReciente from "../components/admin/ActividadReciente";
import TablaUsuarios from "../components/admin/TablaUsuarios";
import TablaUsuariosPendientes from "../components/admin/TablaUsuariosPendientes";

export default function DashboardAdmin() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-[#003366] text-white px-6 py-4 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <img src={logo} alt="Logo UCatólica" className="h-10" />
            <div>
              <h1 className="text-xl font-bold text-yellow-400">
                Panel de Administración
              </h1>
              <p className="text-xs text-gray-300">
                Sistema de Gestión de Rúbricas
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <User className="w-5 h-5" />
              <div className="text-right">
                <p className="text-sm font-semibold">Administrador</p>
                <p className="text-xs text-gray-300">Admin del Sistema</p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span className="text-sm">Salir</span>
            </button>
          </div>
        </div>
      </header>

      {/* Contenido Principal */}
      <div className="px-6 py-6 max-w-7xl mx-auto">
        {/* Saludo */}
        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-800">
            Hola, Administrador 👋
          </h2>
          <p className="text-gray-600 mt-1">
            Panel de administración del sistema
          </p>
        </div>

        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <StatsCard
            icon={Users}
            numero="15"
            texto="Docentes Activos"
            color="azul"
            subTexto="3 registrados este mes"
          />
          <StatsCard
            icon={GraduationCap}
            numero="120"
            texto="Estudiantes"
            color="verde"
            subTexto="15 nuevos este mes"
          />
          <StatsCard
            icon={FileText}
            numero="45"
            texto="Rúbricas Creadas"
            color="naranja"
            subTexto="12 activas actualmente"
          />
          <StatsCard
            icon={CheckCircle}
            numero="230"
            texto="Evaluaciones"
            color="morado"
            subTexto="45 completadas hoy"
          />
        </div>

        {/* Usuarios Pendientes */}
        <div className="mb-6">
          <TablaUsuariosPendientes />
        </div>

        {/* Grid de 2 columnas */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Actividad Reciente */}
          <div className="lg:col-span-1">
            <ActividadReciente />
          </div>

          {/* Tabla de Usuarios */}
          <div className="lg:col-span-2">
            <TablaUsuarios />
          </div>
        </div>
      </div>
    </div>
  );
}