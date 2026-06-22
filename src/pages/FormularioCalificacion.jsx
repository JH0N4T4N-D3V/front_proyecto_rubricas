import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import Header from "../components/dashboard/Header";
import { categorias } from "../data/bancoPreguntasMock";

export default function FormularioCalificacion() {
  const navigate = useNavigate();
  const [rubricaData, setRubricaData] = useState(null);
  const [estudiante, setEstudiante] = useState({
    nombreEstudiante: "",
    codigoEstudiante: "",
    tituloTrabajo: "",
    codigoPropuesta: "",
    nombreEvaluador: "Prof. Carlos López",
    nacionalidad: "",
    documentoIdentidad: "",
    fechaEvaluacion: new Date().toISOString().split('T')[0]
  });

  // Estado de calificaciones por pregunta
  const [calificaciones, setCalificaciones] = useState({});
  const [observaciones, setObservaciones] = useState({});

  useEffect(() => {
    // Cargar la rúbrica desde localStorage
    const rubricaGuardada = localStorage.getItem('rubricaActual');
    if (rubricaGuardada) {
      const data = JSON.parse(rubricaGuardada);
      setRubricaData(data);
      
      // Inicializar calificaciones en 0
      const initialCalificaciones = {};
      const initialObservaciones = {};
      Object.values(data.rubrica).flat().forEach(pregunta => {
        initialCalificaciones[pregunta.id] = 0;
        initialObservaciones[pregunta.id] = "";
      });
      setCalificaciones(initialCalificaciones);
      setObservaciones(initialObservaciones);
    } else {
      alert("No hay rúbrica cargada");
      navigate('/dashboard');
    }
  }, [navigate]);

  if (!rubricaData) return null;

  const { rubrica, config } = rubricaData;

  // Calcular nota total
  const notaTotal = Object.values(calificaciones).reduce((sum, nota) => sum + parseFloat(nota || 0), 0);

  // Agrupar preguntas por categoría
  const categoriasPuntaje = categorias.map((cat) => ({
    ...cat,
    preguntas: rubrica[cat.id] || [],
    totalPuntos: (rubrica[cat.id] || []).reduce((sum, p) => sum + p.puntajeSugerido, 0),
  }));

  const handleChangeCalificacion = (preguntaId, valor) => {
    setCalificaciones({
      ...calificaciones,
      [preguntaId]: parseFloat(valor) || 0,
    });
  };

  const handleChangeObservacion = (preguntaId, texto) => {
    setObservaciones({
      ...observaciones,
      [preguntaId]: texto,
    });
  };

  const handleGuardar = () => {
    console.log("Guardando calificación:", {
      estudiante,
      calificaciones,
      observaciones,
      notaTotal,
    });
    alert(`✅ Calificación guardada exitosamente!\nNota Total: ${notaTotal.toFixed(1)}/100`);
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      {/* Breadcrumb */}
      <div className="bg-white border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate("/dashboard")}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Volver al Dashboard</span>
            </button>
            <div className="text-sm text-gray-500">
              Dashboard &gt; <span className="text-gray-800 font-medium">{config.nombre}</span>
            </div>
          </div>

          <button
            onClick={handleGuardar}
            className="flex items-center space-x-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            <Save className="w-5 h-5" />
            <span>Guardar Calificación</span>
          </button>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Formulario de datos del estudiante */}
        <div className="bg-white rounded-lg shadow p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Datos del Estudiante</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700">Título del Trabajo</label>
              <input
                type="text"
                value={estudiante.tituloTrabajo}
                onChange={(e) => setEstudiante({...estudiante, tituloTrabajo: e.target.value})}
                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Código de Propuesta</label>
              <input
                type="text"
                value={estudiante.codigoPropuesta}
                onChange={(e) => setEstudiante({...estudiante, codigoPropuesta: e.target.value})}
                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Nombre del Estudiante</label>
              <input
                type="text"
                value={estudiante.nombreEstudiante}
                onChange={(e) => setEstudiante({...estudiante, nombreEstudiante: e.target.value})}
                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700">Código del Estudiante</label>
              <input
                type="text"
                value={estudiante.codigoEstudiante}
                onChange={(e) => setEstudiante({...estudiante, codigoEstudiante: e.target.value})}
                className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* Nota Total Destacada */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 mb-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm opacity-90">Nota Total Acumulada</p>
              <p className="text-5xl font-bold mt-2">{notaTotal.toFixed(1)}</p>
            </div>
            <div className="text-right">
              <p className="text-sm opacity-90">De un total de</p>
              <p className="text-3xl font-bold">{Object.values(rubrica).flat().reduce((sum, p) => sum + p.puntajeSugerido, 0)}</p>
              <p className="text-sm opacity-90">puntos posibles</p>
            </div>
          </div>
        </div>

        {/* Tabla de Calificación */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Criterios de Evaluación</h2>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse border-2 border-gray-300">
              <thead>
                <tr className="bg-yellow-200">
                  <th className="border border-gray-800 px-3 py-2 text-left font-bold text-sm">
                    CRITERIO
                  </th>
                  <th className="border border-gray-800 px-3 py-2 text-center font-bold text-sm w-24">
                    PUNTAJE MAX
                  </th>
                  <th className="border border-gray-800 px-3 py-2 text-center font-bold text-sm w-32 bg-blue-200">
                    CALIFICACIÓN
                  </th>
                  <th className="border border-gray-800 px-3 py-2 text-center font-bold text-sm bg-blue-200">
                    OBSERVACIONES
                  </th>
                </tr>
              </thead>
              <tbody>
                {categoriasPuntaje.map((categoria, catIndex) => {
                  if (categoria.preguntas.length === 0) return null;

                  const bgColor = 
                    catIndex === 0 ? "bg-yellow-50" :
                    catIndex === 1 ? "bg-green-50" :
                    catIndex === 2 ? "bg-blue-50" : "bg-gray-50";

                  return (
                    <React.Fragment key={categoria.id}>
                      {/* Fila de categoría */}
                      <tr className={`${bgColor} border-t-2 border-gray-400`}>
                        <td
                          className="border border-gray-800 px-3 py-3 font-bold text-sm"
                          colSpan="4"
                        >
                          {catIndex + 1}. {categoria.nombre.toUpperCase()} ({categoria.totalPuntos} pts)
                        </td>
                      </tr>

                      {/* Filas de preguntas */}
                      {categoria.preguntas.map((pregunta) => (
                        <tr key={pregunta.id} className={bgColor}>
                          <td className="border border-gray-800 px-3 py-2 text-sm">
                            {pregunta.pregunta}
                          </td>
                          <td className="border border-gray-800 px-3 py-2 text-center font-semibold">
                            {pregunta.puntajeSugerido}
                          </td>
                          <td className="border border-gray-800 px-3 py-2">
                            <input
                              type="number"
                              min="0"
                              max={pregunta.puntajeSugerido}
                              step="0.5"
                              value={calificaciones[pregunta.id]}
                              onChange={(e) =>
                                handleChangeCalificacion(pregunta.id, e.target.value)
                              }
                              className="w-full px-3 py-2 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 font-bold text-lg"
                            />
                          </td>
                          <td className="border border-gray-800 px-3 py-2">
                            <textarea
                              rows="2"
                              value={observaciones[pregunta.id]}
                              onChange={(e) =>
                                handleChangeObservacion(pregunta.id, e.target.value)
                              }
                              className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                              placeholder="Observaciones..."
                            ></textarea>
                          </td>
                        </tr>
                      ))}
                    </React.Fragment>
                  );
                })}

                {/* Fila de total */}
                <tr className="bg-gray-200 font-bold">
                  <td className="border border-gray-800 px-3 py-4 text-right text-lg" colSpan="2">
                    NOTA TOTAL:
                  </td>
                  <td className="border border-gray-800 px-3 py-4 text-center text-2xl text-blue-600">
                    {notaTotal.toFixed(1)}
                  </td>
                  <td className="border border-gray-800"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}