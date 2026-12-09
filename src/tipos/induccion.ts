export type VistaPortal = 'pre-ingreso' | 'induccion'

export interface SeccionNav {
  id: string
  etiqueta: string
}

export interface DocumentoEntrega {
  id: string
  nombre: string
  formato: 'Original' | 'Fotocopia'
}

export interface TarjetaIdentidad {
  id: string
  titulo: string
  descripcion?: string
  valores?: string[]
  destacado?: boolean
  icono: 'target' | 'eye' | 'atom' | 'star'
}

export interface PilarPenta {
  id: string
  titulo: string
  subtitulo: string
  descripcion: string
  icono: 'users' | 'cloud' | 'rocket' | 'dollar'
}

export interface AtributoLider {
  numero: number
  titulo: string
  puntos: string[]
}

export type CategoriaUnidad = 'Todos' | 'Centros Comerciales' | 'Oficinas & Mixto' | 'Eventos & Especiales'

export interface UnidadPenta {
  numero: number
  nombre: string
  categoria: Exclude<CategoriaUnidad, 'Todos'>
  descripcion: string
  destacado?: boolean
}

export interface ItemInfoGeneral {
  id: string
  titulo: string
  resumen: string
  detalles: string[]
  notaImportante?: string
  icono: 'wallet' | 'sun' | 'shirt' | 'clock' | 'utensils' | 'graduation' | 'trending'
}

export interface BeneficioItem {
  titulo: string
  destacado: string
  descripcion: string
  icono: 'cake' | 'heart' | 'book' | 'award' | 'baby' | 'shield' | 'rings' | 'stethoscope'
}

export interface HitoCompensacion {
  mes: string
  indiceMes: number
  titulo: string
  descripcion: string
  etiqueta: string
}

export type GrupoOrganigrama = 'shoppings' | 'corporativo' | 'legales'

export interface MiembroOrganigrama {
  cargo: string
  nombre: string
  grupo: GrupoOrganigrama
  reporteAdicional?: string
}
