import React, { useMemo } from "react";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import useAutos, { onlyActive, isActive } from "../hooks/useAutos";

const colors = ["#8884d8", "#82ca9d", "#ffc658", "#ff8042", "#a4de6c", "#d0ed57"];

// "currentColor" hace que ejes y textos hereden el color del tema (claro u oscuro).
const axisProps = { stroke: "currentColor", tick: { fill: "currentColor" } };
const tooltipProps = { contentStyle: { backgroundColor: "#fff", color: "#111" } };

const countBy = (autos, keyFn) => {
    const map = {};
    autos.forEach((a) => {
        const key = keyFn(a);
        map[key] = (map[key] || 0) + 1;
    });
    return Object.entries(map).map(([name, value]) => ({ name, value }));
};

const byValueDesc = (a, b) => b.value - a.value;
// Años de menor a mayor, con "Desconocido" al final.
const byYear = (a, b) =>
    (a.name === "Desconocido") - (b.name === "Desconocido") || Number(a.name) - Number(b.name);

export default function Statistics() {
    const { autos, loading, error, reload } = useAutos(onlyActive, isActive);

    const { categorias, topColecciones, porAnio } = useMemo(
        () => ({
            categorias: countBy(autos, (a) => a.categoria || "Sin categoría").sort(byValueDesc),
            topColecciones: countBy(autos, (a) => a.coleccion?.nombre || "Sin colección")
                .sort(byValueDesc)
                .slice(0, 10),
            porAnio: countBy(autos, (a) => a.anio || "Desconocido").sort(byYear),
        }),
        [autos]
    );

    if (error) {
        return (
            <div className="container mx-auto p-4">
                <div role="alert" className="mt-8 rounded-lg border border-red-300 bg-red-50 dark:bg-red-950 dark:border-red-800 p-4 text-red-800 dark:text-red-200">
                    <p>{error}</p>
                    <button onClick={reload} className="mt-3 px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700">
                        Reintentar
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto p-4">
            <div className="mt-8">
                <h2 className="text-2xl font-bold mb-4">Estadísticas del Garage</h2>

                {loading ? (
                    <p className="text-gray-500 dark:text-gray-400">Cargando estadísticas...</p>
                ) : autos.length === 0 ? (
                    <p className="text-gray-500 dark:text-gray-400">Aún no hay autos para mostrar estadísticas.</p>
                ) : (
                    <>
                        <p className="mb-4">Total de autos: {autos.length}</p>

                        <div className="grid md:grid-cols-2 gap-8">
                            <div>
                                <h3 className="font-semibold mb-2">Por Categoría</h3>
                                <ResponsiveContainer width="100%" height={300}>
                                    <PieChart>
                                        <Pie data={categorias} dataKey="value" nameKey="name" outerRadius={100} label={{ fill: "currentColor" }}>
                                            {categorias.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip {...tooltipProps} />
                                    </PieChart>
                                </ResponsiveContainer>
                            </div>

                            <div>
                                <h3 className="font-semibold mb-2">Top Colecciones</h3>
                                <ResponsiveContainer width="100%" height={Math.max(300, topColecciones.length * 36)}>
                                    <BarChart data={topColecciones} layout="vertical" margin={{ left: 8 }}>
                                        <XAxis type="number" allowDecimals={false} {...axisProps} />
                                        <YAxis type="category" dataKey="name" width={130} interval={0} {...axisProps} />
                                        <Tooltip {...tooltipProps} />
                                        <Bar dataKey="value" fill="#8884d8" />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>

                            <div className="md:col-span-2">
                                <h3 className="font-semibold mb-2">Por Año de Lanzamiento</h3>
                                <ResponsiveContainer width="100%" height={300}>
                                    <BarChart data={porAnio}>
                                        <XAxis dataKey="name" {...axisProps} />
                                        <YAxis allowDecimals={false} {...axisProps} />
                                        <Tooltip {...tooltipProps} />
                                        <Bar dataKey="value" fill="#82ca9d" />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
