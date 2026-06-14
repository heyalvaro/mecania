import { Taller } from "@/lib/types";

export default function TallerSelector({
  talleres,
  activo,
}: {
  talleres: Taller[];
  activo: Taller;
}) {
  return (
    <form action="/" method="GET" className="flex items-center gap-2">
      <label htmlFor="taller" className="text-xs text-muted hidden sm:inline">
        Taller
      </label>
      <select
        id="taller"
        name="taller"
        defaultValue={activo.id}
        className="bg-surface2 border border-border text-sm text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary"
      >
        {talleres.map((t) => (
          <option key={t.id} value={t.id}>
            {t.nombre} {t.tipo === "recambios" ? "· Recambios" : "· Mecánica"}
          </option>
        ))}
      </select>
    </form>
  );
}
