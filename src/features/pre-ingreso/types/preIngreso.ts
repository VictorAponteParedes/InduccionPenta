export const FORMATO_DOCUMENTO = {
  ORIGINAL: 'Original',
  FOTOCOPIA: 'Fotocopia',
} as const

export type FormatoDocumento =
  (typeof FORMATO_DOCUMENTO)[keyof typeof FORMATO_DOCUMENTO]

export interface DocumentoEntrega {
  id: string
  nombre: string
  formato: FormatoDocumento
}

export interface DocumentoAdmision {
  titulo: string
  detalle: string
}

export interface InfoOficina {
  lugar: string
  direccion: string
  urlMaps: string
}

export interface InfoExamenMedico {
  clinica: string
  ayunoHoras: string
  ultimaIngesta: string
  horariosSemana: string
  horariosSabado: string
  modalidad: string
  direccion: string
  urlMaps: string
}
