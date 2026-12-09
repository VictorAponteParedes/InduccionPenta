import type {
  AtributoLider,
  BeneficioItem,
  HitoCompensacion,
  ItemInfoGeneral,
  MiembroOrganigrama,
  PilarPenta,
  SeccionNav,
  TarjetaIdentidad,
  UnidadPenta,
} from '../tipos/induccion'

export const SECCIONES_NAV: SeccionNav[] = [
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

export const TARJETAS_IDENTIDAD: TarjetaIdentidad[] = [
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
    valores: [
      'Confianza',
      'Colaboración',
      'Calidad',
      'Innovación',
      'Transparencia',
    ],
    icono: 'star',
  },
]

export const PILARES_PENTA: PilarPenta[] = [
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

export const PERFIL_LIDERES: AtributoLider[] = [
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

export const UNIDADES_PENTA: UnidadPenta[] = [
  {
    numero: 1,
    nombre: 'Shopping Mariscal',
    categoria: 'Centros Comerciales',
    descripcion: 'Referente urbano, comercial y gastronómico en el corazón de Villa Morra.',
    destacado: true,
  },
  {
    numero: 2,
    nombre: 'Shopping Mariano',
    categoria: 'Centros Comerciales',
    descripcion: 'Centro comercial integral con fuerte cercanía a la comunidad.',
    destacado: true,
  },
  {
    numero: 3,
    nombre: 'DelSol',
    categoria: 'Centros Comerciales',
    descripcion: 'Destino icónico de compras, moda, entretenimiento y experiencias.',
    destacado: true,
  },
  {
    numero: 4,
    nombre: 'Plaza Norte',
    categoria: 'Centros Comerciales',
    descripcion: 'Espacio abierto, moderno y acogedor que conecta marcas y gastronomía.',
    destacado: true,
  },
  {
    numero: 5,
    nombre: 'PIP',
    categoria: 'Oficinas & Mixto',
    descripcion: 'Desarrollo inmobiliario y empresarial con infraestructura de primer nivel.',
  },
  {
    numero: 6,
    nombre: 'Atlas Center',
    categoria: 'Oficinas & Mixto',
    descripcion: 'Complejo corporativo y comercial estratégico.',
    destacado: true,
  },
  {
    numero: 7,
    nombre: 'CCM Office',
    categoria: 'Oficinas & Mixto',
    descripcion: 'Espacios de oficinas pensados para la productividad y el confort.',
  },
  {
    numero: 8,
    nombre: 'Central Mariscal',
    categoria: 'Oficinas & Mixto',
    descripcion: 'Proyecto urbano integrado al ecosistema Mariscal.',
  },
  {
    numero: 9,
    nombre: 'Centro de Convenciones',
    categoria: 'Eventos & Especiales',
    descripcion: 'Escenario versátil para congresos, ferias y grandes encuentros.',
  },
  {
    numero: 10,
    nombre: 'Agroshopping',
    categoria: 'Eventos & Especiales',
    descripcion: 'Tradicional mercado de productores y productos frescos de calidad.',
  },
]

export const INFO_GENERAL: ItemInfoGeneral[] = [
  {
    id: 'salario',
    titulo: 'Pago de Salario e IPS',
    resumen: 'Depósito el último día hábil del mes vía Banco Atlas y cobertura IPS desde el día 1.',
    detalles: [
      'La empresa abrirá una caja de ahorros en un banco de plaza (Convenio con Banco Atlas) y depositará el salario el último día hábil del mes.',
      'Tener en cuenta que el banco habilita un monto para sobregiro.',
      'El colaborador tiene la obligación de firmar el recibo de salario mensualmente y el derecho de solicitar aclaraciones con el departamento encargado del pago si hubiesen dudas.',
    ],
    notaImportante:
      'Desde el primer día de ingreso a la empresa, los miembros de nuestro equipo acceden al registro en el Seguro Social - IPS de forma obligatoria.',
    icono: 'wallet',
  },
  {
    id: 'vacaciones',
    titulo: 'Vacaciones',
    resumen: '12 días hábiles desde el primer año, ascendentes por antigüedad.',
    detalles: [
      'A partir del primer año de servicio en la empresa, usted cuenta con 12 días (hábiles) de vacaciones.',
      'Los días son ascendentes de acuerdo con la antigüedad y a lo reglamentado por ley.',
    ],
    icono: 'sun',
  },
  {
    id: 'uniformes',
    titulo: 'Uniformes',
    resumen: 'Provistos por la empresa sin costo alguno para el funcionario.',
    detalles: [
      'Los uniformes serán proporcionados por la empresa sin generar costo alguno al funcionario.',
      'Son propiedad de la compañía, por lo que su devolución debe efectuarse al momento de concluir la relación laboral.',
    ],
    icono: 'shirt',
  },
  {
    id: 'receso',
    titulo: 'Horario de Receso',
    resumen: 'De 30 a 60 minutos estipulados según tu turno.',
    detalles: [
      'El tiempo de receso será de 30 a 60 minutos, estipulados de acuerdo con los turnos asignados.',
    ],
    icono: 'clock',
  },
  {
    id: 'comedor',
    titulo: 'Comedor',
    resumen: 'Espacios acondicionados para tus descansos y almuerzos.',
    detalles: [
      'Contamos con comedores acondicionados para los tiempos de receso/almuerzo y usos múltiples.',
    ],
    icono: 'utensils',
  },
  {
    id: 'capacitaciones',
    titulo: 'Capacitaciones',
    resumen: 'Formación continua para tu crecimiento personal y profesional.',
    detalles: [
      'Para nosotros es muy importante el crecimiento personal y profesional de nuestro colaborador, por tal motivo continuamente promovemos la formación y capacitación constante en las diferentes áreas de la empresa.',
      'Es de suma importancia asistir a cada uno de los proyectos formativos cuando se indique.',
    ],
    icono: 'graduation',
  },
  {
    id: 'promociones',
    titulo: 'Promociones y Ascensos',
    resumen: 'Oportunidades reales de crecimiento interno.',
    detalles: [
      'Contamos con una Oportunidad de Crecimiento Profesional que permite detectar el potencial al servicio de la empresa, teniendo la posibilidad de ser promovidos a posiciones de mayor responsabilidad.',
      'Se deben cumplir con las condiciones básicas para acceder a las promociones internas.',
    ],
    icono: 'trending',
  },
]

export const BENEFICIOS_PENTA: BeneficioItem[] = [
  {
    titulo: 'Cumpleaños',
    destacado: 'Día libre + obsequios',
    descripcion: 'Celebramos tu día especial para que lo disfrutes como prefieras.',
    icono: 'cake',
  },
  {
    titulo: 'Seguro Médico',
    destacado: 'Asismed Alta Complejidad',
    descripcion: 'Acceso a seguro de Asismed con cobertura de Alta Complejidad a un costo preferencial.',
    icono: 'heart',
  },
  {
    titulo: 'Ayuda Universitaria',
    destacado: 'Gs. 250.000 mensuales',
    descripcion: 'Apoyo económico mensual para acompañar tu formación académica.',
    icono: 'book',
  },
  {
    titulo: 'Capacitaciones Laborales',
    destacado: 'Cobertura al 100%',
    descripcion: 'Inversión total de la empresa en tu desarrollo profesional y técnico.',
    icono: 'award',
  },
  {
    titulo: 'Por Nacimiento de Hijos',
    destacado: 'Kit RN + Guardería Gs. 1.000.000',
    descripcion: 'Kits de obsequio para recién nacidos y cobertura de guardería hasta Gs. 1.000.000 de 0 a 2 años.',
    icono: 'baby',
  },
  {
    titulo: 'Ayuda por Duelo',
    destacado: 'Gs. 700.000',
    descripcion: 'Acompañamiento económico por fallecimiento de padres, hijos, cónyuges, hermanos y abuelos.',
    icono: 'shield',
  },
]

export const LICENCIAS_LEGALES: BeneficioItem[] = [
  {
    titulo: 'Licencia por Casamiento',
    destacado: '3 días',
    descripcion: 'Licencia legal remunerada para celebrar tu matrimonio.',
    icono: 'rings',
  },
  {
    titulo: 'Licencias por Duelo',
    destacado: '3 días',
    descripcion: 'Por fallecimiento de padres, hijos, cónyuges, hermanos y abuelos.',
    icono: 'shield',
  },
  {
    titulo: 'Nacimiento de Hijo',
    destacado: '18 semanas / 14 días',
    descripcion: 'Maternidad: 18 semanas ininterrumpidas. Paternidad: 14 días corridos.',
    icono: 'baby',
  },
  {
    titulo: 'Estudios Médicos Preventivos',
    destacado: '2 veces al año',
    descripcion: 'Licencia para estudios preventivos: Mamografía, Pap, Cáncer de próstata y colon.',
    icono: 'stethoscope',
  },
]

export const MESES_ANIO: string[] = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
]

export const HITOS_COMPENSACION: HitoCompensacion[] = [
  {
    mes: 'Marzo',
    indiceMes: 2,
    titulo: 'Ajustes de Salarios Niveles Gerenciales y Cargos Clave',
    descripcion: 'Revisión y actualización salarial enfocada en niveles gerenciales y posiciones clave.',
    etiqueta: 'Revisión Gerencial',
  },
  {
    mes: 'Mayo',
    indiceMes: 4,
    titulo: 'Pago de Bonos por Resultado de Objetivos',
    descripcion: 'Reconocimiento económico anual vinculado al cumplimiento de metas y resultados.',
    etiqueta: 'Bono Anual',
  },
  {
    mes: 'Julio',
    indiceMes: 6,
    titulo: 'Ajustes del Salario Mínimo, Mandos Medios y Operativo',
    descripcion: 'Actualización correspondiente al salario mínimo legal, mandos medios y equipo operativo.',
    etiqueta: 'Ajuste Operativo',
  },
  {
    mes: 'Octubre',
    indiceMes: 9,
    titulo: 'Análisis Salarial para el Siguiente Año',
    descripcion: 'Planificación estratégica y proyección de compensaciones para el próximo ciclo.',
    etiqueta: 'Planificación',
  },
  {
    mes: 'Diciembre',
    indiceMes: 11,
    titulo: 'Pago de Aguinaldo',
    descripcion: 'Acreditación anual del aguinaldo correspondiente al cierre del ejercicio.',
    etiqueta: 'Aguinaldo',
  },
]

export const GERENTE_GENERAL = {
  cargo: 'GERENTE GENERAL',
  nombre: 'Santiago Lantermino',
}

export const MIEMBROS_ORGANIGRAMA: MiembroOrganigrama[] = [
  { cargo: 'Gerente Mariscal', nombre: 'Walter Carciotto', grupo: 'shoppings' },
  { cargo: 'Gerente Mariano', nombre: 'Inés Giménez', grupo: 'shoppings' },
  { cargo: 'Gerente Plaza Norte', nombre: 'Saúl Benítez', grupo: 'shoppings' },
  { cargo: 'Gerente de Marketing y Comercial', nombre: 'Ricardo Gauto', grupo: 'corporativo' },
  { cargo: 'Gerente de Comercialización', nombre: 'Jimena López', grupo: 'corporativo' },
  { cargo: 'Gerente de TIS', nombre: 'Christian Gehre', grupo: 'corporativo' },
  { cargo: 'Gerente de Arquitectura Comercial e Imagen', nombre: 'Alejandra Power', grupo: 'corporativo' },
  { cargo: 'Gerente de Adm. y Finanzas', nombre: 'Rodrigo Vargas', grupo: 'corporativo' },
  { cargo: 'Jefe de D.O. – RR.HH.', nombre: 'Fernando Martínez', grupo: 'corporativo' },
  {
    cargo: 'Encargado de Legales',
    nombre: 'Hans Batschek',
    grupo: 'legales',
    reporteAdicional: 'Reporte matricial AZETA',
  },
]
