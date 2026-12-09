import {
  CATEGORIA_UNIDAD,
  GRUPO_ORGANIGRAMA,
  type MiembroOrganigrama,
  type UnidadPenta,
} from '../types/induccion'

export const UNIDADES_PENTA: readonly UnidadPenta[] = [
  {
    numero: 1,
    nombre: 'Shopping Mariscal',
    categoria: CATEGORIA_UNIDAD.CENTROS_COMERCIALES,
    descripcion: 'Referente urbano, comercial y gastronómico en el corazón de Villa Morra.',
    destacado: true,
  },
  {
    numero: 2,
    nombre: 'Shopping Mariano',
    categoria: CATEGORIA_UNIDAD.CENTROS_COMERCIALES,
    descripcion: 'Centro comercial integral con fuerte cercanía a la comunidad.',
    destacado: true,
  },
  {
    numero: 3,
    nombre: 'DelSol',
    categoria: CATEGORIA_UNIDAD.CENTROS_COMERCIALES,
    descripcion: 'Destino icónico de compras, moda, entretenimiento y experiencias.',
    destacado: true,
  },
  {
    numero: 4,
    nombre: 'Plaza Norte',
    categoria: CATEGORIA_UNIDAD.CENTROS_COMERCIALES,
    descripcion: 'Espacio abierto, moderno y acogedor que conecta marcas y gastronomía.',
    destacado: true,
  },
  {
    numero: 5,
    nombre: 'PIP',
    categoria: CATEGORIA_UNIDAD.OFICINAS_MIXTO,
    descripcion: 'Desarrollo inmobiliario y empresarial con infraestructura de primer nivel.',
  },
  {
    numero: 6,
    nombre: 'Atlas Center',
    categoria: CATEGORIA_UNIDAD.OFICINAS_MIXTO,
    descripcion: 'Complejo corporativo y comercial estratégico.',
    destacado: true,
  },
  {
    numero: 7,
    nombre: 'CCM Office',
    categoria: CATEGORIA_UNIDAD.OFICINAS_MIXTO,
    descripcion: 'Espacios de oficinas pensados para la productividad y el confort.',
  },
  {
    numero: 8,
    nombre: 'Central Mariscal',
    categoria: CATEGORIA_UNIDAD.OFICINAS_MIXTO,
    descripcion: 'Proyecto urbano integrado al ecosistema Mariscal.',
  },
  {
    numero: 9,
    nombre: 'Centro de Convenciones',
    categoria: CATEGORIA_UNIDAD.EVENTOS_ESPECIALES,
    descripcion: 'Escenario versátil para congresos, ferias y grandes encuentros.',
  },
  {
    numero: 10,
    nombre: 'Agroshopping',
    categoria: CATEGORIA_UNIDAD.EVENTOS_ESPECIALES,
    descripcion: 'Tradicional mercado de productores y productos frescos de calidad.',
  },
]

export const GERENTE_GENERAL = {
  cargo: 'GERENTE GENERAL',
  nombre: 'Santiago Lantermino',
} as const

export const MIEMBROS_ORGANIGRAMA: readonly MiembroOrganigrama[] = [
  { cargo: 'Gerente Mariscal', nombre: 'Walter Carciotto', grupo: GRUPO_ORGANIGRAMA.SHOPPINGS },
  { cargo: 'Gerente Mariano', nombre: 'Inés Giménez', grupo: GRUPO_ORGANIGRAMA.SHOPPINGS },
  { cargo: 'Gerente Plaza Norte', nombre: 'Saúl Benítez', grupo: GRUPO_ORGANIGRAMA.SHOPPINGS },
  {
    cargo: 'Gerente de Marketing y Comercial',
    nombre: 'Ricardo Gauto',
    grupo: GRUPO_ORGANIGRAMA.CORPORATIVO,
  },
  {
    cargo: 'Gerente de Comercialización',
    nombre: 'Jimena López',
    grupo: GRUPO_ORGANIGRAMA.CORPORATIVO,
  },
  { cargo: 'Gerente de TIS', nombre: 'Christian Gehre', grupo: GRUPO_ORGANIGRAMA.CORPORATIVO },
  {
    cargo: 'Gerente de Arquitectura Comercial e Imagen',
    nombre: 'Alejandra Power',
    grupo: GRUPO_ORGANIGRAMA.CORPORATIVO,
  },
  {
    cargo: 'Gerente de Adm. y Finanzas',
    nombre: 'Rodrigo Vargas',
    grupo: GRUPO_ORGANIGRAMA.CORPORATIVO,
  },
  {
    cargo: 'Jefe de D.O. – RR.HH.',
    nombre: 'Fernando Martínez',
    grupo: GRUPO_ORGANIGRAMA.CORPORATIVO,
  },
  {
    cargo: 'Encargado de Legales',
    nombre: 'Hans Batschek',
    grupo: GRUPO_ORGANIGRAMA.LEGALES,
    reporteAdicional: 'Reporte matricial AZETA',
  },
]
