import React, { useState } from "react";
import AutoCard from "./AutoCard";
import AutoModal from "./AutoModal";
import AutoCardSkeleton from "./AutoCardSkeleton";
import { useAuth } from "../context/AuthContext";
import { autoKey } from "../hooks/useAutos";

export default function AutoGallery({
  autos,
  loading,
  error,
  actionError,
  onDismissActionError,
  onRetry,
  emptyMessage = "No hay autos para mostrar.",
  onToggleFavorito,
  onToggleSold,
}) {
  const { user } = useAuth();
  const canEdit = Boolean(user);
  const [selectedKey, setSelectedKey] = useState(null);

  // El modal se deriva de la lista: si el auto sale de ella (p. ej. se vende), se cierra solo.
  const selected =
    selectedKey === null ? null : autos.find((a) => autoKey(a) === selectedKey) ?? null;

  if (error) {
    return (
      <div role="alert" className="mt-4 rounded-lg border border-red-300 bg-red-50 dark:bg-red-950 dark:border-red-800 p-4 text-red-800 dark:text-red-200">
        <p>{error}</p>
        <button
          onClick={onRetry}
          className="mt-3 px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700"
        >
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <>
      {actionError && (
        <div role="alert" className="mt-4 flex items-center justify-between gap-4 rounded-lg border border-yellow-300 bg-yellow-50 dark:bg-yellow-950 dark:border-yellow-800 p-3 text-yellow-900 dark:text-yellow-100">
          <span>{actionError}</span>
          <button onClick={onDismissActionError} aria-label="Cerrar aviso">✕</button>
        </div>
      )}

      {!loading && autos.length === 0 ? (
        <p className="mt-8 text-center text-gray-500 dark:text-gray-400">{emptyMessage}</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-4 mt-4">
          {loading
            ? Array.from({ length: 10 }).map((_, i) => <AutoCardSkeleton key={i} />)
            : autos.map((auto) => (
                <AutoCard
                  key={autoKey(auto)}
                  auto={auto}
                  onClick={(a) => setSelectedKey(autoKey(a))}
                  canEdit={canEdit}
                  onToggleFavorito={onToggleFavorito}
                />
              ))}
        </div>
      )}

      <AutoModal
        auto={selected}
        onClose={() => setSelectedKey(null)}
        canEdit={canEdit}
        onToggleFavorito={onToggleFavorito}
        onToggleSold={onToggleSold}
      />
    </>
  );
}
