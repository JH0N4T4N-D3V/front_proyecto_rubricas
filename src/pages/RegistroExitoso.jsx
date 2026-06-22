import React from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { CheckCircle, ArrowLeft } from "lucide-react";
import logo from "../assets/Ucatolica.png";

export default function RegistroExitoso() {
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email || "tu correo";

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-900 to-blue-700 text-white p-4">
      
      {/* Logo */}
      <div className="text-center mb-6">
        <img 
          src={logo} 
          alt="Logo UCatólica" 
          className="w-45 h-20 mx-auto mb-3" 
        />
      </div>

      {/* Card de éxito */}
      <div className="bg-white text-gray-800 rounded-xl shadow-lg w-full max-w-md p-8">
        {/* Icono de éxito */}
        <div className="flex justify-center mb-6">
          <div className="bg-green-100 rounded-full p-6">
            <CheckCircle className="w-16 h-16 text-green-600" />
          </div>
        </div>

        {/* Mensaje principal */}
        <h2 className="text-2xl font-bold text-center mb-4 text-gray-800">
          ¡Registro Exitoso!
        </h2>
        
        <div className="text-center space-y-4 mb-6">
          <p className="text-gray-700">
            Tu cuenta ha sido creada exitosamente con el correo:
          </p>
          <p className="font-semibold text-blue-600 text-lg">
            {email}
          </p>
        </div>

        {/* Información adicional */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <p className="text-sm text-gray-700 mb-2">
            <strong>📋 Próximos pasos:</strong>
          </p>
          <ol className="text-sm text-gray-700 space-y-2 list-decimal list-inside">
            <li>Tu solicitud está siendo revisada por un administrador</li>
            <li>Se te asignará un rol (Docente o Estudiante)</li>
            <li>Recibirás un correo de confirmación</li>
            <li>Una vez aprobado, podrás iniciar sesión</li>
          </ol>
        </div>

        {/* Nota de tiempo */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
          <p className="text-xs text-gray-700">
            ⏱️ <strong>Tiempo estimado de aprobación:</strong> 24-48 horas hábiles
          </p>
        </div>

        {/* Botón para volver al login */}
        <Link
          to="/"
          className="w-full flex items-center justify-center space-x-2 bg-blue-800 text-white py-3 rounded-lg font-medium hover:bg-blue-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver al Inicio de Sesión</span>
        </Link>
      </div>

      {/* Footer */}
      <p className="text-white text-sm mt-6 opacity-75">
        Universidad Católica de Colombia - Sistema de Gestión de Rúbricas
      </p>
    </div>
  );
}