import React, { useState } from "react";
import { X, FileText, CheckCircle, Eye } from "lucide-react";
import { plantillasPredefinidas } from "../../data/plantillasMock";
import { preguntas } from "../../data/bancoPreguntasMock";

export default function ModalPlantillas({ isOpen, onClose, onSeleccionar }) {
  const [plantillaSeleccionada, setPlantillaSeleccionada] = useState(null);
  const [vistaPrevia, setVistaPrevia] = useState(false);

  if (!isOpen) return null;

  const handleUsarPlantilla = (plantilla) => {
    // Construir la rúbrica a partir de los IDs de preguntas de la plantilla
    const rubricaConstruida = {};
    
    Object.entries(plantilla.preguntas).forEach(([categoriaId, preguntasIds]) => {
      rubricaConstruida[categoriaId] = preguntasIds
        .map(id => preguntas.find(p => p.id === id))
        .filter(Boolean);
    });

    // Configuración de la rúbrica
    const config = {
      nombre: plantilla.nombre,
      tipo: plantilla.tipo,
      pesoTotal: plantilla.totalPuntos,
    };

    onSeleccionar(rubricaConstruida, config);
    onClose();
  };

  const handleVerPreview = (plantilla) => {
    setPlantillaSeleccionada(plantilla);
    setVistaPrevia(true);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-[#003366] text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">📚 Galería de Plantillas</h2>
            <p className="text-sm text-gray-300 mt-1">
              Selecciona una plantilla predefinida para comenzar
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-blue-800 p-2 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Contenido */}
        {!vistaPrevia ? (
          <div className="flex-1 overflow-y-auto p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {plantillasPredefinidas.map((plantilla) => (
                <div
                  key={plantilla.id}
                  className="bg-gradient-to-br from-white to-gray-50 border-2 border-gray-200 rounded-lg p-6 hover:border-blue-400 hover:shadow-lg transition-all"
                >
                  {/* Icono y título */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <span className="text-4xl">{plantilla.icono}</span>
                      <div>
                        <h3 className="text-lg font-bold text-gray-800">
                          {plantilla.nombre}
                        </h3>
                        <p className="text-xs text-gray-600 mt-1">
                          {plantilla.descripcion}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Estadísticas */}
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className="bg-blue-50 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-blue-600">
                        {plantilla.categorias}
                      </p>
                      <p className="text-xs text-gray-600 mt-1">Categorías</p>
                    </div>
                    <div className="bg-green-50 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-green-600">
                        {plantilla.totalPreguntas}
                      </p>
                      <p className="text-xs text-gray-600 mt-1">Preguntas</p>
                    </div>
                    <div className="bg-purple-50 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold text-purple-600">
                        {plantilla.totalPuntos}
                      </p>
                      <p className="text-xs text-gray-600 mt-1">Puntos</p>
                    </div>
                  </div>

                  {/* Botones de acción */}
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleVerPreview(plantilla)}
                      className="flex-1 flex items-center justify-center space-x-2 bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                      <span className="text-sm font-medium">Preview</span>
                    </button>
                    <button
                      onClick={() => handleUsarPlantilla(plantilla)}
                      className="flex-1 flex items-center justify-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <CheckCircle className="w-4 h-4" />
                      <span className="text-sm font-medium">Usar</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          // Vista previa de plantilla
          <div className="flex-1 overflow-y-auto p-6">
            <button
              onClick={() => setVistaPrevia(false)}
              className="mb-4 text-blue-600 hover:text-blue-800 flex items-center space-x-2"
            >
              <span>← Volver a plantillas</span>
            </button>

            <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
              <div className="flex items-center space-x-4 mb-6">
                <span className="text-5xl">{plantillaSeleccionada.icono}</span>
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">
                    {plantillaSeleccionada.nombre}
                  </h3>
                  <p className="text-gray-600 mt-1">
                    {plantillaSeleccionada.descripcion}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-gray-800">
                  Criterios incluidos:
                </h4>
                {Object.entries(plantillaSeleccionada.preguntas).map(
                  ([categoriaId, preguntasIds]) => {
                    const preguntasCategoria = preguntasIds
                      .map(id => preguntas.find(p => p.id === id))
                      .filter(Boolean);

                    return (
                      <div key={categoriaId} className="bg-gray-50 rounded-lg p-4">
                        <h5 className="font-semibold text-gray-700 mb-2 capitalize">
                          {categoriaId.replace("-", " ")} ({preguntasCategoria.length} preguntas)
                        </h5>
                        <ul className="space-y-2">
                          {preguntasCategoria.map((pregunta, index) => (
                            <li
                              key={pregunta.id}
                              className="text-sm text-gray-600 flex items-start"
                            >
                              <span className="text-blue-600 mr-2">•</span>
                              <span>{pregunta.pregunta}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  }
                )}
              </div>

              <button
                onClick={() => handleUsarPlantilla(plantillaSeleccionada)}
                className="w-full mt-6 flex items-center justify-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
              >
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">Usar esta Plantilla</span>
              </button>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="bg-gray-100 px-6 py-4 border-t">
          <p className="text-xs text-gray-600 text-center">
            💡 Consejo: Después de cargar una plantilla, puedes personalizarla
            agregando o quitando preguntas según necesites.
          </p>
        </div>
      </div>
    </div>
  );
}