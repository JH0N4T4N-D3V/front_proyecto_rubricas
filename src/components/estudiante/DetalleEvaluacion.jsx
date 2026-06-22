import React from "react";
import { X, Download, TrendingUp } from "lucide-react";
import { categorias } from "../../data/bancoPreguntasMock";

export default function DetalleEvaluacion({ evaluacion, onClose }) {
  // Datos simulados de la calificación (en producción vendrían de la BD)
  const calificacionDetalle = {
    nombreEstudiante: localStorage.getItem('userName') || 'Juan Pérez',
    codigoEstudiante: localStorage.getItem('userCode') || '2020114001',
    nombreEvaluador: "Prof. Carlos López",
    fechaEvaluacion: "15/Oct/2025",
    
    // Calificaciones por pregunta
    calificaciones: {
      "p1": { nota: 4, observacion: "Excelente resumen, muy conciso y claro." },
      "p2": { nota: 3, observacion: "Cumple con el límite de palabras." },
      "p3": { nota: 3, observacion: "Palabras clave bien identificadas." },
      "p4": { nota: 1, observacion: "Puede mejorar la contextualización." },
      "p5": { nota: 2, observacion: "Buen análisis del impacto." },
      "p6": { nota: 3, observacion: "Contexto adecuado." },
      "p7": { nota: 5, observacion: "Excelentes antecedentes del problema." },
      "p8": { nota: 5, observacion: "Objetivo general muy claro." },
      "p9": { nota: 4, observacion: "Objetivos específicos bien alineados." },
      "p10": { nota: 2, observacion: "Algunos verbos podrían ser más precisos." },
    },
    
    notaFinal: evaluacion.notaNumerica,
  };

  // Obtener preguntas del banco (primeras 10 para el ejemplo)
  const preguntasEvaluadas = [
    { id: "p1", pregunta: "¿El resumen responde: Qué propone hacer? ¿Cómo? ¿Para qué?", puntajeMax: 4, categoria: "resumen" },
    { id: "p2", pregunta: "¿El resumen es conciso y no excede las 250 palabras?", puntajeMax: 3, categoria: "resumen" },
    { id: "p3", pregunta: "¿Incluye palabras clave relevantes al tema?", puntajeMax: 3, categoria: "resumen" },
    { id: "p4", pregunta: "¿Las palabras claves se explican en el contexto económico del Tesauro de la UNESCO?", puntajeMax: 1, categoria: "introduccion" },
    { id: "p5", pregunta: "¿Se establece el posible impacto económico, social, tecnológico, ambiental y cultural de los resultados?", puntajeMax: 2, categoria: "introduccion" },
    { id: "p6", pregunta: "¿Se enmarca adecuadamente dentro de un contexto específico?", puntajeMax: 3, categoria: "introduccion" },
    { id: "p7", pregunta: "¿Contiene una descripción clara de los antecedentes del problema?", puntajeMax: 5, categoria: "introduccion" },
    { id: "p8", pregunta: "¿El objetivo general es claro, medible y alcanzable?", puntajeMax: 5, categoria: "objetivos" },
    { id: "p9", pregunta: "¿Los objetivos específicos están alineados con el objetivo general?", puntajeMax: 4, categoria: "objetivos" },
    { id: "p10", pregunta: "¿Se utilizan verbos en infinitivo correctamente?", puntajeMax: 2, categoria: "objetivos" },
  ];

  // Agrupar por categoría
  const categoriaMap = {
    "resumen": { nombre: "Resumen", icon: "📋" },
    "introduccion": { nombre: "Introducción", icon: "🚀" },
    "objetivos": { nombre: "Objetivos", icon: "🎯" },
  };

  const preguntasPorCategoria = preguntasEvaluadas.reduce((acc, pregunta) => {
    if (!acc[pregunta.categoria]) {
      acc[pregunta.categoria] = [];
    }
    acc[pregunta.categoria].push(pregunta);
    return acc;
  }, {});

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-[#003366] text-white px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold">{evaluacion.nombre}</h2>
            <p className="text-sm text-gray-300 mt-1">{evaluacion.curso} • {evaluacion.fecha}</p>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-blue-800 p-2 rounded-lg transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Contenido */}
        <div className="flex-1 overflow-y-auto p-6 bg-gray-50">
          {/* Información del estudiante y nota */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 mb-6 text-white">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm opacity-90">Estudiante</p>
                <p className="text-2xl font-bold mt-1">{calificacionDetalle.nombreEstudiante}</p>
                <p className="text-sm opacity-90 mt-1">Código: {calificacionDetalle.codigoEstudiante}</p>
              </div>
              <div className="text-right">
                <p className="text-sm opacity-90">Nota Final</p>
                <p className="text-5xl font-bold mt-2">{calificacionDetalle.notaFinal.toFixed(1)}</p>
                <div className="flex items-center justify-end mt-2 space-x-1">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm">/ 5.0</span>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-blue-400">
              <div className="flex justify-between text-sm">
                <span>Evaluador: {calificacionDetalle.nombreEvaluador}</span>
                <span>Fecha: {calificacionDetalle.fechaEvaluacion}</span>
              </div>
            </div>
          </div>

          {/* Tabla de criterios evaluados */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              📊 Detalle de Calificación por Criterios
            </h3>

            <div className="space-y-6">
              {Object.entries(preguntasPorCategoria).map(([categoriaId, preguntas], catIndex) => {
                const categoria = categoriaMap[categoriaId];
                const totalCategoria = preguntas.reduce((sum, p) => 
                  sum + (calificacionDetalle.calificaciones[p.id]?.nota || 0), 0
                );
                const maxCategoria = preguntas.reduce((sum, p) => sum + p.puntajeMax, 0);

                return (
                  <div key={categoriaId} className="border-2 border-gray-200 rounded-lg overflow-hidden">
                    {/* Header de categoría */}
                    <div className="bg-gradient-to-r from-blue-100 to-blue-50 px-4 py-3 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{categoria.icon}</span>
                        <div>
                          <h4 className="font-bold text-gray-800">{categoria.nombre}</h4>
                          <p className="text-xs text-gray-600">
                            {preguntas.length} criterios evaluados
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-blue-600">
                          {totalCategoria.toFixed(1)} / {maxCategoria}
                        </p>
                        <p className="text-xs text-gray-600">puntos obtenidos</p>
                      </div>
                    </div>

                    {/* Preguntas de la categoría */}
                    <div className="divide-y divide-gray-200">
                      {preguntas.map((pregunta, index) => {
                        const calif = calificacionDetalle.calificaciones[pregunta.id];
                        const porcentaje = (calif.nota / pregunta.puntajeMax) * 100;
                        
                        return (
                          <div key={pregunta.id} className="p-4 hover:bg-gray-50">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex-1">
                                <p className="text-sm font-medium text-gray-800 mb-1">
                                  {index + 1}. {pregunta.pregunta}
                                </p>
                              </div>
                              <div className="ml-4 text-right flex-shrink-0">
                                <div className="flex items-center space-x-2">
                                  <span className={`text-lg font-bold ${
                                    porcentaje >= 80 ? 'text-green-600' :
                                    porcentaje >= 60 ? 'text-yellow-600' :
                                    'text-red-600'
                                  }`}>
                                    {calif.nota.toFixed(1)}
                                  </span>
                                  <span className="text-sm text-gray-500">/ {pregunta.puntajeMax}</span>
                                </div>
                              </div>
                            </div>

                            {/* Barra de progreso */}
                            <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                              <div
                                className={`h-2 rounded-full transition-all ${
                                  porcentaje >= 80 ? 'bg-green-500' :
                                  porcentaje >= 60 ? 'bg-yellow-500' :
                                  'bg-red-500'
                                }`}
                                style={{ width: `${porcentaje}%` }}
                              ></div>
                            </div>

                            {/* Observación del docente */}
                            {calif.observacion && (
                              <div className="mt-2 bg-blue-50 border-l-4 border-blue-500 p-3 rounded">
                                <p className="text-xs font-semibold text-blue-900 mb-1">
                                  💬 Observación del docente:
                                </p>
                                <p className="text-sm text-gray-700 italic">
                                  "{calif.observacion}"
                                </p>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-100 px-6 py-4 flex justify-between items-center border-t">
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