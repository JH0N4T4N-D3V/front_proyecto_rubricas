import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save, Eye, Play } from "lucide-react";
import { categorias } from "../data/bancoPreguntasMock";
import Header from "../components/dashboard/Header";
import PanelConfiguracion from "../components/rubrica/PanelConfiguracion";
import BancoPreguntas from "../components/rubrica/BancoPreguntas";
import RubricaPreview from "../components/rubrica/RubricaPreview";
import ModalVistaPrevia from "../components/rubrica/ModalVistaPrevia";

export default function CrearRubrica() {
  const navigate = useNavigate();

  const [config, setConfig] = useState({
    nombre: "",
    tipo: "trabajo-grado",
    pesoTotal: 100,
  });

  const [rubrica, setRubrica] = useState(
    categorias.reduce((acc, cat) => ({ ...acc, [cat.id]: [] }), {})
  );

  const [mostrarVistaPrevia, setMostrarVistaPrevia] = useState(false);

  // Cargar plantilla si viene del modal
  useEffect(() => {
    const plantillaGuardada = localStorage.getItem('plantillaSeleccionada');
    if (plantillaGuardada) {
      const { rubrica: rubricaPlantilla, config: configPlantilla } = JSON.parse(plantillaGuardada);
      
      // Completar categorías vacías
      const rubricaCompleta = categorias.reduce((acc, cat) => {
        acc[cat.id] = rubricaPlantilla[cat.id] || [];
        return acc;
      }, {});
      
      setRubrica(rubricaCompleta);
      setConfig(configPlantilla);
      
      // Limpiar localStorage
      localStorage.removeItem('plantillaSeleccionada');
    }
  }, []);

  const agregarPregunta = (pregunta) => {
    setRubrica({
      ...rubrica,
      [pregunta.categoria]: [...rubrica[pregunta.categoria], pregunta],
    });
  };

  const eliminarPregunta = (categoriaId, preguntaId) => {
    setRubrica({
      ...rubrica,
      [categoriaId]: rubrica[categoriaId].filter((p) => p.id !== preguntaId),
    });
  };

  const handleDrop = (e, categoriaId) => {
    e.preventDefault();
    const pregunta = JSON.parse(e.dataTransfer.getData("pregunta"));
    if (pregunta.categoria === categoriaId) {
      agregarPregunta(pregunta);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const guardarRubrica = () => {
    localStorage.setItem('rubricaBorrador', JSON.stringify({ rubrica, config }));
    alert("Rúbrica guardada como borrador ✅");
  };

  const comenzarEvaluacion = () => {
    const totalPreguntas = Object.values(rubrica).reduce(
      (total, preguntas) => total + preguntas.length,
      0
    );

    if (totalPreguntas === 0) {
      alert("⚠️ Debes agregar al menos una pregunta a la rúbrica");
      return;
    }

    if (!config.nombre) {
      alert("⚠️ Debes darle un nombre a la rúbrica");
      return;
    }

    localStorage.setItem('rubricaActual', JSON.stringify({ rubrica, config }));
    navigate('/calificar');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header />

      <div className="bg-white border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate("/dashboard")}
              className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="font-medium">Volver</span>
            </button>
            <div className="text-sm text-gray-500">
              Dashboard &gt; <span className="text-gray-800 font-medium">Crear Rúbrica</span>
            </div>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={guardarRubrica}
              className="flex items-center space-x-2 px-4 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>Guardar Borrador</span>
            </button>
            <button
              onClick={() => setMostrarVistaPrevia(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Eye className="w-4 h-4" />
              <span>Vista Previa</span>
            </button>
            <button
              onClick={comenzarEvaluacion}
              className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Play className="w-4 h-4" />
              <span>Comenzar Evaluación</span>
            </button>
          </div>
        </div>
      </div>

      <div className="px-6 py-6">
        <h1 className="text-3xl font-bold text-gray-800">
          🎯 Construye tu Rúbrica
        </h1>
        <p className="text-gray-600 mt-1">
          Arrastra preguntas del banco o haz clic en + para agregarlas
        </p>
      </div>

      <div className="px-6 pb-6 grid grid-cols-12 gap-6" style={{ height: "calc(100vh - 280px)" }}>
        <div className="col-span-3 overflow-y-auto">
          <PanelConfiguracion config={config} setConfig={setConfig} />
        </div>

        <div className="col-span-5 overflow-hidden">
          <BancoPreguntas 
            onAgregarPregunta={agregarPregunta}
            rubrica={rubrica}
          />
        </div>

        <div
          className="col-span-4 overflow-hidden"
          onDrop={(e) => handleDrop(e, null)}
          onDragOver={handleDragOver}
        >
          <RubricaPreview
            rubrica={rubrica}
            onEliminarPregunta={eliminarPregunta}
          />
        </div>
      </div>

      <ModalVistaPrevia
        isOpen={mostrarVistaPrevia}
        onClose={() => setMostrarVistaPrevia(false)}
        rubrica={rubrica}
        config={config}
      />
    </div>
  );
}