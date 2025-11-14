import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock } from "lucide-react";
import logo from "../assets/Ucatolica.png";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    console.log("Intentando login con:", email, password);
    
    // Credenciales Administrador
    if (email.toLowerCase().trim() === "admin@ucatolica.edu.co" && password.trim() === "admin123") {
      console.log("✅ Login Admin exitoso");
      localStorage.setItem('userType', 'admin');
      localStorage.setItem('userName', 'Administrador');
      navigate("/admin");
      return;
    }
    
    // Credenciales Docente
    if (email.toLowerCase().trim() === "docente@ucatolica.edu.co" && password.trim() === "123456") {
      console.log("✅ Login Docente exitoso");
      localStorage.setItem('userType', 'docente');
      localStorage.setItem('userName', 'Prof. Carlos López');
      navigate("/dashboard");
      return;
    } 
    
    // Credenciales Estudiante
    if (email.toLowerCase().trim() === "estudiante@ucatolica.edu.co" && password.trim() === "123456") {
      console.log("✅ Login Estudiante exitoso");
      localStorage.setItem('userType', 'estudiante');
      localStorage.setItem('userName', 'Juan Pérez');
      localStorage.setItem('userCode', '2020114001');
      navigate("/portal-estudiante");
      return;
    }
    
    console.log("❌ Credenciales incorrectas");
    alert("Credenciales incorrectas ❌\nVerifica tu email y contraseña");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-900 to-blue-700 text-white">
      
      <div className="text-center mb-8">
        <img 
          src={logo} 
          alt="Logo UCatólica" 
          className="w-45 h-20 mx-auto mb-3" 
        />
        <h1 className="text-2xl font-bold uppercase">
          Universidad Católica de Colombia
        </h1>
        <p className="text-sm mt-2 opacity-90">
          Sistema de Gestión de Rúbricas de Evaluación
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-white text-gray-800 rounded-xl shadow-lg w-80 p-6"
      >
        <h2 className="text-center text-xl font-semibold mb-4">Iniciar Sesión</h2>

        <div className="mb-4">
          <label className="text-sm font-medium">Correo institucional</label>
          <div className="flex items-center border rounded-lg mt-1 p-2">
            <Mail className="w-4 h-4 mr-2 text-gray-500" />
            <input
              type="email"
              placeholder="correo@ucatolica.edu.co"
              className="flex-1 outline-none text-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="text-sm font-medium">Contraseña</label>
          <div className="flex items-center border rounded-lg mt-1 p-2">
            <Lock className="w-4 h-4 mr-2 text-gray-500" />
            <input
              type="password"
              placeholder="••••••••"
              className="flex-1 outline-none text-sm"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>
        </div>

        <div className="flex items-center justify-between text-sm mb-4">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={remember}
              onChange={() => setRemember(!remember)}
            />
            <span>Recordarme</span>
          </label>
          <a href="#" className="text-blue-600 hover:underline text-xs">
            ¿Olvidaste tu contraseña?
          </a>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-800 text-white py-2 rounded-lg font-medium hover:bg-blue-900 transition-colors"
        >
          Iniciar Sesión
        </button>

        {/* Link a registro */}
        <div className="mt-4 text-center text-sm">
          <span className="text-gray-600">¿No tienes una cuenta? </span>
          <Link to="/registro" className="text-blue-600 hover:underline font-medium">
            Regístrate aquí
          </Link>
        </div>

        <div className="mt-4 p-3 bg-gray-50 rounded-lg text-xs">
          <p className="font-semibold mb-2 text-gray-700">📋 Credenciales de prueba:</p>
          <div className="space-y-1 text-gray-600">
            <p>🔑 <strong>Admin:</strong> admin@ucatolica.edu.co / admin123</p>
            <p>👨‍🏫 <strong>Docente:</strong> correo@ucatolica.edu.co / 123456</p>
            <p>👨‍🎓 <strong>Estudiante:</strong> estudiante@ucatolica.edu.co / 123456</p>
          </div>
        </div>
      </form>
    </div>
  );
}