import React, { useEffect, useState } from "react";
import { supabase } from '../supabaseClient';
import AutoCard from "./AutoCard";
import AutoModal from "./AutoModal";
import AutoCardSkeleton from "./AutoCardSkeleton";

export default function Favoritos() {
    const [autos, setAutos] = useState([]);
    const [autoSelected, setAutoSelected] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadSold();
    }, []);

    const loadSold = async () => {
        setLoading(true);
        const { data, error } = await supabase.from("autos").select("*").eq("sold", true);
        if (error) console.error(error);
        else setAutos(data);
        setLoading(false);
    };

    return (
        <div className="container mx-auto p-4">
            <h2 className="text-2xl font-bold mb-4">Vendidos</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-5 gap-4">
                {loading
                    ? Array.from({ length: 10 }).map((_, i) => <AutoCardSkeleton key={i} />)
                    : autos.map((auto) => (
                        <AutoCard key={auto.codigo} auto={auto} onClick={setAutoSelected} />
                    ))}
            </div>
            <AutoModal auto={autoSelected} onClose={() => setAutoSelected(null)} />
        </div>
    );
}
