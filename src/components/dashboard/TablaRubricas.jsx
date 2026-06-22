import React from "react";
import { useNavigate } from "react-router-dom";
import { Play, Edit, Trash2 } from "lucide-react";

export default function TablaRubricas() {
  const navigate = useNavigate();

  const rubricasRecientes = [
    {
      id: "rub1",
      nombre: "Evaluación TG 2025-1",
      tipo: "Trabajo de Grado",
      ultimaModificacion: "Hace 2 días",
      estado: "Activa",
      colorEstado: "bg-green-500",
      estudiantesEvaluados: "2/5",
    },
    {
      id: "rub2",
      nombre: "Proyecto Integrador",
      tipo: "Proyecto",
      ultimaModificacion: "Hace 5 días",
      estado: "Borrador",
      colorEstado: "bg-orange-500",
      estudiantesEvaluados: "0/5",
    },
  ];

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold mb-4">Mis Rúbricas Recientes</h3>

      <table className="w-full">
        <thead className="border-b">
          <tr className="text-left text-sm text-gray-600">
            <th className="pb-3">Nombre de Rúbrica</th>
            <th className="pb-3">Tipo</th>
            <th className="pb-3">Última modificación</th>
            <th className="pb-3">Evaluados</th>
            <th className="pb-3">Estado</th>
            <th className="pb-3">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {rubricasRecientes.map((rubrica) => (
            <tr key={rubrica.id} className="border-b hover:bg-gray-50">
              <td className="py-3 text-sm font-medium">{rubrica.nombre}</td>
              <td className="py-3 text-sm text-gray-600">{rubrica.tipo}</td>
              <td className="py-3 text-sm text-gray-600">
                {rubrica.ultimaModificacion}
              </td>
              <td className="py-3 text-sm text-gray-600">
                {rubrica.estudiantesEvaluados}
              </td>
              <td className="py-3">
                <span
                  className={`${rubrica.colorEstado} text-white text-xs px-3 py-1 rounded-full`}
                >
                  {rubrica.estado}
                </span>
              </td>
              <td className="py-3">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => navigate(`/rubrica/${rubrica.id}`)}
                    className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors"
                    title="Comenzar Evaluación"
                  >
                    <Play className="w-4 h-4" />
                  </button>
                  <button
                    className="bg-gray-200 text-gray-700 p-2 rounded-lg hover:bg-gray-300 transition-colors"
                    title="Editar"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    className="bg-red-100 text-red-600 p-2 rounded-lg hover:bg-red-200 transition-colors"
                    title="Eliminar"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}