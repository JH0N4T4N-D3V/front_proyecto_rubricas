import React from "react";
import { X, Download, Printer } from "lucide-react";

export default function DetalleRubricaEstudiante({ evaluacion, onClose }) {
  const nombreEstudiante = localStorage.getItem('userName') || 'Juan Pérez';
  const codigoEstudiante = localStorage.getItem('userCode') || '2020114001';

  // Datos simulados de la calificación (en producción vendrían de la BD)
  const rubricaCalificada = {
    nombreEvaluador: "Prof. Carlos López",
    fechaEvaluacion: "15/Oct/2025",
    tituloTrabajo: "Sistema de Gestión de Rúbricas Académicas",
    codigoPropuesta: "TG-2025-001",
    
    categorias: [
      {
        id: 1,
        nombre: "FORMULACIÓN DEL PROYECTO",
        color: "bg-yellow-100",
        totalPuntos: 21,
        criterios: [
          {
            pregunta: "El resumen responde a: ¿Qué se hizo?, ¿Por qué se hizo?, ¿Qué problema resolvió? ¿Cómo se resolvió? y ¿Qué se obtuvo?",
            puntajeMax: 4,
            calificacion: 4,
            porcentaje: "3%",
            observacion: "Excelente resumen, muy completo y claro.",
          },
          {
            pregunta: "Planteamiento del problema. Identifica, cuantifica y caracteriza el problema que da origen a la investigación",
            puntajeMax: 4,
            calificacion: 3,
            porcentaje: "3%",
            observacion: "Buen planteamiento, puede profundizar más en la cuantificación.",
          },
          {
            pregunta: "¿La pregunta está formulada claramente como respuesta al problema del proyecto de investigación formulado en el contexto institucional?",
            puntajeMax: 3,
            calificacion: 3,
            porcentaje: "3%",
            observacion: "Pregunta bien formulada.",
          },
        ],
      },
      {
        id: 2,
        nombre: "DESARROLLO DEL PROYECTO",
        color: "bg-green-100",
        totalPuntos: 20,
        criterios: [
          {
            pregunta: "Los resultados presentados evidencian el cumplimiento de los objetivos",
            puntajeMax: 5,
            calificacion: 4,
            porcentaje: "5%",
            observacion: "Buenos resultados, algunos objetivos podrían estar mejor evidenciados.",
          },
          {
            pregunta: "El aplicativo, plataforma, api, experimento computacional, metaanálisis, proyecto de TI, entre otros, evidencia el uso de técnicas, algoritmos, herramientas o metodologías",
            puntajeMax: 3,
            calificacion: 3,
            porcentaje: "10%",
            observacion: "Buen uso de las herramientas técnicas.",
          },
        ],
      },
      {
        id: 3,
        nombre: "EL DOCUMENTO",
        color: "bg-blue-100",
        totalPuntos: 13,
        criterios: [
          {
            pregunta: "¿El documento se encuentra bien redactado, con un correcto uso de la puntuación y ortografía?",
            puntajeMax: 3,
            calificacion: 3,
            porcentaje: "5%",
            observacion: "Excelente redacción.",
          },
          {
            pregunta: "¿El documento tiene la estructura y cumple con la normatividad bajo la norma NTC 1486?",
            puntajeMax: 2,
            calificacion: 2,
            porcentaje: "5%",
            observacion: "Cumple con la norma.",
          },
        ],
      },
    ],
    
    notaFinal: evaluacion.notaNumerica * 20,
  };

  const calcularTotalObtenido = () => {
    return rubricaCalificada.categorias.reduce((total, cat) => 
      total + cat.criterios.reduce((sum, crit) => sum + crit.calificacion, 0), 0
    );
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-7xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-[#003366] text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">Rúbrica de Evaluación</h2>
            <p className="text-sm text-gray-300 mt-1">
              {evaluacion.nombre} • {evaluacion.curso}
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
              onClick={onClose}
              className="text-white hover:bg-blue-800 p-2 rounded-lg transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Contenido */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
          {/* Encabezado de información */}
          <div className="bg-white border-2 border-gray-300 mb-6">
            <table className="w-full">
              <tbody>
                <tr>
                  <td className="border border-gray-300 bg-blue-100 px-4 py-2 font-semibold w-1/3">
                    Título del Trabajo de Grado
                  </td>
                  <td className="border border-gray-300 px-4 py-2" colSpan="2">
                    {rubricaCalificada.tituloTrabajo}
                  </td>
                  <td className="border border-gray-300 bg-blue-100 px-4 py-2 font-semibold">
                    Código de la Propuesta:
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {rubricaCalificada.codigoPropuesta}
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 bg-blue-100 px-4 py-2 font-semibold">
                    Nombre del Estudiante
                  </td>
                  <td className="border border-gray-300 px-4 py-2" colSpan="2">
                    {nombreEstudiante}
                  </td>
                  <td className="border border-gray-300 bg-blue-100 px-4 py-2 font-semibold">
                    Código
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {codigoEstudiante}
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 bg-blue-100 px-4 py-2 font-semibold">
                    Nombre del Evaluador
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {rubricaCalificada.nombreEvaluador}
                  </td>
                  <td className="border border-gray-300 px-4 py-2"></td>
                  <td className="border border-gray-300 bg-blue-100 px-4 py-2 font-semibold">
                    Fecha de Evaluación
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {rubricaCalificada.fechaEvaluacion}
                  </td>
                </tr>
                <tr>
                  <td className="border border-gray-300 bg-blue-100 px-4 py-2 font-semibold" colSpan="3">
                    Documento de Identidad
                  </td>
                  <td className="border border-gray-300 bg-gray-200 px-4 py-2 font-semibold">
                    Nota final
                  </td>
                  <td className="border border-gray-300 px-4 py-2 font-bold text-lg text-green-600">
                    {rubricaCalificada.notaFinal}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Tabla de criterios */}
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
                {rubricaCalificada.categorias.map((categoria) => (
                  <React.Fragment key={categoria.id}>
                    {/* Fila de título de categoría */}
                    <tr className={categoria.color}>
                      <td
                        className="border border-gray-800 px-3 py-3 font-bold text-sm"
                        colSpan="7"
                      >
                        {categoria.id}. {categoria.nombre}
                        <span className="float-right">{categoria.totalPuntos}</span>
                      </td>
                    </tr>

                    {/* Filas de criterios */}
                    {categoria.criterios.map((criterio, index) => (
                      <tr key={index} className={categoria.color}>
                        <td className="border border-gray-800 px-3 py-2 text-sm align-top">
                          {criterio.pregunta}
                        </td>
                        {/* Regular */}
                        <td className="border border-gray-800 px-3 py-2 text-xs align-top">
                          <strong>0 puntos.</strong>
                          <br />
                          No cumple con el criterio establecido.
                        </td>
                        {/* Estándar */}
                        <td className="border border-gray-800 px-3 py-2 text-xs align-top">
                          <strong>1-3 puntos.</strong>
                          <br />
                          Cumple parcialmente con el criterio.
                        </td>
                        {/* Sobresaliente */}
                        <td className="border border-gray-800 px-3 py-2 text-xs align-top">
                          <strong>4-5 puntos.</strong>
                          <br />
                          Cumple completamente con el criterio de manera excelente.
                        </td>
                        {/* Calificación obtenida */}
                        <td className="border border-gray-800 px-3 py-2 text-center align-middle">
                          <span className="text-2xl font-bold text-blue-600">
                            {criterio.calificacion}
                          </span>
                        </td>
                        {/* Observaciones */}
                        <td className="border border-gray-800 px-3 py-2 text-xs align-top">
                          {criterio.observacion}
                        </td>
                        {/* Porcentaje */}
                        <td className="border border-gray-800 px-3 py-2 text-center align-middle">
                          {criterio.porcentaje}
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}

                {/* Fila de total */}
                <tr className="bg-gray-300 font-bold">
                  <td className="border border-gray-800 px-3 py-3 text-right" colSpan="6">
                    TOTAL RÚBRICA:
                  </td>
                  <td className="border border-gray-800 px-3 py-3 text-center text-lg">
                    {calcularTotalObtenido()}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-100 px-6 py-4 flex justify-end space-x-3 border-t">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors font-medium"
          >
            Cerrar
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center space-x-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            <Download className="w-4 h-4" />
            <span>Descargar PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}