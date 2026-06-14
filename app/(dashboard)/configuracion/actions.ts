"use server";

import { revalidatePath } from "next/cache";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";

export interface ActualizarTallerResult {
  success?: boolean;
  error?: string;
}

/**
 * Actualiza los datos editables de un taller (server action).
 * Respeta RLS: solo usuarios con rol owner/admin en `usuarios_taller`
 * para ese taller pueden completar el UPDATE (ver migración
 * 0002_talleres_update_policy.sql).
 */
export async function actualizarTaller(
  _prevState: ActualizarTallerResult,
  formData: FormData
): Promise<ActualizarTallerResult> {
  const tallerId = formData.get("taller_id") as string;
  const nombre = (formData.get("nombre") as string)?.trim();
  const horaCorte = formData.get("hora_corte") as string;
  const horarioApertura = formData.get("horario_apertura") as string;
  const horarioCierre = formData.get("horario_cierre") as string;
  const zonaHoraria = (formData.get("zona_horaria") as string)?.trim();

  if (!tallerId || !nombre || !horaCorte || !horarioApertura || !horarioCierre || !zonaHoraria) {
    return { error: "Todos los campos son obligatorios." };
  }

  if (!isSupabaseConfigured()) {
    return { error: "Supabase no está configurado en este entorno (modo demo local)." };
  }

  const supabase = await createClient();
  const { error, data } = await supabase
    .from("talleres")
    .update({
      nombre,
      hora_corte: `${horaCorte}:00`,
      horario_apertura: `${horarioApertura}:00`,
      horario_cierre: `${horarioCierre}:00`,
      zona_horaria: zonaHoraria,
    })
    .eq("id", tallerId)
    .select("id");

  if (error) {
    return { error: error.message };
  }

  if (!data || data.length === 0) {
    return {
      error:
        "No se pudo guardar: tu usuario no tiene permisos de edición sobre este taller (revisa usuarios_taller).",
    };
  }

  revalidatePath("/configuracion");
  revalidatePath("/");

  return { success: true };
}
