import React from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, User } from "lucide-react";
import logo from "../assets/Ucatolica.png";
import ResumenAcademico from "../components/estudiante/ResumenAcademico";
import ProximasEvaluaciones from "../components/estudiante/ProximasEvaluaciones";
import EvaluacionesRecientes from "../components/estudiante/EvaluacionesRecientes";
import DesempenoPorCurso from "../components/estudiante/DesempenoPorCurso";

export default function PortalEstudiante() {
  const navigate = useNavigate();
  const userName = localStorage.getItem('userName') || 'Juan Pérez';
  const userCode = localStorage.getItem('userCode') || '2020114001';

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-[#003366] text-white px-6 py-4 shadow-lg">
        <div className="flex items-center justify-between">
          {/* Logo y Título */}
          <div className="flex items-center space-x-4">
            <img src={logo} alt="Logo UCatólica" className="h-10" />
            <div>
              <h1 className="text-xl font-bold text-yellow-400">
                Portal de Evaluaciones
              </h1>
              <p className="text-xs text-gray-300">
                Universidad Católica de Colombia
              </p>
            </div>
          </div>

          {/* Usuario */}
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <p className="text-sm font-semibold">{userName}</p>
              <p className="text-xs text-gray-300">Estudiante • {userCode}</p>
            </div>
            <div className="bg-white rounded-full p-2">
              <User className="w-6 h-6 text-[#003366]" />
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
            Hola, {userName.split(' ')[0]} 👋
          </h2>
          <p className="text-gray-600 mt-1">
            Aquí está tu resumen académico
          </p>
        </div>

        {/* Resumen Académico */}
        <div className="mb-6">
          <ResumenAcademico />
        </div>

        {/* Grid de 2 columnas */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Próximas Evaluaciones */}
          <ProximasEvaluaciones />

          {/* Desempeño y Logros */}
          <div className="space-y-6">
            <DesempenoPorCurso />
          </div>
        </div>

        {/* Evaluaciones Recientes */}
        <EvaluacionesRecientes />
      </div>
    </div>
  );
}