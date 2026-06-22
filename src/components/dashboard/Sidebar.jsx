import React from "react";
import {
  Home,
  LayoutDashboard,
  FileText,
  Users,
  ClipboardCheck,
  Award,
  BarChart3,
  HelpCircle,
  Settings,
} from "lucide-react";

export default function Sidebar() {
  const menuItems = [
    { icon: Home, label: "Inicio", active: false },
    { icon: LayoutDashboard, label: "Dashboard", active: true },
    { icon: FileText, label: "Rúbricas", active: false },
    { icon: Users, label: "Grupos", active: false },
    { icon: ClipboardCheck, label: "Evaluaciones", active: false },
    { icon: Award, label: "Calificaciones", active: false },
    { icon: BarChart3, label: "Reportes", active: false },
    { icon: HelpCircle, label: "Banco de Preguntas", active: false },
    { icon: Settings, label: "Configuración", active: false },
  ];

  return (
    <aside className="bg-[#003366] text-white w-64 min-h-screen p-4">
      <nav className="space-y-2">
        {menuItems.map((item, index) => (
          <button
            key={index}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
              item.active
                ? "bg-blue-700 text-white font-semibold"
                : "hover:bg-blue-800 text-gray-300"
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span className="text-sm">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
}