import React from "react";
import { Star, StarOff } from "lucide-react";

export default function AutoCard({ auto, onClick, canEdit = false, onToggleFavorito }) {
  const { modelo, categoria, serie, imagen, coleccion, favorito } = auto;

  return (
    <div className="relative bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-4 flex flex-col items-center transition hover:scale-105 hover:shadow-xl cursor-pointer"
      onClick={() => onClick(auto)}>
      <img
        src={imagen}
        alt={modelo}
        className="w-48 h-48 object-contain mb-4 rounded-lg"
      />
      <div className="text-center w-full">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          {modelo}
        </h2>
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-1">{categoria}</p>
        <p className="text-xs text-gray-500 dark:text-gray-400">{serie}</p>

        <div className="flex flex-wrap justify-center gap-2 mt-3">
          {coleccion?.nuevo && (
            <span className="new-badge text-xs px-2 py-1 rounded-full">
              New
            </span>
          )}
          {coleccion?.nombre && (
            <span className={`text-xs px-2 py-1 rounded-full collection-color ${coleccion.tipo}`}>
              {coleccion.nombre}
            </span>
          )}
        </div>
      </div>

      {/* Con sesión iniciada la estrella es un botón; para visitantes solo marca los favoritos. */}
      {canEdit ? (
        <button
          className="absolute top-2 right-2 text-yellow-400"
          title={favorito ? "Quitar de favoritos" : "Marcar como favorito"}
          aria-label={favorito ? "Quitar de favoritos" : "Marcar como favorito"}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorito?.(auto);
          }}
        >
          {favorito ? <Star fill="currentColor" /> : <StarOff />}
        </button>
      ) : (
        favorito && (
          <span className="absolute top-2 right-2 text-yellow-400" title="Favorito" aria-label="Favorito">
            <Star fill="currentColor" />
          </span>
        )
      )}
    </div>
  );
}
