import React, { useState } from "react";
import { Search, Filter } from "lucide-react";
import { categorias, preguntas } from "../../data/bancoPreguntasMock";
import PreguntaCard from "./PreguntaCard";

export default function BancoPreguntas({ onAgregarPregunta, rubrica }) {
  const [busqueda, setBusqueda] = useState("");
  const [categoriaFiltro, setCategoriaFiltro] = useState("todas");

  // Obtener IDs de preguntas ya agregadas a la rúbrica
  const preguntasAgregadas = Object.values(rubrica)
    .flat()
    .map((p) => p.id);

  // Filtrar preguntas que NO están en la rúbrica
  const preguntasDisponibles = preguntas.filter(
    (pregunta) => !preguntasAgregadas.includes(pregunta.id)
  );

  // Aplicar filtros de búsqueda y categoría
  const preguntasFiltradas = preguntasDisponibles.filter((pregunta) => {
    const coincideBusqueda = pregunta.pregunta
      .toLowerCase()
      .includes(busqueda.toLowerCase());
    const coincideCategoria =
      categoriaFiltro === "todas" || pregunta.categoria === categoriaFiltro;
    return coincideBusqueda && coincideCategoria;
  });

  // Contar preguntas disponibles por categoría
  const contarPorCategoria = (categoriaId) => {
    return preguntasDisponibles.filter((p) => p.categoria === categoriaId).length;
  };

  return (
    <div className="bg-gray-50 p-6 rounded-lg h-full overflow-y-auto">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">📦 Banco de Preguntas</h2>
        <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-semibold">
          {preguntasDisponibles.length} disponibles
        </span>
      </div>

      {/* Buscador */}
      <div className="mb-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar pregunta..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Filtros por categoría */}
      <div className="mb-4">
        <div className="flex items-center space-x-2 mb-2">
          <Filter className="w-4 h-4 text-gray-600" />
          <span className="text-sm font-medium text-gray-700">Filtrar por categoría:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setCategoriaFiltro("todas")}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              categoriaFiltro === "todas"
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-100"
            }`}
          >
            Todas ({preguntasDisponibles.length})
          </button>
          {categorias.map((cat) => {
            const count = contarPorCategoria(cat.id);
            if (count === 0) return null; // No mostrar categorías sin preguntas disponibles
            
            return (
              <button
                key={cat.id}
                onClick={() => setCategoriaFiltro(cat.id)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  categoriaFiltro === cat.id
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-100"
                }`}
              >
                {cat.icon} {cat.nombre} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Lista de preguntas por categoría */}
      <div className="space-y-6">
        {categorias
          .filter(
            (cat) =>
              categoriaFiltro === "todas" || cat.id === categoriaFiltro
          )
          .map((categoria) => {
            const preguntasCategoria = preguntasFiltradas.filter(
              (p) => p.categoria === categoria.id
            );

            if (preguntasCategoria.length === 0) return null;

            return (
              <div key={categoria.id}>
                <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center">
                  <span className="mr-2">{categoria.icon}</span>
                  {categoria.nombre} ({preguntasCategoria.length})
                </h3>
                {preguntasCategoria.map((pregunta) => (
                  <PreguntaCard
                    key={pregunta.id}
                    pregunta={pregunta}
                    onAgregar={onAgregarPregunta}
                  />
                ))}
              </div>
            );
          })}
      </div>

      {/* Mensaje cuando no hay preguntas disponibles */}
      {preguntasFiltradas.length === 0 && preguntasDisponibles.length > 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">No se encontraron preguntas con ese criterio</p>
        </div>
      )}

      {/* Mensaje cuando todas las preguntas están agregadas */}
      {preguntasDisponibles.length === 0 && (
        <div className="text-center py-12 bg-green-50 rounded-lg border-2 border-green-200">
          <p className="text-green-700 font-semibold text-lg">🎉 ¡Excelente!</p>
          <p className="text-green-600 text-sm mt-2">
            Has agregado todas las preguntas disponibles a tu rúbrica
          </p>
        </div>
      )}
    </div>
  );
}