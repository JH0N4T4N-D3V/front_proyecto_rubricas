import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Registro from "./pages/Registro";
import RegistroExitoso from "./pages/RegistroExitoso";
import DashboardDocente from "./pages/DashboardDocente";
import CrearRubrica from "./pages/CrearRubrica";
import FormularioCalificacion from "./pages/FormularioCalificacion";
import PortalEstudiante from "./pages/PortalEstudiante";
import DashboardAdmin from "./pages/DashboardAdmin";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/registro-exitoso" element={<RegistroExitoso />} />
        <Route path="/dashboard" element={<DashboardDocente />} />
        <Route path="/crear-rubrica" element={<CrearRubrica />} />
        <Route path="/calificar" element={<FormularioCalificacion />} />
        <Route path="/portal-estudiante" element={<PortalEstudiante />} />
        <Route path="/admin" element={<DashboardAdmin />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}