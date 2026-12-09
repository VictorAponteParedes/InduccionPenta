import type { BeneficioItem, HitoCompensacion, ItemInfoGeneral } from '../types/induccion'

export const INFO_GENERAL: readonly ItemInfoGeneral[] = [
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

export const BENEFICIOS_PENTA: readonly BeneficioItem[] = [
  {
    titulo: 'Cumpleaños',
    destacado: 'Día libre + obsequios',
    descripcion: 'Celebramos tu día especial para que lo disfrutes como prefieras.',
    icono: 'cake',
  },
  {
    titulo: 'Seguro Médico',
    destacado: 'Asismed Alta Complejidad',
    descripcion:
      'Acceso a seguro de Asismed con cobertura de Alta Complejidad a un costo preferencial.',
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
    descripcion:
      'Kits de obsequio para recién nacidos y cobertura de guardería hasta Gs. 1.000.000 de 0 a 2 años.',
    icono: 'baby',
  },
  {
    titulo: 'Ayuda por Duelo',
    destacado: 'Gs. 700.000',
    descripcion:
      'Acompañamiento económico por fallecimiento de padres, hijos, cónyuges, hermanos y abuelos.',
    icono: 'shield',
  },
  {
    titulo: 'Convenios con Gimnasios',
    destacado: 'Tarifas preferenciales',
    descripcion:
      'Acceso a convenios corporativos con gimnasios para acompañar tu salud y bienestar físico.',
    icono: 'dumbbell',
  },
]

export const LICENCIAS_LEGALES: readonly BeneficioItem[] = [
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

export const MESES_ANIO: readonly string[] = [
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

export const HITOS_COMPENSACION: readonly HitoCompensacion[] = [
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
    descripcion:
      'Actualización correspondiente al salario mínimo legal, mandos medios y equipo operativo.',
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
