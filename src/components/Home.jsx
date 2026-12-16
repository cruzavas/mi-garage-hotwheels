import React, { useState, useEffect } from "react";
import { supabase } from '../supabaseClient';
import AutoCard from "./AutoCard";
import SearchBar from "./SearchBar";
import Filters from "./Filters";
import AutoModal from "./AutoModal";
import AutoCardSkeleton from "./AutoCardSkeleton";
// import AutoForm from "./AutoForm";

export default function Home() {
    const [autos, setAutos] = useState([]);
    const [filter, setFilter] = useState({ categoria: "", nuevo: null, anio: "" });
    const [search, setSearch] = useState("");
    const [autoSelected, setAutoSelected] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadAutos();
    }, []);

    const loadAutos = async () => {
        setLoading(true);
        const { data, error } = await supabase.from("autos").select("*").neq("sold", true);
        if (error) console.error(error);
        else setAutos(data);
        setLoading(false);
    };

    const deleteAuto = async (codigo) => {
        const { error } = await supabase.from("autos").delete().eq("codigo", codigo);
        if (error) console.error(error);
        else loadAutos();
    };

    const filterAutos = () => {
        return autos.filter((auto) => {
            const coincideBusqueda = (auto.modelo ?? "").toLowerCase().includes(search.toLowerCase());
            const coincideCategoria = !filter.categoria || auto.coleccion?.nombre === filter.categoria;
            const coincideNuevo = filter.nuevo === null || auto.coleccion?.nuevo === filter.nuevo;
            const coincideAnio = !filter.anio || auto.anio?.toString() === filter.anio;
            return coincideBusqueda && coincideCategoria && coincideNuevo && coincideAnio;
        });
    };

    return (
        <div className="container mx-auto p-4">
            <div className="flex justify-between items-center mb-4">
                <SearchBar busqueda={search} setBusqueda={setSearch} />
            </div>
            <Filters filtro={filter} setFiltro={setFilter} />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-4 mt-4">
                {loading
                    ? Array.from({ length: 10 }).map((_, i) => <AutoCardSkeleton key={i} />)
                    : filterAutos().map((auto) => (
                        <AutoCard key={auto.codigo} auto={auto} onClick={setAutoSelected} />
                    ))}
            </div>
            <AutoModal auto={autoSelected} onClose={() => setAutoSelected(null)} />
            {/* <div className="mt-8">
                  <AutoForm onNuevoAuto={cargarAutos} />
                </div> */}
        </div>
    );
}