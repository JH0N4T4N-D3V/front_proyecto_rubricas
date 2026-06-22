import React from "react";

export default function StatCard({ icon: Icon, numero, texto, color }) {
  const colorClasses = {
    azul: "bg-[#003366] text-white",
    verde: "bg-green-600 text-white",
    azulClaro: "bg-blue-500 text-white",
    naranja: "bg-orange-400 text-white",
  };

  return (
    <div className={`${colorClasses[color]} rounded-lg p-6 shadow-lg`}>
      <div className="flex items-center space-x-4">
        <Icon className="w-10 h-10" />
        <div>
          <p className="text-3xl font-bold">{numero}</p>
          <p className="text-sm mt-1 opacity-90">{texto}</p>
        </div>
      </div>
    </div>
  );
}