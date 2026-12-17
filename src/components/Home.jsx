import React, { useMemo, useState } from "react";
import SearchBar from "./SearchBar";
import Filters from "./Filters";
import AutoGallery from "./AutoGallery";
import useAutos from "../hooks/useAutos";

// Definidos fuera del componente para que sean estables entre renders.
const onlyActive = (query) => query.or("sold.is.null,sold.eq.false");
const isActive = (auto) => !auto.sold;

export default function Home() {
    const { autos, loading, error, actionError, clearActionError, reload, toggleFavorito, toggleSold } =
        useAutos(onlyActive, isActive);
    const [filter, setFilter] = useState({ categoria: "", nuevo: null, anio: "" });
    const [search, setSearch] = useState("");

    const filteredAutos = useMemo(() => {
        const term = search.toLowerCase();
        return autos.filter((auto) => {
            const coincideBusqueda = (auto.modelo ?? "").toLowerCase().includes(term);
            const coincideCategoria = !filter.categoria || auto.coleccion?.nombre === filter.categoria;
            const coincideNuevo = filter.nuevo === null || auto.coleccion?.nuevo === filter.nuevo;
            const coincideAnio = !filter.anio || auto.anio?.toString() === filter.anio;
            return coincideBusqueda && coincideCategoria && coincideNuevo && coincideAnio;
        });
    }, [autos, search, filter]);

    return (
        <div className="container mx-auto p-4">
            <div className="flex justify-between items-center mb-4">
                <SearchBar busqueda={search} setBusqueda={setSearch} />
            </div>
            <Filters filtro={filter} setFiltro={setFilter} />
            <AutoGallery
                autos={filteredAutos}
                loading={loading}
                error={error}
                actionError={actionError}
                onDismissActionError={clearActionError}
                onRetry={reload}
                emptyMessage="No hay autos que coincidan con tu búsqueda."
                onToggleFavorito={toggleFavorito}
                onToggleSold={toggleSold}
            />
        </div>
    );
}
