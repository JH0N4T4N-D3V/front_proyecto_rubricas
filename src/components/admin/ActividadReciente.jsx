import React from "react";
import { actividadesRecientes } from "../../data/usuariosMock";

export default function ActividadReciente() {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h2 className="text-xl font-bold text-gray-800 mb-4">
        📈 Actividad Reciente
      </h2>

      <div className="space-y-3">
        {actividadesRecientes.map((actividad) => (
          <div
            key={actividad.id}
            className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <span className="text-2xl flex-shrink-0">{actividad.icono}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-800">
                <span className="font-semibold">{actividad.usuario}</span>{" "}
                {actividad.accion}
              </p>
              <p className="text-xs text-gray-600 mt-1">{actividad.detalle}</p>
              <p className="text-xs text-gray-500 mt-1">{actividad.fecha}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}