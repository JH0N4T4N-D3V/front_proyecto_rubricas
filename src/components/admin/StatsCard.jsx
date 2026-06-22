import React from "react";

export default function StatsCard({ icon: Icon, numero, texto, color, subTexto }) {
  const colorClasses = {
    azul: "bg-blue-500",
    verde: "bg-green-500",
    naranja: "bg-orange-500",
    morado: "bg-purple-500",
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-gray-600 text-sm font-medium mb-2">{texto}</p>
          <p className="text-4xl font-bold text-gray-800">{numero}</p>
          {subTexto && (
            <p className="text-xs text-gray-500 mt-2">{subTexto}</p>
          )}
        </div>
        <div className={`${colorClasses[color]} p-4 rounded-full`}>
          <Icon className="w-8 h-8 text-white" />
        </div>
      </div>
    </div>
  );
}