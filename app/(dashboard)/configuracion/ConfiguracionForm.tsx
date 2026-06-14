"use client";

import { useActionState } from "react";
import { actualizarTaller, type ActualizarTallerResult } from "./actions";
import { Taller } from "@/lib/types";

const initialState: ActualizarTallerResult = {};

const inputClass =
  "bg-surface2 border border-border rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-primary";

const labelClass = "text-xs uppercase tracking-wide text-muted";

export default function ConfiguracionForm({ taller }: { taller: Taller }) {
  const [state, formAction, pending] = useActionState(actualizarTaller, initialState);

  return (
    <form action={formAction} className="bg-surface border border-border rounded-2xl p-5 flex flex-col gap-4">
      <input type="hidden" name="taller_id" value={taller.id} />

      <div className="flex flex-col gap-1">
        <label className={labelClass}>Tipo de taller</label>
        <p className="text-white capitalize">{taller.tipo}</p>
        <p className="text-xs text-muted">El tipo de taller no es editable desde aquí.</p>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="nombre" className={labelClass}>
          Nombre del taller
        </label>
        <input
          id="nombre"
          name="nombre"
          type="text"
          required
          defaultValue={taller.nombre}
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="horario_apertura" className={labelClass}>
            Apertura
          </label>
          <input
            id="horario_apertura"
            name="horario_apertura"
            type="time"
            required
            defaultValue={taller.horario_apertura.slice(0, 5)}
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="horario_cierre" className={labelClass}>
            Cierre
          </label>
          <input
            id="horario_cierre"
            name="horario_cierre"
            type="time"
            required
            defaultValue={taller.horario_cierre.slice(0, 5)}
            className={inputClass}
          />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="hora_corte" className={labelClass}>
            Umbral &quot;fuera de horario&quot;
          </label>
          <input
            id="hora_corte"
            name="hora_corte"
            type="time"
            required
            defaultValue={taller.hora_corte.slice(0, 5)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <label htmlFor="zona_horaria" className={labelClass}>
          Zona horaria (IANA)
        </label>
        <input
          id="zona_horaria"
          name="zona_horaria"
          type="text"
          required
          placeholder="Europe/Madrid"
          defaultValue={taller.zona_horaria}
          className={inputClass}
        />
      </div>

      {state.error && (
        <div className="bg-danger/10 border border-danger/30 text-danger text-sm rounded-xl px-4 py-3">
          {state.error}
        </div>
      )}
      {state.success && (
        <div className="bg-accent/10 border border-accent/30 text-accent text-sm rounded-xl px-4 py-3">
          Cambios guardados correctamente.
        </div>
      )}

      <div>
        <button
          type="submit"
          disabled={pending}
          className="bg-primary text-white text-sm font-semibold rounded-lg px-4 py-2.5 hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {pending ? "Guardando…" : "Guardar cambios"}
        </button>
      </div>
    </form>
  );
}
