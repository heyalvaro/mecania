export type TipoTaller = "mecanica" | "recambios";
export type DireccionLlamada = "entrante" | "saliente";
export type EstadoLlamada = "programada" | "en_curso" | "completada" | "fallida" | "no_contesta";

export interface Taller {
  id: string;
  nombre: string;
  tipo: TipoTaller;
  hora_corte: string; // "HH:MM:SS"
  horario_apertura: string;
  horario_cierre: string;
  zona_horaria: string;
}

export interface Llamada {
  id: number;
  taller_id: string;
  call_id: string | null;
  direccion: DireccionLlamada;
  estado: EstadoLlamada;
  to_number: string | null;
  from_number: string | null;
  duracion_ms: number | null;
  motivo_desconexion: string | null;
  categoria: string | null;
  resumen: string | null;
  iniciada_at: string; // ISO timestamp
  created_at: string;
}

export interface Cita {
  id: number;
  taller_id: string;
  cliente_nombre: string | null;
  cliente_telefono: string | null;
  fecha_hora: string;
  origen: string;
  recordatorio_enviado: boolean;
}

export const CATEGORIAS_POR_TIPO: Record<TipoTaller, { value: string; label: string }[]> = {
  mecanica: [
    { value: "cita", label: "Cita" },
    { value: "presupuesto", label: "Presupuesto" },
    { value: "estado_vehiculo", label: "Estado del vehículo" },
    { value: "consulta", label: "Consulta general" },
    { value: "otro", label: "Otro" },
  ],
  recambios: [
    { value: "disponibilidad_pieza", label: "Disponibilidad de pieza" },
    { value: "precio", label: "Precio" },
    { value: "pedido", label: "Pedido" },
    { value: "consulta", label: "Consulta general" },
    { value: "otro", label: "Otro" },
  ],
};
