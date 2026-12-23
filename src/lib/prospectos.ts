// Estados del seguimiento de prospectos (tabla `prospectos`, migración 0015).
export const ESTADOS_PROSPECTO: Record<string, { label: string; clase: string }> = {
  nuevo: { label: "Nuevo", clase: "" },
  contactado: { label: "Contactado", clase: "warn" },
  respondio: { label: "Respondió", clase: "warn" },
  llamada: { label: "Llamada agendada", clase: "good" },
  propuesta: { label: "Propuesta enviada", clase: "good" },
  ganado: { label: "Cliente", clase: "good" },
  descartado: { label: "Descartado", clase: "red" },
};
