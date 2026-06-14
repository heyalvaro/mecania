import { Cita } from "@/lib/types";

const ORIGEN_LABEL: Record<string, string> = {
  calendar: "Calendario",
  llamada_ia: "Llamada IA",
  manual: "Manual",
};

function formatFecha(iso: string) {
  const d = new Date(iso);
  return d.toLocaleString("es-ES", {
    weekday: "short",
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function UpcomingAppointmentsTable({ citas }: { citas: Cita[] }) {
  return (
    <div className="bg-surface border border-border rounded-2xl overflow-hidden">
      <div className="px-5 py-4 border-b border-border">
        <h2 className="text-sm font-semibold text-white">Próximas citas</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs text-muted border-b border-border">
              <th className="px-5 py-2 font-medium">Fecha</th>
              <th className="px-5 py-2 font-medium">Cliente</th>
              <th className="px-5 py-2 font-medium">Teléfono</th>
              <th className="px-5 py-2 font-medium">Origen</th>
              <th className="px-5 py-2 font-medium">Recordatorio</th>
            </tr>
          </thead>
          <tbody>
            {citas.length === 0 && (
              <tr>
                <td colSpan={5} className="px-5 py-6 text-center text-muted">
                  No hay citas próximas.
                </td>
              </tr>
            )}
            {citas.map((cita) => (
              <tr key={cita.id} className="border-b border-border/60 last:border-0">
                <td className="px-5 py-3 text-white">{formatFecha(cita.fecha_hora)}</td>
                <td className="px-5 py-3 text-white">{cita.cliente_nombre ?? "—"}</td>
                <td className="px-5 py-3 text-muted">{cita.cliente_telefono ?? "—"}</td>
                <td className="px-5 py-3 text-muted">
                  {ORIGEN_LABEL[cita.origen] ?? cita.origen}
                </td>
                <td className="px-5 py-3">
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${
                      cita.recordatorio_enviado
                        ? "bg-accent/20 text-accent"
                        : "bg-surface2 text-muted"
                    }`}
                  >
                    {cita.recordatorio_enviado ? "Enviado" : "Pendiente"}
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
