import { Llamada, Taller } from "./types";

export interface DashboardMetrics {
  totalLlamadas: number;
  citasGestionadas: number;
  llamadasFueraHorario: number;
  duracionMediaMin: number;
  porHora: { hora: number; total: number }[];
  horaPico: number | null;
  porDia: { fecha: string; total: number }[];
  porCategoria: { categoria: string; total: number }[];
}

function horaCorteAMinutos(hora_corte: string): number {
  const [h, m] = hora_corte.split(":").map(Number);
  return h * 60 + (m || 0);
}

/**
 * Calcula las métricas principales del dashboard a partir de las llamadas
 * de un taller y su configuración (umbral de "fuera de horario" en hora_corte).
 */
export function calcularMetricas(llamadas: Llamada[], taller: Taller): DashboardMetrics {
  const corteMin = horaCorteAMinutos(taller.hora_corte);

  const porHoraMap = new Map<number, number>();
  const porDiaMap = new Map<string, number>();
  const porCategoriaMap = new Map<string, number>();

  let fueraHorario = 0;
  let duracionTotalMs = 0;
  let duracionCount = 0;
  let citas = 0;

  for (const llamada of llamadas) {
    const fecha = new Date(llamada.iniciada_at);
    const hora = fecha.getHours();
    const minutosDelDia = hora * 60 + fecha.getMinutes();
    const diaKey = fecha.toISOString().slice(0, 10);

    porHoraMap.set(hora, (porHoraMap.get(hora) ?? 0) + 1);
    porDiaMap.set(diaKey, (porDiaMap.get(diaKey) ?? 0) + 1);

    if (minutosDelDia >= corteMin) fueraHorario++;

    if (llamada.duracion_ms) {
      duracionTotalMs += llamada.duracion_ms;
      duracionCount++;
    }

    if (llamada.categoria) {
      porCategoriaMap.set(llamada.categoria, (porCategoriaMap.get(llamada.categoria) ?? 0) + 1);
    }

    if (llamada.categoria === "cita") citas++;
  }

  const porHora = Array.from({ length: 24 }, (_, hora) => ({
    hora,
    total: porHoraMap.get(hora) ?? 0,
  }));

  let horaPico: number | null = null;
  let maxLlamadas = 0;
  for (const { hora, total } of porHora) {
    if (total > maxLlamadas) {
      maxLlamadas = total;
      horaPico = hora;
    }
  }

  const porDia = Array.from(porDiaMap.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([fecha, total]) => ({ fecha, total }));

  const porCategoria = Array.from(porCategoriaMap.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([categoria, total]) => ({ categoria, total }));

  return {
    totalLlamadas: llamadas.length,
    citasGestionadas: citas,
    llamadasFueraHorario: fueraHorario,
    duracionMediaMin: duracionCount > 0 ? duracionTotalMs / duracionCount / 60000 : 0,
    porHora,
    horaPico,
    porDia,
    porCategoria,
  };
}
