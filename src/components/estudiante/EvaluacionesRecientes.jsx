import React, { useState } from "react";
import { CheckCircle, Clock, Eye } from "lucide-react";
import DetalleRubricaEstudiante from "./DetalleRubricaEstudiante";

export default function EvaluacionesRecientes() {
  const [evaluacionSeleccionada, setEvaluacionSeleccionada] = useState(null);
  const [mostrarDetalle, setMostrarDetalle] = useState(false);

  const evaluaciones = [
    {
      id: "eval1",
      nombre: "Evaluación TG",
      curso: "Trabajo de Grado",
      fecha: "15/Oct",
      calificacion: "4.5/5.0",
      notaNumerica: 4.5,
      estado: "Calificada",
      color: "bg-green-500",
      icon: CheckCircle,
      tieneDetalle: true,
    },
    {
      id: "eval2",
      nombre: "Proyecto Integrador",
      curso: "Proyecto",
      fecha: "20/Oct",
      calificacion: "4.0/5.0",
      notaNumerica: 4.0,
      estado: "Calificada",
      color: "bg-green-500",
      icon: CheckCircle,
      tieneDetalle: true,
    },
    {
      id: "eval3",
      nombre: "Evaluación Parcial",
      curso: "Base de Datos",
      fecha: "25/Oct",
      calificacion: "—",
      notaNumerica: 0,
      estado: "Pendiente",
      color: "bg-orange-500",
      icon: Clock,
      tieneDetalle: false,
    },
  ];

  const handleVerDetalle = (evaluacion) => {
    setEvaluacionSeleccionada(evaluacion);
    setMostrarDetalle(true);
  };

  return (
    <>
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          📋 Mis Evaluaciones Recientes
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b">
              <tr className="text-left text-sm text-gray-600">
                <th className="pb-3">Evaluación</th>
                <th className="pb-3">Curso</th>
                <th className="pb-3">Fecha</th>
                <th className="pb-3">Calificación</th>
                <th className="pb-3">Estado</th>
                <th className="pb-3">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {evaluaciones.map((evaluacion, index) => {
                const Icon = evaluacion.icon;
                return (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="py-3 text-sm font-medium">{evaluacion.nombre}</td>
                    <td className="py-3 text-sm text-gray-600">{evaluacion.curso}</td>
                    <td className="py-3 text-sm text-gray-600">{evaluacion.fecha}</td>
                    <td className="py-3 text-sm font-semibold text-blue-600">
                      {evaluacion.calificacion}
                    </td>
                    <td className="py-3">
                      <span
                        className={`${evaluacion.color} text-white text-xs px-3 py-1 rounded-full flex items-center space-x-1 w-fit`}
                      >
                        <Icon className="w-3 h-3" />
                        <span>{evaluacion.estado}</span>
                      </span>
                    </td>
                    <td className="py-3">
                      {evaluacion.tieneDetalle && (
                        <button
                          onClick={() => handleVerDetalle(evaluacion)}
                          className="flex items-center space-x-1 bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition-colors text-xs"
                        >
                          <Eye className="w-3 h-3" />
                          <span>Ver Rúbrica</span>
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {mostrarDetalle && (
        <DetalleRubricaEstudiante
          evaluacion={evaluacionSeleccionada}
          onClose={() => setMostrarDetalle(false)}
        />
      )}
    </>
  );
}