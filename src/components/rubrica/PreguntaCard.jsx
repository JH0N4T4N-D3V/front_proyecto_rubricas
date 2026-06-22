import React from "react";
import { GripVertical, Plus } from "lucide-react";

export default function PreguntaCard({ pregunta, onAgregar, isDragging }) {
  const handleDragStart = (e) => {
    e.dataTransfer.setData("pregunta", JSON.stringify(pregunta));
    e.dataTransfer.effectAllowed = "copy";
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      className={`bg-white border-2 border-gray-200 rounded-lg p-4 mb-3 cursor-move hover:border-blue-400 hover:shadow-md transition-all ${
        isDragging ? "opacity-50" : ""
      }`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-2 flex-1">
          <GripVertical className="w-5 h-5 text-gray-400 mt-1 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm text-gray-800 font-medium">{pregunta.pregunta}</p>
            <div className="mt-2 flex items-center space-x-2">
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                {pregunta.puntajeSugerido} pts
              </span>
            </div>
          </div>
        </div>
        <button
          onClick={() => onAgregar(pregunta)}
          className="bg-green-500 text-white p-2 rounded-lg hover:bg-green-600 transition-colors flex-shrink-0 ml-2"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}