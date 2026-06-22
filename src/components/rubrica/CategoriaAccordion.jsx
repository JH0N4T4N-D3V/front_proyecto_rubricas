import React, { useState } from "react";
import { ChevronDown, ChevronUp, Trash2 } from "lucide-react";

export default function CategoriaAccordion({ categoria, preguntas, onEliminarPregunta }) {
  const [isOpen, setIsOpen] = useState(true);

  const totalPuntos = preguntas.reduce(
    (sum, p) => sum + p.puntajeSugerido,
    0
  );

  return (
    <div className="bg-white border border-gray-200 rounded-lg mb-3 overflow-hidden">
      {/* Header del acordeón */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 bg-gradient-to-r from-blue-50 to-blue-100 flex items-center justify-between hover:from-blue-100 hover:to-blue-150 transition-colors"
      >
        <div className="flex items-center space-x-3">
          <span className="text-xl">{categoria.icon}</span>
          <span className="font-semibold text-gray-800">{categoria.nombre}</span>
          <span className="text-xs bg-blue-600 text-white px-2 py-1 rounded-full">
            {preguntas.length} preguntas
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-gray-700">
            {totalPuntos} pts
          </span>
          {isOpen ? (
            <ChevronUp className="w-5 h-5 text-gray-600" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-600" />
          )}
        </div>
      </button>

      {/* Contenido del acordeón */}
      {isOpen && (
        <div className="p-4 space-y-2">
          {preguntas.length === 0 ? (
            <p className="text-sm text-gray-500 italic text-center py-4">
              Arrastra preguntas aquí o haz clic en el botón +
            </p>
          ) : (
            preguntas.map((pregunta, index) => (
              <div
                key={pregunta.id}
                className="flex items-start justify-between bg-gray-50 p-3 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
              >
                <div className="flex-1">
                  <p className="text-sm text-gray-800 font-medium">
                    {index + 1}. {pregunta.pregunta}
                  </p>
                  <span className="text-xs text-gray-600 mt-1 inline-block">
                    {pregunta.puntajeSugerido} puntos
                  </span>
                </div>
                <button
                  onClick={() => onEliminarPregunta(categoria.id, pregunta.id)}
                  className="text-red-500 hover:text-red-700 ml-2 flex-shrink-0"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}