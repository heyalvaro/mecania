import { createClient, isSupabaseConfigured } from "./supabase/server";
import { MOCK_TALLER, buildMockLlamadas, buildMockCitas } from "./mockData";
import { Llamada, Taller, Cita } from "./types";

export interface DashboardData {
  taller: Taller;
  llamadas: Llamada[];
  talleres: Taller[];
  usandoDatosDemo: boolean;
}

export interface CitasData {
  taller: Taller;
  talleres: Taller[];
  citas: Cita[];
  usandoDatosDemo: boolean;
}

/**
 * Carga el taller seleccionado y sus llamadas de los últimos `dias` días.
 * Si Supabase no está configurado todavía (NEXT_PUBLIC_SUPABASE_* ausentes)
 * o las tablas están vacías, cae a datos de demo para que el dashboard
 * siempre se vea funcional.
 */
export async function getDashboardData(tallerId?: string, dias = 14): Promise<DashboardData> {
  if (!isSupabaseConfigured()) {
    return {
      taller: MOCK_TALLER,
      llamadas: buildMockLlamadas(),
      talleres: [MOCK_TALLER],
      usandoDatosDemo: true,
    };
  }

  const supabase = await createClient();

  const { data: talleres, error: talleresError } = await supabase
    .from("talleres")
    .select("*")
    .order("nombre");

  if (talleresError || !talleres || talleres.length === 0) {
    return {
      taller: MOCK_TALLER,
      llamadas: buildMockLlamadas(),
      talleres: [MOCK_TALLER],
      usandoDatosDemo: true,
    };
  }

  const taller = (tallerId && talleres.find((t) => t.id === tallerId)) || talleres[0];

  const desde = new Date();
  desde.setDate(desde.getDate() - dias);

  const { data: llamadas, error: llamadasError } = await supabase
    .from("llamadas")
    .select("*")
    .eq("taller_id", taller.id)
    .gte("iniciada_at", desde.toISOString())
    .order("iniciada_at", { ascending: false });

  if (llamadasError || !llamadas || llamadas.length === 0) {
    // Taller real configurado, pero aún sin llamadas sincronizadas:
    // mostramos sus datos reales con llamadas de ejemplo para la demo.
    return {
      taller,
      llamadas: buildMockLlamadas().map((l) => ({ ...l, taller_id: taller.id })),
      talleres,
      usandoDatosDemo: true,
    };
  }

  return { taller, llamadas, talleres, usandoDatosDemo: false };
}

/**
 * Carga las próximas citas del taller seleccionado.
 * Mismo criterio de fallback a datos de demo que getDashboardData.
 */
export async function getCitasData(tallerId?: string): Promise<CitasData> {
  if (!isSupabaseConfigured()) {
    return {
      taller: MOCK_TALLER,
      talleres: [MOCK_TALLER],
      citas: buildMockCitas(),
      usandoDatosDemo: true,
    };
  }

  const supabase = await createClient();

  const { data: talleres, error: talleresError } = await supabase
    .from("talleres")
    .select("*")
    .order("nombre");

  if (talleresError || !talleres || talleres.length === 0) {
    return {
      taller: MOCK_TALLER,
      talleres: [MOCK_TALLER],
      citas: buildMockCitas(),
      usandoDatosDemo: true,
    };
  }

  const taller = (tallerId && talleres.find((t) => t.id === tallerId)) || talleres[0];

  const { data: citas, error: citasError } = await supabase
    .from("citas")
    .select("*")
    .eq("taller_id", taller.id)
    .gte("fecha_hora", new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString())
    .order("fecha_hora", { ascending: true });

  if (citasError || !citas || citas.length === 0) {
    return {
      taller,
      talleres,
      citas: buildMockCitas().map((c) => ({ ...c, taller_id: taller.id })),
      usandoDatosDemo: true,
    };
  }

  return { taller, talleres, citas, usandoDatosDemo: false };
}
