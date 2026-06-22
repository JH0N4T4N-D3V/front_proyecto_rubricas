import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FileText, CheckCircle, Users, HourglassIcon, Plus, FileInput } from "lucide-react";
import Header from "../components/dashboard/Header";
import Sidebar from "../components/dashboard/Sidebar";
import StatCard from "../components/dashboard/StatCard";
import TablaRubricas from "../components/dashboard/TablaRubricas";
import ModalPlantillas from "../components/rubrica/ModalPlantillas";

export default function DashboardDocente() {
  const navigate = useNavigate();
  const [mostrarPlantillas, setMostrarPlantillas] = useState(false);

  const handleSeleccionarPlantilla = (rubrica, config) => {
    // Guardar la plantilla en localStorage para usarla en CrearRubrica
    localStorage.setItem('plantillaSeleccionada', JSON.stringify({ rubrica, config }));
    // Navegar a crear rúbrica
    navigate('/crear-rubrica');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800">
              Bienvenido, Prof. Carlos López
            </h2>
            <p className="text-gray-600 mt-1">Panel de Control de Evaluaciones</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              icon={FileText}
              numero={12}
              texto="Rúbricas Creadas"
              color="azul"
            />
            <StatCard
              icon={CheckCircle}
              numero={5}
              texto="Evaluaciones Activas"
              color="verde"
            />
            <StatCard
              icon={Users}
              numero={87}
              texto="Estudiantes"
              color="azulClaro"
            />
            <StatCard
              icon={HourglassIcon}
              numero={23}
              texto="Pendientes"
              color="naranja"
            />
          </div>

          <div className="bg-white rounded-lg shadow p-6 mb-8">
            <h3 className="text-xl font-semibold mb-4">Gestión de Rúbricas</h3>
            <div className="flex space-x-4">
              <button 
                onClick={() => navigate("/crear-rubrica")}
                className="bg-[#003366] text-white px-6 py-3 rounded-lg flex items-center space-x-2 hover:bg-blue-900 transition-colors"
              >
                <Plus className="w-5 h-5" />
                <span>Crear Nueva Rúbrica</span>
              </button>
              <button 
                onClick={() => setMostrarPlantillas(true)}
                className="bg-white border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-lg flex items-center space-x-2 hover:bg-gray-50 transition-colors"
              >
                <FileInput className="w-5 h-5" />
                <span>Usar Plantilla</span>
              </button>
            </div>
          </div>

          <TablaRubricas />
        </main>
      </div>

      <ModalPlantillas
        isOpen={mostrarPlantillas}
        onClose={() => setMostrarPlantillas(false)}
        onSeleccionar={handleSeleccionarPlantilla}
      />
    </div>
  );
}