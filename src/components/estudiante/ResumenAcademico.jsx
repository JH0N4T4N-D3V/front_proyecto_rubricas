import React from "react";
import { TrendingUp } from "lucide-react";

export default function ResumenAcademico() {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-lg font-semibold text-gray-800 mb-4">
        📊 Resumen Académico
      </h2>

      <div className="grid grid-cols-3 gap-6">
        {/* Promedio General */}
        <div className="text-center">
          <div className="text-4xl font-bold text-blue-600 mb-2">4.2</div>
          <div className="text-sm text-gray-600 mb-2">Promedio General</div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-500 h-2 rounded-full"
              style={{ width: "84%" }}
            ></div>
          </div>
          <div className="text-xs text-gray-500 mt-1">/5.0</div>
        </div>

        {/* Cursos Activos */}
        <div className="text-center">
          <div className="text-4xl font-bold text-blue-600 mb-2">3</div>
          <div className="text-sm text-gray-600 mb-2">Cursos Activos</div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-500 h-2 rounded-full"
              style={{ width: "60%" }}
            ></div>
          </div>
          <div className="text-xs text-gray-500 mt-1">Este semestre</div>
        </div>

        {/* Evaluaciones Completadas */}
        <div className="text-center">
          <div className="text-4xl font-bold text-blue-600 mb-2">8</div>
          <div className="text-sm text-gray-600 mb-2">Evaluaciones Completadas</div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-purple-500 h-2 rounded-full"
              style={{ width: "80%" }}
            ></div>
          </div>
          <div className="text-xs text-gray-500 mt-1">/10 total</div>
        </div>
      </div>
    </div>
  );
}