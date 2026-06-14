import { Taller, Llamada, Cita } from "./types";

/**
 * Datos de muestra para que el dashboard se vea poblado mientras no haya
 * un proyecto Supabase configurado (no se requieren NEXT_PUBLIC_SUPABASE_*).
 * En cuanto esas variables existan, lib/data.ts cambia a leer datos reales.
 */

export const MOCK_TALLER: Taller = {
  id: "mock-taller-1",
  nombre: "Taller Demo (datos de ejemplo)",
  tipo: "mecanica",
  hora_corte: "15:00:00",
  horario_apertura: "09:00:00",
  horario_cierre: "19:00:00",
  zona_horaria: "Europe/Madrid",
};

const CATEGORIAS = ["cita", "presupuesto", "estado_vehiculo", "consulta", "otro"];
const RESULTADOS: Llamada["estado"][] = [
  "completada",
  "completada",
  "completada",
  "no_contesta",
  "fallida",
];

function seededRandom(seed: number) {
  let value = seed;
  return () => {
    value = (value * 9301 + 49297) % 233280;
    return value / 233280;
  };
}

export function buildMockLlamadas(): Llamada[] {
  const rand = seededRandom(42);
  const llamadas: Llamada[] = [];
  let id = 1;

  for (let dayOffset = 13; dayOffset >= 0; dayOffset--) {
    const callsToday = 4 + Math.floor(rand() * 8); // 4-11 llamadas/día
    for (let i = 0; i < callsToday; i++) {
      const date = new Date();
      date.setDate(date.getDate() - dayOffset);

      // Concentrar llamadas entre 8:00 y 19:00, con cola tras las 15:00
      const hour = Math.floor(8 + rand() * 12); // 8-19
      const minute = Math.floor(rand() * 60);
      date.setHours(hour, minute, 0, 0);

      const duracionMin = 1 + Math.floor(rand() * 6);
      llamadas.push({
        id: id++,
        taller_id: MOCK_TALLER.id,
        call_id: `mock-${dayOffset}-${i}`,
        direccion: rand() > 0.3 ? "saliente" : "entrante",
        estado: RESULTADOS[Math.floor(rand() * RESULTADOS.length)],
        to_number: "+34600000000",
        from_number: "+34900000000",
        duracion_ms: duracionMin * 60_000,
        motivo_desconexion: null,
        categoria: CATEGORIAS[Math.floor(rand() * CATEGORIAS.length)],
        resumen: null,
        iniciada_at: date.toISOString(),
        created_at: date.toISOString(),
      });
    }
  }

  return llamadas;
}

const NOMBRES_DEMO = [
  "Marta Pérez",
  "Javier López",
  "Ana Gómez",
  "Carlos Ruiz",
  "Lucía Fernández",
  "Pedro Sánchez",
];

export function buildMockCitas(): Cita[] {
  const rand = seededRandom(7);
  const citas: Cita[] = [];

  for (let i = 0; i < 8; i++) {
    const fecha = new Date();
    fecha.setDate(fecha.getDate() + i);
    fecha.setHours(8 + Math.floor(rand() * 9), Math.floor(rand() * 60), 0, 0);

    citas.push({
      id: i + 1,
      taller_id: MOCK_TALLER.id,
      cliente_nombre: NOMBRES_DEMO[Math.floor(rand() * NOMBRES_DEMO.length)],
      cliente_telefono: "+34600000" + (100 + i),
      fecha_hora: fecha.toISOString(),
      origen: i % 3 === 0 ? "llamada_ia" : "calendar",
      recordatorio_enviado: i % 3 === 0,
    });
  }

  return citas;
}
