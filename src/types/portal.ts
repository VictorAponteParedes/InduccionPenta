export const VISTA_PORTAL = {
  PRE_INGRESO: 'pre-ingreso',
  INDUCCION: 'induccion',
} as const

export type VistaPortal = (typeof VISTA_PORTAL)[keyof typeof VISTA_PORTAL]

export interface SeccionNav {
  id: string
  etiqueta: string
}
