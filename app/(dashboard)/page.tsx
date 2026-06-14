import { getDashboardData } from "@/lib/data";
import { calcularMetricas } from "@/lib/metrics";
import MetricCard from "@/components/MetricCard";
import HourlyCallsChart from "@/components/HourlyCallsChart";
import RecentCallsTable from "@/components/RecentCallsTable";
import TallerSelector from "@/components/TallerSelector";

export default async function InicioPage({
  searchParams,
}: {
  searchParams: Promise<{ taller?: string }>;
}) {
  const { taller: tallerId } = await searchParams;
  const { taller, llamadas, talleres, usandoDatosDemo } = await getDashboardData(tallerId);
  const metricas = calcularMetricas(llamadas, taller);
  const horaCorte = parseInt(taller.hora_corte.split(":")[0], 10);

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto flex flex-col gap-6">
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">Inicio</h1>
          <p className="text-sm text-muted">
            Últimos 14 días · {taller.nombre}
          </p>
        </div>
        <TallerSelector talleres={talleres} activo={taller} />
      </header>

      {usandoDatosDemo && (
        <div className="bg-warn/10 border border-warn/30 text-warn text-sm rounded-xl px-4 py-3">
          Mostrando datos de ejemplo. En cuanto el webhook de Retell empiece a escribir en
          Supabase, estas métricas pasan a ser reales automáticamente.
        </div>
      )}

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Llamadas atendidas" value={metricas.totalLlamadas.toString()} />
        <MetricCard
          label="Citas gestionadas"
          value={metricas.citasGestionadas.toString()}
          accent="accent"
        />
        <MetricCard
          label="Fuera de horario"
          value={metricas.llamadasFueraHorario.toString()}
          hint={`Desde las ${taller.hora_corte.slice(0, 5)}`}
          accent="warn"
        />
        <MetricCard
          label="Duración media"
          value={`${metricas.duracionMediaMin.toFixed(1)} min`}
        />
      </section>

      <section className="bg-surface border border-border rounded-2xl p-5">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-sm font-semibold text-white">Llamadas por franja horaria</h2>
          {metricas.horaPico !== null && (
            <span className="text-xs text-muted">
              Hora pico:{" "}
              <span className="text-white font-medium">
                {metricas.horaPico.toString().padStart(2, "0")}:00
              </span>
            </span>
          )}
        </div>
        <HourlyCallsChart data={metricas.porHora} horaCorte={horaCorte} />
        <div className="flex items-center gap-4 mt-2 text-xs text-muted">
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-primary inline-block" /> En horario
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-warn inline-block" /> Fuera de horario
          </span>
        </div>
      </section>

      <RecentCallsTable llamadas={llamadas} />
    </div>
  );
}
