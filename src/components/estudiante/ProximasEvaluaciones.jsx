import React from "react";
import { Calendar, Clock } from "lucide-react";

export default function ProximasEvaluaciones() {
  const evaluaciones = [
    {
      fecha: "28 Oct",
      curso: "Metodología",
      tipo: "En 1 día",
      color: "bg-red-100 text-red-700",
    },
    {
      fecha: "05 Nov",
      curso: "Arquitectura",
      tipo: "En 3 días",
      color: "bg-orange-100 text-orange-700",
    },
  ];

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">
        📅 Próximas Evaluaciones
      </h2>

      <div className="space-y-3">
        {evaluaciones.map((evaluacion, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <Calendar className="w-6 h-6 text-blue-600 mx-auto mb-1" />
                <div className="text-xs font-semibold text-gray-700">
                  {evaluacion.fecha}
                </div>
              </div>
              <div>
                <p className="font-semibold text-gray-800">{evaluacion.curso}</p>
                <p className="text-xs text-gray-600 flex items-center mt-1">
                  <Clock className="w-3 h-3 mr-1" />
                  {evaluacion.tipo}
                </p>
              </div>
            </div>
            <span className={`${evaluacion.color} px-3 py-1 rounded-full text-xs font-semibold`}>
              Pendiente
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}