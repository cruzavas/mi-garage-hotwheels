import React from "react";
import AutoGallery from "./AutoGallery";
import useAutos from "../hooks/useAutos";

const onlyFavorites = (query) => query.eq("favorito", true);
const isFavorite = (auto) => Boolean(auto.favorito);

export default function Favorites() {
    const { autos, loading, error, actionError, clearActionError, reload, toggleFavorito, toggleSold } =
        useAutos(onlyFavorites, isFavorite);

    return (
        <div className="container mx-auto p-4">
            <h2 className="text-2xl font-bold mb-4">⭐ Mis Favoritos</h2>
            <AutoGallery
                autos={autos}
                loading={loading}
                error={error}
                actionError={actionError}
                onDismissActionError={clearActionError}
                onRetry={reload}
                emptyMessage="Todavía no tienes autos favoritos."
                onToggleFavorito={toggleFavorito}
                onToggleSold={toggleSold}
            />
        </div>
    );
}
