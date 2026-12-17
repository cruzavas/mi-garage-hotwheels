import React, { useEffect, useId, useRef } from "react";
import { Tag, Calendar, Package } from "lucide-react";

export default function AutoModal({ auto, onClose, canEdit = false, onToggleFavorito, onToggleSold }) {
    const open = Boolean(auto);
    const titleId = useId();
    const closeRef = useRef(null);
    const onCloseRef = useRef(onClose);
    onCloseRef.current = onClose;

    // Al abrir: bloquea el scroll del fondo, enfoca el modal y escucha Escape.
    // Al cerrar: restaura el scroll y devuelve el foco a donde estaba.
    useEffect(() => {
        if (!open) return;
        const previouslyFocused = document.activeElement;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeRef.current?.focus();

        const onKeyDown = (e) => {
            if (e.key === "Escape") onCloseRef.current();
        };
        document.addEventListener("keydown", onKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", onKeyDown);
            previouslyFocused?.focus?.();
        };
    }, [open]);

    if (!auto) return null;

    return (
        <div
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className="bg-white dark:bg-gray-900 rounded-lg p-6 w-full max-w-md relative shadow-lg max-h-full overflow-y-auto"
            >
                <button
                    ref={closeRef}
                    onClick={onClose}
                    aria-label="Cerrar"
                    className="absolute top-2 right-2 text-gray-500 hover:text-red-600"
                >
                    ✕
                </button>

                <img
                    src={auto.imagen}
                    alt={auto.modelo}
                    className="w-full h-64 object-contain bg-gray-100 dark:bg-gray-800 rounded-lg shadow-xl ring-2 ring-indigo-500 mb-4"
                />

                <h2 id={titleId} className="text-2xl font-bold mb-2">{auto.modelo}</h2>

                <div className="flex flex-wrap gap-2 mb-4">
                    {auto.coleccion?.nuevo && (
                        <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                            Nuevo
                        </span>
                    )}
                    {auto.favorito && (
                        <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded">
                            ⭐ Favorito
                        </span>
                    )}
                    {auto.sold && (
                        <span className="bg-gray-200 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded">
                            Vendido
                        </span>
                    )}
                </div>

                <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-600 dark:text-gray-300">
                    <p className="flex items-center gap-2"><Tag className="w-4 h-4" /> Código: {auto.codigo}</p>
                    <p className="flex items-center gap-2"><Package className="w-4 h-4" /> Serie: {auto.serie}</p>
                    {auto.anio && (
                        <p className="flex items-center gap-2 col-span-2">
                            <Calendar className="w-4 h-4" /> Año: {auto.anio}
                        </p>
                    )}
                    <p className="flex items-center gap-2 col-span-2">
                        <Tag className="w-4 h-4" /> Categoría: {auto.categoria}
                    </p>
                    <p className="col-span-2"><strong>Colección:</strong> {auto.coleccion?.nombre}</p>
                </div>

                <div className="mt-6 flex flex-wrap justify-end gap-2">
                    {canEdit && (
                        <>
                            <button
                                onClick={() => onToggleFavorito?.(auto)}
                                className="px-4 py-2 bg-yellow-100 text-yellow-900 rounded hover:bg-yellow-200"
                            >
                                {auto.favorito ? "Quitar favorito" : "Marcar favorito"}
                            </button>
                            <button
                                onClick={() => onToggleSold?.(auto)}
                                className="px-4 py-2 bg-blue-100 text-blue-900 rounded hover:bg-blue-200"
                            >
                                {auto.sold ? "Volver a la colección" : "Marcar como vendido"}
                            </button>
                        </>
                    )}
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-gray-300 dark:bg-gray-700 rounded hover:bg-gray-400 dark:hover:bg-gray-600"
                    >
                        Cerrar
                    </button>
                </div>
            </div>
        </div>
    );
}
