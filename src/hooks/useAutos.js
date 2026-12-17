import { useCallback, useEffect, useRef, useState } from "react";
import { supabase } from "../supabaseClient";

const PAGE_SIZE = 1000; // Supabase devuelve como máximo 1000 filas por consulta

// Identificador de un auto: usa "id" si la tabla lo tiene; si no, "codigo".
export const autoKey = (auto) => auto.id ?? auto.codigo;
const matchColumn = (auto) =>
  auto.id !== undefined ? ["id", auto.id] : ["codigo", auto.codigo];

// Filtros reutilizables para la colección activa (no vendidos; incluye sold = NULL).
export const onlyActive = (query) => query.or("sold.is.null,sold.eq.false");
export const isActive = (auto) => !auto.sold;

/**
 * Carga autos desde Supabase.
 * @param applyFilter función estable (definida fuera del componente) que recibe la
 *                    consulta y le agrega filtros, p. ej. (q) => q.eq("favorito", true)
 * @param keep        función estable que decide si un auto sigue en la lista tras
 *                    editarlo, p. ej. (a) => a.favorito
 */
export default function useAutos(applyFilter, keep = () => true) {
  const [autos, setAutos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionError, setActionError] = useState(null);
  const requestId = useRef(0);

  const load = useCallback(async () => {
    const id = ++requestId.current;
    setLoading(true);
    setError(null);
    try {
      const rows = [];
      for (let from = 0; ; from += PAGE_SIZE) {
        const { data, error } = await applyFilter(
          supabase.from("autos").select("*")
        )
          .order("modelo")
          .order("codigo")
          .range(from, from + PAGE_SIZE - 1);
        if (error) throw error;
        rows.push(...data);
        if (data.length < PAGE_SIZE) break;
      }
      if (id === requestId.current) setAutos(rows);
    } catch (err) {
      console.error(err);
      if (id === requestId.current) {
        setError("No se pudieron cargar los autos. Revisa tu conexión e inténtalo de nuevo.");
      }
    } finally {
      if (id === requestId.current) setLoading(false);
    }
  }, [applyFilter]);

  useEffect(() => {
    load();
  }, [load]);

  // Actualiza en pantalla de inmediato y guarda en Supabase; si falla, recarga.
  const updateAuto = useCallback(
    async (auto, changes) => {
      setActionError(null);
      setAutos((list) =>
        list
          .map((a) => (autoKey(a) === autoKey(auto) ? { ...a, ...changes } : a))
          .filter(keep)
      );

      const [column, value] = matchColumn(auto);
      const { data, error } = await supabase
        .from("autos")
        .update(changes)
        .eq(column, value)
        .select();

      // Si RLS bloquea el cambio, Supabase no da error: simplemente no actualiza filas.
      if (error || !data?.length) {
        if (error) console.error(error);
        setActionError("No se pudo guardar el cambio. Verifica que sigues con la sesión iniciada.");
        load();
      }
    },
    [keep, load]
  );

  return {
    autos,
    loading,
    error,
    actionError,
    clearActionError: () => setActionError(null),
    reload: load,
    toggleFavorito: (auto) => updateAuto(auto, { favorito: !auto.favorito }),
    toggleSold: (auto) => updateAuto(auto, { sold: !auto.sold }),
  };
}
