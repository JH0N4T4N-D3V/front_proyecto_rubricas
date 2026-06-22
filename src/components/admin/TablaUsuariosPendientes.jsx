import React, { useState } from "react";
import { UserPlus, Clock } from "lucide-react";
import { usuariosPendientes } from "../../data/usuariosMock";
import ModalAsignarRol from "./ModalAsignarRol";

export default function TablaUsuariosPendientes() {
  const [usuarios, setUsuarios] = useState(usuariosPendientes);
  const [usuarioSeleccionado, setUsuarioSeleccionado] = useState(null);
  const [mostrarModal, setMostrarModal] = useState(false);

  const handleAsignarRol = (usuarioId, rol, datosAdicionales) => {
    console.log("Asignando rol:", {
      usuarioId,
      rol,
      datosAdicionales,
    });

    // Filtrar el usuario de la lista de pendientes
    setUsuarios(usuarios.filter((u) => u.id !== usuarioId));

    alert(`✅ Rol de ${rol} asignado exitosamente`);
  };

  const handleAbrirModal = (usuario) => {
    setUsuarioSeleccionado(usuario);
    setMostrarModal(true);
  };

  return (
    <>
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">
            ⏳ Usuarios Pendientes de Asignación
          </h2>
          <span className="bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm font-semibold">
            {usuarios.length} pendientes
          </span>
        </div>

        {usuarios.length === 0 ? (
          <div className="text-center py-8">
            <Clock className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-500">No hay usuarios pendientes de asignación</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr className="text-left text-sm text-gray-600">
                  <th className="pb-3 px-4">Nombre</th>
                  <th className="pb-3 px-4">Email</th>
                  <th className="pb-3 px-4">Documento</th>
                  <th className="pb-3 px-4">Fecha Registro</th>
                  <th className="pb-3 px-4">Estado</th>
                  <th className="pb-3 px-4">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {usuarios.map((usuario) => (
                  <tr key={usuario.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4 text-sm font-medium">
                      {usuario.nombre}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {usuario.email}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {usuario.documento}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {usuario.fechaRegistro}
                    </td>
                    <td className="py-3 px-4">
                      <span className="bg-orange-100 text-orange-700 text-xs px-3 py-1 rounded-full">
                        {usuario.estado}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => handleAbrirModal(usuario)}
                        className="flex items-center space-x-1 bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition-colors text-xs"
                      >
                        <UserPlus className="w-3 h-3" />
                        <span>Asignar Rol</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {mostrarModal && (
        <ModalAsignarRol
          usuario={usuarioSeleccionado}
          onClose={() => setMostrarModal(false)}
          onAsignar={handleAsignarRol}
        />
      )}
    </>
  );
}