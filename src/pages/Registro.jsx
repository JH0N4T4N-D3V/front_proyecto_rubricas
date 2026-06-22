import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, User, FileText, Phone, ArrowLeft } from "lucide-react";
import logo from "../assets/Ucatolica.png";

export default function Registro() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    nombreCompleto: "",
    email: "",
    documento: "",
    telefono: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    // Validar nombre completo
    if (!formData.nombreCompleto.trim()) {
      newErrors.nombreCompleto = "El nombre completo es obligatorio";
    } else if (formData.nombreCompleto.trim().length < 3) {
      newErrors.nombreCompleto = "El nombre debe tener al menos 3 caracteres";
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email) {
      newErrors.email = "El email es obligatorio";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Email inválido";
    }

    // Validar documento
    if (!formData.documento) {
      newErrors.documento = "El documento es obligatorio";
    } else if (formData.documento.length < 6) {
      newErrors.documento = "Documento inválido";
    }

    // Validar teléfono
    if (formData.telefono && formData.telefono.length < 7) {
      newErrors.telefono = "Teléfono inválido";
    }

    // Validar contraseña
    if (!formData.password) {
      newErrors.password = "La contraseña es obligatoria";
    } else if (formData.password.length < 6) {
      newErrors.password = "La contraseña debe tener al menos 6 caracteres";
    }

    // Validar confirmación de contraseña
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Las contraseñas no coinciden";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    // Limpiar error del campo cuando el usuario escribe
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    // Simular registro (aquí irá la llamada a PocketBase)
    setTimeout(() => {
      console.log("Usuario registrado:", formData);

      // Guardar en localStorage temporalmente (para simular)
      const nuevoUsuario = {
        id: `pend${Date.now()}`,
        nombre: formData.nombreCompleto,
        email: formData.email,
        documento: formData.documento,
        telefono: formData.telefono,
        fechaRegistro: new Date().toISOString().split('T')[0],
        estado: "Pendiente",
        rol: "pendiente",
      };

      // Guardar en localStorage
      const usuariosPendientes = JSON.parse(localStorage.getItem('usuariosPendientes') || '[]');
      usuariosPendientes.push(nuevoUsuario);
      localStorage.setItem('usuariosPendientes', JSON.stringify(usuariosPendientes));

      setLoading(false);
      
      // Redirigir a página de éxito
      navigate('/registro-exitoso', { state: { email: formData.email } });
    }, 1500);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-900 to-blue-700 text-white p-4">
      
      {/* Logo y título */}
      <div className="text-center mb-6">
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

      {/* Formulario de registro */}
      <form
        onSubmit={handleSubmit}
        className="bg-white text-gray-800 rounded-xl shadow-lg w-full max-w-md p-6"
      >
        {/* Header del formulario */}
        <div className="mb-6">
          <Link
            to="/"
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 text-sm mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver al inicio de sesión</span>
          </Link>
          <h2 className="text-center text-2xl font-bold">Crear Cuenta</h2>
          <p className="text-center text-sm text-gray-600 mt-1">
            Completa el formulario para registrarte
          </p>
        </div>

        {/* Nombre Completo */}
        <div className="mb-4">
          <label className="text-sm font-medium text-gray-700">
            Nombre Completo <span className="text-red-500">*</span>
          </label>
          <div className="flex items-center border rounded-lg mt-1 p-2">
            <User className="w-4 h-4 mr-2 text-gray-500" />
            <input
              type="text"
              name="nombreCompleto"
              placeholder="Juan Pérez García"
              className="flex-1 outline-none text-sm"
              value={formData.nombreCompleto}
              onChange={handleChange}
            />
          </div>
          {errors.nombreCompleto && (
            <p className="text-red-500 text-xs mt-1">{errors.nombreCompleto}</p>
          )}
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="text-sm font-medium text-gray-700">
            Correo Institucional <span className="text-red-500">*</span>
          </label>
          <div className="flex items-center border rounded-lg mt-1 p-2">
            <Mail className="w-4 h-4 mr-2 text-gray-500" />
            <input
              type="email"
              name="email"
              placeholder="correo@ucatolica.edu.co"
              className="flex-1 outline-none text-sm"
              value={formData.email}
              onChange={handleChange}
            />
          </div>
          {errors.email && (
            <p className="text-red-500 text-xs mt-1">{errors.email}</p>
          )}
        </div>

        {/* Documento */}
        <div className="mb-4">
          <label className="text-sm font-medium text-gray-700">
            Documento de Identidad <span className="text-red-500">*</span>
          </label>
          <div className="flex items-center border rounded-lg mt-1 p-2">
            <FileText className="w-4 h-4 mr-2 text-gray-500" />
            <input
              type="text"
              name="documento"
              placeholder="1234567890"
              className="flex-1 outline-none text-sm"
              value={formData.documento}
              onChange={handleChange}
            />
          </div>
          {errors.documento && (
            <p className="text-red-500 text-xs mt-1">{errors.documento}</p>
          )}
        </div>

        {/* Teléfono */}
        <div className="mb-4">
          <label className="text-sm font-medium text-gray-700">
            Teléfono (Opcional)
          </label>
          <div className="flex items-center border rounded-lg mt-1 p-2">
            <Phone className="w-4 h-4 mr-2 text-gray-500" />
            <input
              type="tel"
              name="telefono"
              placeholder="3001234567"
              className="flex-1 outline-none text-sm"
              value={formData.telefono}
              onChange={handleChange}
            />
          </div>
          {errors.telefono && (
            <p className="text-red-500 text-xs mt-1">{errors.telefono}</p>
          )}
        </div>

        {/* Contraseña */}
        <div className="mb-4">
          <label className="text-sm font-medium text-gray-700">
            Contraseña <span className="text-red-500">*</span>
          </label>
          <div className="flex items-center border rounded-lg mt-1 p-2">
            <Lock className="w-4 h-4 mr-2 text-gray-500" />
            <input
              type="password"
              name="password"
              placeholder="••••••••"
              className="flex-1 outline-none text-sm"
              value={formData.password}
              onChange={handleChange}
            />
          </div>
          {errors.password && (
            <p className="text-red-500 text-xs mt-1">{errors.password}</p>
          )}
        </div>

        {/* Confirmar Contraseña */}
        <div className="mb-6">
          <label className="text-sm font-medium text-gray-700">
            Confirmar Contraseña <span className="text-red-500">*</span>
          </label>
          <div className="flex items-center border rounded-lg mt-1 p-2">
            <Lock className="w-4 h-4 mr-2 text-gray-500" />
            <input
              type="password"
              name="confirmPassword"
              placeholder="••••••••"
              className="flex-1 outline-none text-sm"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
          </div>
          {errors.confirmPassword && (
            <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>
          )}
        </div>

        {/* Botón de registro */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full bg-blue-800 text-white py-3 rounded-lg font-medium hover:bg-blue-900 transition-colors ${
            loading ? "opacity-50 cursor-not-allowed" : ""
          }`}
        >
          {loading ? "Registrando..." : "Crear Cuenta"}
        </button>

        {/* Link a login */}
        <div className="mt-4 text-center text-sm">
          <span className="text-gray-600">¿Ya tienes una cuenta? </span>
          <Link to="/" className="text-blue-600 hover:underline font-medium">
            Inicia Sesión
          </Link>
        </div>

        {/* Nota informativa */}
        <div className="mt-4 p-3 bg-blue-50 rounded-lg text-xs text-gray-700">
          <p className="font-semibold mb-1">ℹ️ Importante:</p>
          <p>
            Tu cuenta quedará pendiente de aprobación. Un administrador revisará 
            tu solicitud y te asignará el rol correspondiente (Docente o Estudiante).
          </p>
        </div>
      </form>
    </div>
  );
}