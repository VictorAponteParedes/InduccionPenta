import type { SeccionNav } from '../../../types/portal'
import {
  FORMATO_DOCUMENTO,
  type DocumentoAdmision,
  type DocumentoEntrega,
  type InfoExamenMedico,
  type InfoOficina,
} from '../types/preIngreso'

export const SECCIONES_PRE_INGRESO: readonly SeccionNav[] = [
  { id: 'pre-bienvenida', etiqueta: 'Bienvenida' },
  { id: 'pre-oficina', etiqueta: 'Oficina' },
  { id: 'pre-examen', etiqueta: 'Examen EPEM' },
  { id: 'pre-documentos', etiqueta: 'Documentos' },
  { id: 'pre-admision', etiqueta: 'Día de Ingreso' },
]

export const EMPRESAS_GRUPO_AZETA: readonly string[] = [
  'PENTA AZETA',
  'ABC',
  'FERREX',
  'Azeta Mandatos y Servicios S.A.',
  'Inmobiliaria del Este',
  'Azenta',
  'Vanguardia',
  'PIP',
  'Plaza Norte',
  'Banco Atlas',
  'Central Mariscal',
  'Centro de Convenciones Mariscal',
  'Shopping Mariano',
  'Abasto Este',
  'Atlas Center',
  'Atlas Seguros',
  'NA',
  'Biggie Express',
  'Avanza',
  'Abasto Norte',
  'Shopping Mariscal',
  'Personal',
  'Biggie Farma',
  'DelSol',
  'Mercurio S.A.',
  'Atlas Inversiones',
]

export const INFO_OFICINA: InfoOficina = {
  lugar: '4to piso del Centro de Convenciones del Mariscal',
  direccion: 'Dr. Eulogio Estigarribia y Charles de Gaulle, Asunción',
  urlMaps:
    'https://www.google.com/maps/search/?api=1&query=Centro+de+Convenciones+del+Mariscal+Dr.+Eulogio+Estigarribia+y+Charles+de+Gaulle+Asuncion',
}

export const INFO_EXAMEN_MEDICO: InfoExamenMedico = {
  clinica: 'Clínica de EPEM',
  ayunoHoras: '12 horas de ayuno',
  ultimaIngesta: 'Última ingesta de alimentos livianos hasta las 20:00 hs',
  horariosSemana: 'Lunes a viernes: 07:00 a 10:00 hs',
  horariosSabado: 'Sábados: 07:00 a 09:00 hs',
  modalidad: 'Se atiende por orden de llegada. Los resultados se envían directamente a Penta.',
  direccion: 'Avda. Brasilia N° 355 casi El Dorado, Asunción',
  urlMaps:
    'https://www.bing.com/maps?&mepi=0~~Embedded~Address_Link&ty=18&q=EPEM&ss=ypid.YNB39F08D027D8A2ED&ppois=-25.289113998413086_-57.60260009765625_EPEM_YNB39F08D027D8A2ED~&cp=-25.289114~-57.6026&v=2&sV=1&FORM=MPSRPL',
}

export const DOCUMENTOS_ENTREGA: readonly DocumentoEntrega[] = [
  { id: 'antecedente-policial', nombre: 'Antecedente policial', formato: FORMATO_DOCUMENTO.ORIGINAL },
  { id: 'antecedente-judicial', nombre: 'Antecedente judicial', formato: FORMATO_DOCUMENTO.ORIGINAL },
  {
    id: 'vida-residencia',
    nombre: 'Certificado de vida y residencia',
    formato: FORMATO_DOCUMENTO.ORIGINAL,
  },
  { id: 'certificado-trabajo', nombre: 'Certificado de trabajo', formato: FORMATO_DOCUMENTO.FOTOCOPIA },
  { id: 'certificado-estudios', nombre: 'Certificado de estudios', formato: FORMATO_DOCUMENTO.FOTOCOPIA },
  { id: 'cedula', nombre: 'Fotocopia de cédula', formato: FORMATO_DOCUMENTO.FOTOCOPIA },
  { id: 'servicio-basico', nombre: 'Fotocopia de servicio básico', formato: FORMATO_DOCUMENTO.FOTOCOPIA },
]

export const DOCUMENTOS_ADMISION: readonly DocumentoAdmision[] = [
  {
    titulo: 'Solicitud de empleo',
    detalle: 'Formulario oficial de ingreso que completaremos juntos en tu llegada.',
  },
  {
    titulo: 'Registro de firmas',
    detalle: 'Validación administrativa para tus gestiones como colaborador de Penta.',
  },
]
