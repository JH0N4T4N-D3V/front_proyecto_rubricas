import React, { useState } from "react";
import { Users, GraduationCap, Search, Edit, Ban, CheckCircle } from "lucide-react";
import { docentes, estudiantes } from "../../data/usuariosMock";

export default function TablaUsuarios() {
  const [tipoUsuario, setTipoUsuario] = useState("docentes");
  const [busqueda, setBusqueda] = useState("");

  const usuariosActuales = tipoUsuario === "docentes" ? docentes : estudiantes;

  const usuariosFiltrados = usuariosActuales.filter((usuario) =>
    usuario.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    usuario.email.toLowerCase().includes(busqueda.toLowerCase())
  );

  const handleCambiarEstado = (usuario) => {
    const nuevoEstado = usuario.estado === "Activo" ? "Inactivo" : "Activo";
    console.log(`Cambiando estado de ${usuario.nombre} a ${nuevoEstado}`);
    alert(`✅ Estado cambiado a ${nuevoEstado}`);
  };

  const handleEditar = (usuario) => {
    console.log("Editando usuario:", usuario);
    alert(`Editando: ${usuario.nombre}`);
  };

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">
          👥 Gestión de Usuarios
        </h2>

        {/* Tabs */}
        <div className="flex space-x-2">
          <button
            onClick={() => setTipoUsuario("docentes")}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              tipoUsuario === "docentes"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Docentes</span>
          </button>
          <button
            onClick={() => setTipoUsuario("estudiantes")}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
              tipoUsuario === "estudiantes"
                ? "bg-blue-600 text-white"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Estudiantes</span>
          </button>
        </div>
      </div>

      {/* Buscador */}
      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder={`Buscar ${tipoUsuario}...`}
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Tabla */}
      <div className="overflow-x-auto">
        {tipoUsuario === "docentes" ? (
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr className="text-left text-sm text-gray-600">
                <th className="pb-3 px-4">Nombre</th>
                <th className="pb-3 px-4">Email</th>
                <th className="pb-3 px-4">Especialidad</th>
                <th className="pb-3 px-4">Rúbricas</th>
                <th className="pb-3 px-4">Estado</th>
                <th className="pb-3 px-4">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuariosFiltrados.map((docente) => (
                <tr key={docente.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm font-medium">
                    {docente.nombre}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    {docente.email}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    {docente.especialidad}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    {docente.rubricasCreadas}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`${
                      docente.estado === "Activo"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    } text-xs px-3 py-1 rounded-full`}>
                      {docente.estado}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEditar(docente)}
                        className="text-blue-600 hover:text-blue-800 p-1"
                        title="Editar"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleCambiarEstado(docente)}
                        className={`${
                          docente.estado === "Activo"
                            ? "text-red-600 hover:text-red-800"
                            : "text-green-600 hover:text-green-800"
                        } p-1`}
                        title={docente.estado === "Activo" ? "Desactivar" : "Activar"}
                      >
                        {docente.estado === "Activo" ? (
                          <Ban className="w-4 h-4" />
                        ) : (
                          <CheckCircle className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr className="text-left text-sm text-gray-600">
                <th className="pb-3 px-4">Nombre</th>
                <th className="pb-3 px-4">Código</th>
                <th className="pb-3 px-4">Programa</th>
                <th className="pb-3 px-4">Promedio</th>
                <th className="pb-3 px-4">Estado</th>
                <th className="pb-3 px-4">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuariosFiltrados.map((estudiante) => (
                <tr key={estudiante.id} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 text-sm font-medium">
                    {estudiante.nombre}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    {estudiante.codigo}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-600">
                    {estudiante.programa}
                  </td>
                  <td className="py-3 px-4 text-sm font-semibold text-blue-600">
                    {estudiante.promedio}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`${
                      estudiante.estado === "Activo"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    } text-xs px-3 py-1 rounded-full`}>
                      {estudiante.estado}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleEditar(estudiante)}
                        className="text-blue-600 hover:text-blue-800 p-1"
                        title="Editar"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleCambiarEstado(estudiante)}
                        className={`${
                          estudiante.estado === "Activo"
                            ? "text-red-600 hover:text-red-800"
                            : "text-green-600 hover:text-green-800"
                        } p-1`}
                        title={estudiante.estado === "Activo" ? "Desactivar" : "Activar"}
                      >
                        {estudiante.estado === "Activo" ? (
                          <Ban className="w-4 h-4" />
                        ) : (
                          <CheckCircle className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {usuariosFiltrados.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500">No se encontraron resultados</p>
        </div>
      )}
    </div>
  );
}