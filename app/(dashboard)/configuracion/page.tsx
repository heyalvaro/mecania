import { getDashboardData } from "@/lib/data";
import ConfiguracionForm from "./ConfiguracionForm";

export default async function ConfiguracionPage({
  searchParams,
}: {
  searchParams: Promise<{ taller?: string }>;
}) {
  const { taller: tallerId } = await searchParams;
  const { taller } = await getDashboardData(tallerId);

  return (
    <div className="p-6 md:p-8 max-w-2xl mx-auto flex flex-col gap-6">
      <header>
        <h1 className="text-2xl font-extrabold">Configuración</h1>
        <p className="text-sm text-muted">Ajustes de {taller.nombre}</p>
      </header>

      <ConfiguracionForm taller={taller} />
    </div>
  );
}
