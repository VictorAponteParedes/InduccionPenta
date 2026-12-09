export const CATEGORIA_UNIDAD = {
  TODOS: 'Todos',
  CENTROS_COMERCIALES: 'Centros Comerciales',
  OFICINAS_MIXTO: 'Oficinas & Mixto',
  EVENTOS_ESPECIALES: 'Eventos & Especiales',
} as const

export type CategoriaUnidad =
  (typeof CATEGORIA_UNIDAD)[keyof typeof CATEGORIA_UNIDAD]

export type CategoriaUnidadAsignada = Exclude<
  CategoriaUnidad,
  typeof CATEGORIA_UNIDAD.TODOS
>

export const GRUPO_ORGANIGRAMA = {
  SHOPPINGS: 'shoppings',
  CORPORATIVO: 'corporativo',
  LEGALES: 'legales',
} as const

export type GrupoOrganigrama =
  (typeof GRUPO_ORGANIGRAMA)[keyof typeof GRUPO_ORGANIGRAMA]

export interface TarjetaIdentidad {
  id: string
  titulo: string
  descripcion?: string
  valores?: readonly string[]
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
  puntos: readonly string[]
}

export interface UnidadPenta {
  numero: number
  nombre: string
  categoria: CategoriaUnidadAsignada
  descripcion: string
  destacado?: boolean
}

export interface ItemInfoGeneral {
  id: string
  titulo: string
  resumen: string
  detalles: readonly string[]
  notaImportante?: string
  icono: 'wallet' | 'sun' | 'shirt' | 'clock' | 'utensils' | 'graduation' | 'trending'
}

export interface BeneficioItem {
  titulo: string
  destacado: string
  descripcion: string
  icono:
    | 'cake'
    | 'heart'
    | 'book'
    | 'award'
    | 'baby'
    | 'shield'
    | 'rings'
    | 'stethoscope'
    | 'dumbbell'
}

export interface HitoCompensacion {
  mes: string
  indiceMes: number
  titulo: string
  descripcion: string
  etiqueta: string
}

export interface MiembroOrganigrama {
  cargo: string
  nombre: string
  grupo: GrupoOrganigrama
  reporteAdicional?: string
}
