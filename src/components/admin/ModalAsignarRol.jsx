import React, { useState } from "react";
import { X, UserCheck } from "lucide-react";

export default function ModalAsignarRol({ usuario, onClose, onAsignar }) {
  const [rol, setRol] = useState("");
  const [datosAdicionales, setDatosAdicionales] = useState({
    especialidad: "",
    codigo: "",
    programa: "",
    semestre: "",
  });

  const handleAsignar = () => {
    if (!rol) {
      alert("⚠️ Debes seleccionar un rol");
      return;
    }

    if (rol === "docente" && !datosAdicionales.especialidad) {
      alert("⚠️ Debes ingresar la especialidad del docente");
      return;
    }

    if (rol === "estudiante" && (!datosAdicionales.codigo || !datosAdicionales.programa)) {
      alert("⚠️ Debes completar los datos del estudiante");
      return;
    }

    onAsignar(usuario.id, rol, datosAdicionales);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl">
        {/* Header */}
        <div className="bg-[#003366] text-white px-6 py-4 flex items-center justify-between rounded-t-lg">
          <div className="flex items-center space-x-3">
            <UserCheck className="w-6 h-6" />
            <h2 className="text-xl font-bold">Asignar Rol a Usuario</h2>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-blue-800 p-2 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Contenido */}
        <div className="p-6">
          {/* Información del usuario */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-gray-800 mb-2">Información del Usuario</h3>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <span className="text-gray-600">Nombre:</span>
                <p className="font-medium">{usuario.nombre}</p>
              </div>
              <div>
                <span className="text-gray-600">Email:</span>
                <p className="font-medium">{usuario.email}</p>
              </div>
              <div>
                <span className="text-gray-600">Documento:</span>
                <p className="font-medium">{usuario.documento}</p>
              </div>
              <div>
                <span className="text-gray-600">Fecha de Registro:</span>
                <p className="font-medium">{usuario.fechaRegistro}</p>
              </div>
            </div>
          </div>

          {/* Selección de rol */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Selecciona el rol del usuario:
            </label>
            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setRol("docente")}
                className={`p-4 border-2 rounded-lg transition-all ${
                  rol === "docente"
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-300 hover:border-blue-400"
                }`}
              >
                <div className="text-center">
                  <span className="text-4xl mb-2 block">👨‍🏫</span>
                  <p className="font-semibold text-gray-800">Docente</p>
                  <p className="text-xs text-gray-600 mt-1">
                    Puede crear y gestionar rúbricas
                  </p>
                </div>
              </button>

              <button
                onClick={() => setRol("estudiante")}
                className={`p-4 border-2 rounded-lg transition-all ${
                  rol === "estudiante"
                    ? "border-blue-600 bg-blue-50"
                    : "border-gray-300 hover:border-blue-400"
                }`}
              >
                <div className="text-center">
                  <span className="text-4xl mb-2 block">👨‍🎓</span>
                  <p className="font-semibold text-gray-800">Estudiante</p>
                  <p className="text-xs text-gray-600 mt-1">
                    Puede consultar sus evaluaciones
                  </p>
                </div>
              </button>
            </div>
          </div>

          {/* Campos adicionales según el rol */}
          {rol === "docente" && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-gray-800 mb-3">
                Datos del Docente
              </h4>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Especialidad *
                </label>
                <input
                  type="text"
                  placeholder="Ej: Ingeniería de Software"
                  value={datosAdicionales.especialidad}
                  onChange={(e) =>
                    setDatosAdicionales({
                      ...datosAdicionales,
                      especialidad: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          )}

          {rol === "estudiante" && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-gray-800 mb-3">
                Datos del Estudiante
              </h4>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Código Estudiantil *
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: 2020114001"
                    value={datosAdicionales.codigo}
                    onChange={(e) =>
                      setDatosAdicionales({
                        ...datosAdicionales,
                        codigo: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Programa *
                  </label>
                  <input
                    type="text"
                    placeholder="Ej: Ingeniería de Sistemas"
                    value={datosAdicionales.programa}
                    onChange={(e) =>
                      setDatosAdicionales({
                        ...datosAdicionales,
                        programa: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Semestre
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    placeholder="Ej: 8"
                    value={datosAdicionales.semestre}
                    onChange={(e) =>
                      setDatosAdicionales({
                        ...datosAdicionales,
                        semestre: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-gray-100 px-6 py-4 flex justify-end space-x-3 border-t rounded-b-lg">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors font-medium"
          >
            Cancelar
          </button>
          <button
            onClick={handleAsignar}
            className="flex items-center space-x-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            <UserCheck className="w-4 h-4" />
            <span>Asignar Rol</span>
          </button>
        </div>
      </div>
    </div>
  );
}