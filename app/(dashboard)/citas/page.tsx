import { getCitasData } from "@/lib/data";
import UpcomingAppointmentsTable from "@/components/UpcomingAppointmentsTable";

export default async function CitasPage({
  searchParams,
}: {
  searchParams: Promise<{ taller?: string }>;
}) {
  const { taller: tallerId } = await searchParams;
  const { taller, citas, usandoDatosDemo } = await getCitasData(tallerId);

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto flex flex-col gap-6">
      <header>
        <h1 className="text-2xl font-extrabold">Citas</h1>
        <p className="text-sm text-muted">Próximas citas y estado del recordatorio · {taller.nombre}</p>
      </header>

      {usandoDatosDemo && (
        <div className="bg-warn/10 border border-warn/30 text-warn text-sm rounded-xl px-4 py-3">
          Mostrando datos de ejemplo mientras se sincronizan las citas reales desde Google
          Calendar / n8n.
        </div>
      )}

      <UpcomingAppointmentsTable citas={citas} />
    </div>
  );
}
