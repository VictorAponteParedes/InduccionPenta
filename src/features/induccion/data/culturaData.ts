import type { SeccionNav } from '../../../types/portal'
import type { AtributoLider, PilarPenta, TarjetaIdentidad } from '../types/induccion'

export const SECCIONES_INDUCCION: readonly SeccionNav[] = [
  { id: 'inicio', etiqueta: 'Inicio' },
  { id: 'identidad', etiqueta: 'Identidad' },
  { id: 'pilares', etiqueta: 'Pilares' },
  { id: 'lideres', etiqueta: 'Líderes' },
  { id: 'ecosistema', etiqueta: 'Unidades' },
  { id: 'informacion', etiqueta: 'Info General' },
  { id: 'beneficios', etiqueta: 'Beneficios' },
  { id: 'compensacion', etiqueta: 'Compensación' },
  { id: 'organigrama', etiqueta: 'Organigrama' },
  { id: 'etica', etiqueta: 'Ética' },
]

export const TARJETAS_IDENTIDAD: readonly TarjetaIdentidad[] = [
  {
    id: 'proposito',
    titulo: 'Nuestro propósito',
    descripcion:
      'Impulsar el desarrollo urbano y comercial creando espacios que conectan personas, marcas y experiencias.',
    destacado: true,
    icono: 'target',
  },
  {
    id: 'vision',
    titulo: 'Visión',
    descripcion:
      'Desarrollar, transformar, administrar y comercializar centros urbanos en la región, reconocidos por su capacidad en innovación, cercanía con los locatarios y su compromiso con la comunidad.',
    icono: 'eye',
  },
  {
    id: 'mision',
    titulo: 'Misión',
    descripcion:
      'Ser la empresa líder en desarrollo, gestión e innovación de proyectos urbanos comerciales de referencia en la región.',
    icono: 'atom',
  },
  {
    id: 'valores',
    titulo: 'Nuestros valores',
    valores: ['Confianza', 'Colaboración', 'Calidad', 'Innovación', 'Transparencia'],
    icono: 'star',
  },
]

export const PILARES_PENTA: readonly PilarPenta[] = [
  {
    id: 'capital-humano',
    titulo: 'Capital Humano',
    subtitulo: 'Las personas en el centro',
    descripcion:
      'Impulsamos el talento, el bienestar y el crecimiento profesional de cada integrante de nuestros equipos.',
    icono: 'users',
  },
  {
    id: 'digitalizacion',
    titulo: 'Digitalización',
    subtitulo: 'Operación conectada',
    descripcion:
      'Integramos tecnología y datos para agilizar procesos, mejorar decisiones y potenciar la experiencia diaria.',
    icono: 'cloud',
  },
  {
    id: 'innovacion',
    titulo: 'Innovación',
    subtitulo: 'Visión de futuro',
    descripcion:
      'Desafiamos lo establecido para transformar nuestros centros urbanos en referentes creativos de la región.',
    icono: 'rocket',
  },
  {
    id: 'desarrollo-comercial',
    titulo: 'Desarrollo Comercial',
    subtitulo: 'Crecimiento sostenible',
    descripcion:
      'Construimos relaciones cercanas con locatarios y marcas generando propuestas de alto valor para la comunidad.',
    icono: 'dollar',
  },
]

export const PERFIL_LIDERES: readonly AtributoLider[] = [
  {
    numero: 1,
    titulo: 'Íntegro',
    puntos: [
      'Cumple con sus promesas y responsabilidades.',
      'Es ético, sincero y transparente en todas las acciones.',
    ],
  },
  {
    numero: 2,
    titulo: 'Orientado a resultados',
    puntos: [
      'Conoce el negocio y aporta desde el área en la que se encuentra.',
      'Asume de manera personal los objetivos cualitativos y cuantitativos de la empresa.',
    ],
  },
  {
    numero: 3,
    titulo: 'Comprometido',
    puntos: [
      'Encuentra oportunidades para dar la milla extra en sus tareas y metas establecidas.',
      'Es hábil para planificar y cumplir con sus plazos.',
    ],
  },
  {
    numero: 4,
    titulo: 'Colaborativo',
    puntos: [
      'Define criterios y consensua si hay diferencias para tomar decisiones.',
      'Está al servicio de su equipo de pares y cuida el vínculo.',
      'Pone al servicio sus conocimientos y experiencias.',
    ],
  },
  {
    numero: 5,
    titulo: 'Protagonista',
    puntos: [
      'Asume su responsabilidad y se hace cargo de las consecuencias como parte de su crecimiento.',
      'Toma la iniciativa para generar acciones de mejora.',
      'Propicia el cambio sin miedo a desafiar lo establecido.',
    ],
  },
  {
    numero: 6,
    titulo: 'Liderazgo',
    puntos: [
      'Tiene un fuerte entusiasmo, convicción y capacidad para automotivarse.',
      'Demuestra con acciones que cuida a su equipo y confía en él.',
      'Inspira y motiva a otros a superarse.',
    ],
  },
]
