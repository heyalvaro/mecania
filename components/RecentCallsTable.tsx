import { Llamada } from "@/lib/types";

const ESTADO_LABEL: Record<Llamada["estado"], string> = {
  programada: "Programada",
  en_curso: "En curso",
  completada: "Completada",
  fallida: "Fallida",
  no_contesta: "No contesta",
};

const ESTADO_CLASS: Record<Llamada["estado"], string> = {
  programada: "bg-surface2 text-muted",
  en_curso: "bg-primary/20 text-primary",
  completada: "bg-accent/20 text-accent",
  fallida: "bg-danger/20 text-danger",
  no_contesta: "bg-warn/20 text-warn",
};

function formatDuracion(ms: number | null) {
  if (!ms) return "—";
  const totalSeconds = Math.round(ms / 1000);
  const min = Math.floor(totalSeconds / 60);
  const sec = totalSeconds % 60;
  return `${min}:${sec.toString().padStart(2, "0")}`;
}

function formatFecha(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString("es-ES", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function RecentCallsTable({ llamadas }: { llamadas: Llamada[] }) {
  const ultimas = llamadas.slice(0, 10);

  return (
    <div className="bg-surface border border-border rounded-2xl overflow-hidden">
      <div className="px-5 py-4 border-b border-border">
        <h2 className="text-sm font-semibold text-white">Últimas llamadas</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-muted border-b border-border">
              <th className="px-5 py-2 font-medium">Fecha</th>
              <th className="px-5 py-2 font-medium">Dirección</th>
              <th className="px-5 py-2 font-medium">Duración</th>
              <th className="px-5 py-2 font-medium">Categoría</th>
              <th className="px-5 py-2 font-medium">Resultado</th>
            </tr>
          </thead>
          <tbody>
            {ultimas.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-6 text-center text-muted">
                  Aún no hay llamadas registradas.
                </td>
              </tr>
            )}
            {ultimas.map((llamada) => (
              <tr key={llamada.id} className="border-b border-border/60 last:border-0">
                <td className="px-5 py-3 text-muted">{formatFecha(llamada.iniciada_at)}</td>
                <td className="px-5 py-3 text-white capitalize">{llamada.direccion}</td>
                <td className="px-5 py-3 text-white">{formatDuracion(llamada.duracion_ms)}</td>
                <td className="px-5 py-3 text-muted capitalize">
                  {llamada.categoria?.replaceAll("_", " ") ?? "—"}
                </td>
                <td className="px-5 py-3">
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${ESTADO_CLASS[llamada.estado]}`}
                  >
                    {ESTADO_LABEL[llamada.estado]}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
