import React from "react";
import { categorias } from "../../data/bancoPreguntasMock";
import CategoriaAccordion from "./CategoriaAccordion";

export default function RubricaPreview({ rubrica, onEliminarPregunta }) {
  const totalPuntos = Object.values(rubrica).reduce(
    (total, preguntas) =>
      total + preguntas.reduce((sum, p) => sum + p.puntajeSugerido, 0),
    0
  );

  const totalPreguntas = Object.values(rubrica).reduce(
    (total, preguntas) => total + preguntas.length,
    0
  );

  const progreso = Math.min((totalPuntos / 100) * 100, 100);

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg h-full overflow-y-auto">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        📊 Mi Rúbrica (Vista Previa)
      </h2>

      {/* Indicador de progreso */}
      <div className="mb-6 bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">Progreso</span>
          <span className="text-sm font-bold text-blue-600">{progreso.toFixed(0)}%</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-3">
          <div
            className="bg-gradient-to-r from-blue-500 to-blue-600 h-3 rounded-full transition-all duration-300"
            style={{ width: `${progreso}%` }}
          ></div>
        </div>
        <div className="flex justify-between mt-3 text-xs text-gray-600">
          <span>{totalPreguntas} preguntas agregadas</span>
          <span>{totalPuntos} / 100 puntos</span>
        </div>
      </div>

      {/* Categorías con preguntas */}
      <div className="space-y-3">
        {categorias.map((categoria) => (
          <CategoriaAccordion
            key={categoria.id}
            categoria={categoria}
            preguntas={rubrica[categoria.id] || []}
            onEliminarPregunta={onEliminarPregunta}
          />
        ))}
      </div>

      {/* Resumen final */}
      <div className="mt-6 bg-gradient-to-r from-green-50 to-green-100 p-4 rounded-lg border-2 border-green-300">
        <div className="flex justify-between items-center">
          <span className="font-bold text-gray-800">Total Rúbrica:</span>
          <span className="text-2xl font-bold text-green-600">{totalPuntos} pts</span>
        </div>
      </div>
    </div>
  );
}