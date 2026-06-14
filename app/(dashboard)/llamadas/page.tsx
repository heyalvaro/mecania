import { getDashboardData } from "@/lib/data";
import RecentCallsTable from "@/components/RecentCallsTable";

export default async function LlamadasPage({
  searchParams,
}: {
  searchParams: Promise<{ taller?: string }>;
}) {
  const { taller: tallerId } = await searchParams;
  const { taller, llamadas, usandoDatosDemo } = await getDashboardData(tallerId, 30);

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto flex flex-col gap-6">
      <header>
        <h1 className="text-2xl font-extrabold">Llamadas</h1>
        <p className="text-sm text-muted">Últimos 30 días · {taller.nombre}</p>
      </header>

      {usandoDatosDemo && (
        <div className="bg-warn/10 border border-warn/30 text-warn text-sm rounded-xl px-4 py-3">
          Mostrando datos de ejemplo mientras se sincronizan las llamadas reales.
        </div>
      )}

      <RecentCallsTable llamadas={llamadas} />
    </div>
  );
}
