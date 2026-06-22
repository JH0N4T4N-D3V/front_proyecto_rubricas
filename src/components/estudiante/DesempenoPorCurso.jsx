import React from "react";

export default function DesempenoPorCurso() {
  const cursos = [
    { nombre: "Trabajo de Grado", nota: 4.5, porcentaje: 90 },
    { nombre: "Proyecto Integrador", nota: 4.0, porcentaje: 80 },
    { nombre: "Base de Datos II", nota: 3.8, porcentaje: 76 },
  ];

  const logros = [
    { icon: "🏆", texto: "Excelencia Académica" },
    { icon: "⭐", texto: "Evaluación Perfecta" },
    { icon: "🟢", texto: "Constancia" },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Desempeño por Curso */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          📈 Mi Desempeño por Curso
        </h2>
        <div className="space-y-4">
          {cursos.map((curso, index) => (
            <div key={index}>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-gray-700">
                  {curso.nombre}
                </span>
                <span className="text-sm font-bold text-blue-600">
                  {curso.nota}/5.0
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div
                  className="bg-blue-600 h-3 rounded-full transition-all"
                  style={{ width: `${curso.porcentaje}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Logros Recientes */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          🎯 Logros Recientes
        </h2>
        <div className="space-y-3">
          {logros.map((logro, index) => (
            <div
              key={index}
              className="flex items-center space-x-3 p-3 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-lg"
            >
              <span className="text-3xl">{logro.icon}</span>
              <span className="text-sm font-semibold text-gray-700">
                {logro.texto}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}