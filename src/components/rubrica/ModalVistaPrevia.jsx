import React from "react";
import { useNavigate } from "react-router-dom";
import { X, Download, Printer, Play } from "lucide-react";
import { categorias } from "../../data/bancoPreguntasMock";
import { generarPDFDesdeHTML } from "../../utils/pdfGenerator";

export default function ModalVistaPrevia({ isOpen, onClose, rubrica, config }) {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const totalPuntos = Object.values(rubrica).reduce(
    (total, preguntas) =>
      total + preguntas.reduce((sum, p) => sum + p.puntajeSugerido, 0),
    0
  );

  const categoriasPuntaje = categorias.map((cat) => ({
    ...cat,
    preguntas: rubrica[cat.id] || [],
    totalPuntos: (rubrica[cat.id] || []).reduce(
      (sum, p) => sum + p.puntajeSugerido,
      0
    ),
  }));

  const handleComenzarEvaluacion = () => {
    localStorage.setItem('rubricaActual', JSON.stringify({ rubrica, config }));
    navigate('/calificar');
  };

  const handleExportarPDF = async () => {
    const nombreArchivo = `Rubrica_${config.nombre.replace(/\s+/g, '_')}_${new Date().toLocaleDateString('es-CO').replace(/\//g, '-')}.pdf`;
    
    const exito = await generarPDFDesdeHTML('rubrica-preview-content', nombreArchivo, 'landscape');
    
    if (exito) {
      alert('✅ PDF generado exitosamente');
    } else {
      alert('❌ Error al generar el PDF');
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-7xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header del Modal */}
        <div className="bg-[#003366] text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">Vista Previa de Rúbrica</h2>
            <p className="text-sm text-gray-300 mt-1">
              {config.nombre || "Sin nombre"} - {config.tipo}
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => window.print()}
              className="flex items-center space-x-2 bg-white text-[#003366] px-4 py-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span className="text-sm font-medium">Imprimir</span>
            </button>
            <button
              onClick={handleExportarPDF}
              className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              <Download className="w-4 h-4" />
              <span className="text-sm font-medium">Exportar PDF</span>
            </button>
            <button
              onClick={onClose}
              className="text-white hover:bg-blue-800 p-2 rounded-lg transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Contenido del Modal - Con ID para capturar */}
        <div id="rubrica-preview-content" className="flex-1 overflow-y-auto p-6 bg-gray-50">
          {/* Encabezado de la Rúbrica */}
          <div className="bg-white border-2 border-gray-300 mb-6">
            <table className="w-full">
              <tbody>
                <tr>
                  <td className="border border-gray-300 bg-blue-100 px-4 py-2 font-semibold w-1/3">
                    Título del Trabajo de Grado
                  </td>
                  <td className="border border-gray-300 px-4 py-2" colSpan="2"></td>
                  <td className="border border-gray-300 bg-blue-100 px-4 py-2 font-semibold">
                    Código de la Propuesta:
                  </td>
                  <td className="border border-gray-300 px-4 py-2"></td>
                </tr>
                <tr>
                  <td className="border border-gray-300 bg-blue-100 px-4 py-2 font-semibold">
                    Nombre del Estudiante
                  </td>
                  <td className="border border-gray-300 px-4 py-2" colSpan="2"></td>
                  <td className="border border-gray-300 bg-blue-100 px-4 py-2 font-semibold">
                    Código
                  </td>
                  <td className="border border-gray-300 px-4 py-2"></td>
                </tr>
                <tr>
                  <td className="border border-gray-300 bg-blue-100 px-4 py-2 font-semibold">
                    Nombre del Evaluador
                  </td>
                  <td className="border border-gray-300 px-4 py-2">Nacionalidad</td>
                  <td className="border border-gray-300 px-4 py-2"></td>
                  <td className="border border-gray-300 bg-blue-100 px-4 py-2 font-semibold">
                    Código de la Propuesta:
                  </td>
                  <td className="border border-gray-300 px-4 py-2"></td>
                </tr>
                <tr>
                  <td className="border border-gray-300 bg-blue-100 px-4 py-2 font-semibold">
                    Documento de Identidad
                  </td>
                  <td className="border border-gray-300 px-4 py-2">Fecha de Evaluación</td>
                  <td className="border border-gray-300 px-4 py-2"></td>
                  <td className="border border-gray-300 bg-gray-200 px-4 py-2 font-semibold">
                    Nota final
                  </td>
                  <td className="border border-gray-300 px-4 py-2 font-bold text-lg">
                    5400x
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Tabla Principal de Criterios */}
          <div className="bg-white border-2 border-gray-300">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-yellow-200">
                  <th
                    className="border border-gray-800 px-3 py-2 text-left font-bold text-sm"
                    rowSpan="2"
                  >
                    CRITERIOS DE EVALUACIÓN CALIDAD DEL PROYECTO
                  </th>
                  <th
                    className="border border-gray-800 px-3 py-2 text-center font-bold text-sm"
                    colSpan="3"
                  >
                    TABLA DE PUNTUACIÓN
                  </th>
                  <th
                    className="border border-gray-800 px-3 py-2 text-center font-bold text-sm bg-blue-300"
                    colSpan="2"
                  >
                    TABLA DE PUNTUACIÓN
                  </th>
                  <th className="border border-gray-800 px-3 py-2 text-center font-bold text-sm">
                    Puntaje
                  </th>
                </tr>
                <tr className="bg-yellow-200">
                  <th className="border border-gray-800 px-3 py-2 text-center font-bold text-xs">
                    Regular
                  </th>
                  <th className="border border-gray-800 px-3 py-2 text-center font-bold text-xs">
                    Estándar
                  </th>
                  <th className="border border-gray-800 px-3 py-2 text-center font-bold text-xs">
                    Sobresaliente
                  </th>
                  <th className="border border-gray-800 px-3 py-2 text-center font-bold text-xs bg-blue-300">
                    Calificación, cada numeral de 0 a 5
                  </th>
                  <th className="border border-gray-800 px-3 py-2 text-center font-bold text-xs bg-blue-300">
                    Observaciones
                  </th>
                  <th className="border border-gray-800 px-3 py-2 text-center font-bold text-xs">
                    Porcentaje de cada numeral
                  </th>
                </tr>
              </thead>
              <tbody>
                {categoriasPuntaje.map((categoria, catIndex) => {
                  if (categoria.preguntas.length === 0) return null;

                  const bgColor = 
                    catIndex === 0 ? "bg-yellow-100" :
                    catIndex === 1 ? "bg-green-100" :
                    catIndex === 2 ? "bg-blue-100" : "bg-gray-50";

                  const porcentajeCategoria = ((categoria.totalPuntos / totalPuntos) * 100).toFixed(0);

                  return (
                    <React.Fragment key={categoria.id}>
                      <tr className={bgColor}>
                        <td
                          className="border border-gray-800 px-3 py-3 font-bold text-sm"
                          colSpan="7"
                        >
                          {catIndex + 1}. {categoria.nombre.toUpperCase()}
                          <span className="float-right">{categoria.totalPuntos}</span>
                        </td>
                      </tr>

                      {categoria.preguntas.map((pregunta, pregIndex) => {
                        const porcentajePregunta = ((pregunta.puntajeSugerido / totalPuntos) * 100).toFixed(0);
                        
                        return (
                          <tr key={pregunta.id} className={bgColor}>
                            <td className="border border-gray-800 px-3 py-2 text-sm align-top">
                              {pregunta.pregunta}
                            </td>
                            <td className="border border-gray-800 px-3 py-2 text-xs align-top">
                              <strong>0 puntos.</strong>
                              <br />
                              No cumple con el criterio establecido.
                            </td>
                            <td className="border border-gray-800 px-3 py-2 text-xs align-top">
                              <strong>1-3 puntos.</strong>
                              <br />
                              Cumple parcialmente con el criterio.
                            </td>
                            <td className="border border-gray-800 px-3 py-2 text-xs align-top">
                              <strong>4-5 puntos.</strong>
                              <br />
                              Cumple completamente con el criterio de manera excelente.
                            </td>
                            <td className="border border-gray-800 px-3 py-2 text-center align-middle">
                              {pregunta.puntajeSugerido}
                            </td>
                            <td className="border border-gray-800 px-3 py-2 text-xs align-top"></td>
                            <td className="border border-gray-800 px-3 py-2 text-center align-middle">
                              {porcentajePregunta}%
                            </td>
                          </tr>
                        );
                      })}
                    </React.Fragment>
                  );
                })}

                <tr className="bg-gray-300 font-bold">
                  <td className="border border-gray-800 px-3 py-3 text-right" colSpan="6">
                    TOTAL RÚBRICA:
                  </td>
                  <td className="border border-gray-800 px-3 py-3 text-center text-lg">
                    {totalPuntos}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {totalPuntos !== 100 && (
            <div className="mt-4 bg-yellow-100 border-l-4 border-yellow-500 p-4">
              <p className="text-yellow-800 font-semibold">
                ⚠️ Advertencia: La rúbrica suma {totalPuntos} puntos. Se recomienda que sume exactamente 100 puntos.
              </p>
            </div>
          )}
        </div>

        {/* Footer del Modal */}
        <div className="bg-gray-100 px-6 py-4 flex justify-end space-x-3 border-t">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors font-medium"
          >
            Cerrar
          </button>
          <button
            onClick={handleComenzarEvaluacion}
            className="flex items-center space-x-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            <Play className="w-5 h-5" />
            <span>Comenzar Evaluación</span>
          </button>
        </div>
      </div>
    </div>
  );
}