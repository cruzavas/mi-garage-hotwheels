import React from "react";
import AutoGallery from "./AutoGallery";
import useAutos from "../hooks/useAutos";

const onlySold = (query) => query.eq("sold", true);
const isSold = (auto) => Boolean(auto.sold);

export default function Sold() {
    const { autos, loading, error, actionError, clearActionError, reload, toggleFavorito, toggleSold } =
        useAutos(onlySold, isSold);

    return (
        <div className="container mx-auto p-4">
            <h2 className="text-2xl font-bold mb-4">Vendidos</h2>
            <AutoGallery
                autos={autos}
                loading={loading}
                error={error}
                actionError={actionError}
                onDismissActionError={clearActionError}
                onRetry={reload}
                emptyMessage="Aún no has marcado autos como vendidos."
                onToggleFavorito={toggleFavorito}
                onToggleSold={toggleSold}
            />
        </div>
    );
}
