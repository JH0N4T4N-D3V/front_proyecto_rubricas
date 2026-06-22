import React from "react";
import { FileText, Award, Calendar } from "lucide-react";

export default function PanelConfiguracion({ config, setConfig }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-lg">
      <h3 className="text-lg font-bold text-gray-800 mb-4">⚙️ Configuración</h3>

      <div className="space-y-4">
        {/* Nombre de la rúbrica */}
        <div>
          <label className="text-sm font-medium text-gray-700 flex items-center mb-2">
            <FileText className="w-4 h-4 mr-2" />
            Nombre de la Rúbrica
          </label>
          <input
            type="text"
            value={config.nombre}
            onChange={(e) => setConfig({ ...config, nombre: e.target.value })}
            placeholder="Ej: Evaluación TG 2025-1"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Tipo de rúbrica */}
        <div>
          <label className="text-sm font-medium text-gray-700 flex items-center mb-2">
            <Award className="w-4 h-4 mr-2" />
            Tipo de Evaluación
          </label>
          <select
            value={config.tipo}
            onChange={(e) => setConfig({ ...config, tipo: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="trabajo-grado">Trabajo de Grado</option>
            <option value="proyecto">Proyecto</option>
            <option value="examen">Examen</option>
            <option value="taller">Taller</option>
            <option value="presentacion">Presentación</option>
          </select>
        </div>

        {/* Peso total */}
        <div>
          <label className="text-sm font-medium text-gray-700 flex items-center mb-2">
            <Calendar className="w-4 h-4 mr-2" />
            Peso Total (puntos)
          </label>
          <input
            type="number"
            value={config.pesoTotal}
            onChange={(e) =>
              setConfig({ ...config, pesoTotal: parseInt(e.target.value) })
            }
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Plantillas sugeridas */}
      <div className="mt-6">
        <h4 className="text-sm font-semibold text-gray-700 mb-3">
          📋 Plantillas Sugeridas
        </h4>
        <div className="space-y-2">
          <button className="w-full text-left px-3 py-2 bg-blue-50 hover:bg-blue-100 rounded-lg text-sm text-blue-700 transition-colors">
            Plantilla Trabajo de Grado
          </button>
          <button className="w-full text-left px-3 py-2 bg-green-50 hover:bg-green-100 rounded-lg text-sm text-green-700 transition-colors">
            Plantilla Proyecto Final
          </button>
          <button className="w-full text-left px-3 py-2 bg-purple-50 hover:bg-purple-100 rounded-lg text-sm text-purple-700 transition-colors">
            Plantilla Exposición Oral
          </button>
        </div>
      </div>
    </div>
  );
}