import { motion } from 'framer-motion'
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardList,
  Clock,
  ExternalLink,
  FileCheck2,
  FileSignature,
  HeartHandshake,
  MapPin,
  Sparkles,
  Stethoscope,
  UtensilsCrossed,
} from 'lucide-react'
import { EncabezadoSeccion } from '../componentes/EncabezadoSeccion'
import { LogoPenta } from '../componentes/LogoPenta'
import { PatronArquitectonico } from '../componentes/PatronArquitectonico'
import {
  DOCUMENTOS_ADMISION,
  DOCUMENTOS_ENTREGA,
  EMPRESAS_GRUPO_AZETA,
  INFO_EXAMEN_MEDICO,
  INFO_OFICINA,
} from '../datos/contenidoPreIngreso'
import { useInduccionStore } from '../store/useInduccionStore'

export const VistaPreIngreso = () => {
  const setVistaActiva = useInduccionStore((state) => state.setVistaActiva)

  return (
    <div className="bg-white text-[#0c2244]">
      {/* 1. Hero de Bienvenida Pre-Ingreso */}
      <section
        id="pre-bienvenida"
        className="relative flex min-h-[88vh] scroll-mt-28 flex-col justify-center overflow-hidden bg-gradient-to-br from-[#e2e8f6] via-[#edf1fa] to-white pt-28 pb-16"
      >
        <PatronArquitectonico variante="hero" />

        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65 }}
              className="mb-7 flex justify-center"
            >
              <LogoPenta tamanio="md" animado />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#133263]/15 bg-white/85 px-4 py-1.5 text-xs font-bold tracking-widest text-[#133263] uppercase shadow-xs backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#285cb0]" />
              <span>Paso 1 · Guía de Pre-Ingreso y Primer Día</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.25 }}
              className="text-4xl font-extrabold tracking-tight text-[#0c2244] sm:text-5xl lg:text-6xl"
            >
              ¡Te damos la bienvenida a la familia PENTA S.A.!
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.4 }}
              className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#133263]/85 sm:text-lg"
            >
              Nos encanta que formes parte del equipo y queremos que tu primer día sea increíble.
              Aquí tenés todo lo que te espera, las ubicaciones clave y la documentación que vas a
              necesitar para arrancar con todo esta nueva aventura con nosotros.
            </motion.p>

            {/* Resumen de los 3 pasos rápidos */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.55 }}
              className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-4 sm:grid-cols-3"
            >
              <a
                href="#pre-oficina"
                className="group rounded-2xl border border-white/80 bg-white/80 p-5 text-left shadow-sm backdrop-blur-md transition hover:-translate-y-1 hover:border-[#285cb0]/40 hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf1fa] text-[#1b4587]">
                  <MapPin className="h-5 w-5" />
                </div>
                <p className="mt-3 text-base font-extrabold text-[#0c2244]">1. Nuestras Oficinas</p>
                <p className="mt-1 text-xs text-slate-600">
                  4to piso Centro de Convenciones del Mariscal + Google Maps
                </p>
              </a>

              <a
                href="#pre-examen"
                className="group rounded-2xl border border-white/80 bg-white/80 p-5 text-left shadow-sm backdrop-blur-md transition hover:-translate-y-1 hover:border-[#285cb0]/40 hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf1fa] text-[#1b4587]">
                  <Stethoscope className="h-5 w-5" />
                </div>
                <p className="mt-3 text-base font-extrabold text-[#0c2244]">2. Examen en EPEM</p>
                <p className="mt-1 text-xs text-slate-600">
                  Ayuno de 12 hs, horarios de atención y cómo llegar sin perderte
                </p>
              </a>

              <a
                href="#pre-documentos"
                className="group rounded-2xl border border-white/80 bg-white/80 p-5 text-left shadow-sm backdrop-blur-md transition hover:-translate-y-1 hover:border-[#285cb0]/40 hover:shadow-md"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#edf1fa] text-[#1b4587]">
                  <ClipboardList className="h-5 w-5" />
                </div>
                <p className="mt-3 text-base font-extrabold text-[#0c2244]">
                  3. Documentación ({DOCUMENTOS_ENTREGA.length})
                </p>
                <p className="mt-1 text-xs text-slate-600">
                  Lista de originales y fotocopias que debés presentar al ingresar
                </p>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. ¿Quiénes Somos? + Grupo AZETA + Ubicación de Oficinas */}
      <section id="pre-oficina" className="scroll-mt-28 bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <EncabezadoSeccion
            etiqueta="Somos AZETA"
            titulo="¿Quiénes Somos?"
            subtitulo="Somos una desarrolladora, administradora, comercializadora y operadora de centros urbanos comerciales de AZETA, grupo económico con más de 70 años de experiencia en diferentes sectores de la economía."
          />

          {/* Tarjeta de Ubicación de Oficinas */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="mb-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#c5d3eb] bg-gradient-to-br from-[#0c2244] to-[#133263] p-7 text-white shadow-xl sm:flex-row sm:items-center sm:p-10"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                <Building2 className="h-7 w-7 text-[#c5d3eb]" />
              </div>
              <div>
                <span className="text-xs font-bold tracking-widest text-[#c5d3eb] uppercase">
                  Oficinas Administrativas
                </span>
                <h3 className="mt-1 text-xl font-extrabold sm:text-2xl">
                  {INFO_OFICINA.lugar}
                </h3>
                <p className="mt-1.5 text-sm text-slate-200">{INFO_OFICINA.direccion}</p>
              </div>
            </div>

            <a
              href={INFO_OFICINA.urlMaps}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-white px-6 py-3.5 text-sm font-extrabold text-[#0c2244] shadow-md transition hover:-translate-y-0.5 hover:bg-[#e2e8f6]"
            >
              <MapPin className="h-4 w-4 text-[#1b4587]" />
              <span>Abrir en Google Maps</span>
              <ExternalLink className="h-3.5 w-3.5 opacity-70" />
            </a>
          </motion.div>

          {/* Empresas del Grupo AZETA */}
          <div className="rounded-3xl border border-[#c5d3eb]/80 bg-[#f8faff] p-6 sm:p-8">
            <p className="text-center text-xs font-extrabold tracking-[0.25em] text-[#1b4587] uppercase">
              Empresas que forman parte de Somos AZETA
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
              {EMPRESAS_GRUPO_AZETA.map((empresa) => (
                <span
                  key={empresa}
                  className="rounded-full border border-[#c5d3eb] bg-white px-4 py-1.5 text-xs font-bold text-[#0c2244] shadow-2xs transition hover:border-[#1b4587] hover:bg-[#edf1fa]"
                >
                  {empresa}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Examen Médico Admisional — Clínica de EPEM */}
      <section
        id="pre-examen"
        className="scroll-mt-28 bg-gradient-to-b from-[#f3f6fc] via-[#edf1fa]/70 to-white py-24 sm:py-28"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <EncabezadoSeccion
            etiqueta="A tener en cuenta"
            titulo="Examen Médico Admisional"
            subtitulo="Antes de unirte al equipo, realizaremos tu examen médico admisional en la Clínica de EPEM."
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {/* Ayuno */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-3xl border border-[#c5d3eb] bg-white p-7 shadow-xs"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700">
                <UtensilsCrossed className="h-6 w-6" />
              </div>
              <p className="mt-5 text-xs font-bold tracking-widest text-amber-700 uppercase">
                Preparación Obligatoria
              </p>
              <h3 className="mt-1 text-2xl font-extrabold text-[#0c2244]">
                {INFO_EXAMEN_MEDICO.ayunoHoras}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {INFO_EXAMEN_MEDICO.ultimaIngesta}. El examen se realiza presencialmente en la
                clínica.
              </p>
            </motion.article>

            {/* Horarios */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="rounded-3xl border border-[#c5d3eb] bg-white p-7 shadow-xs"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#edf1fa] text-[#1b4587]">
                <Clock className="h-6 w-6" />
              </div>
              <p className="mt-5 text-xs font-bold tracking-widest text-[#285cb0] uppercase">
                Horarios de Atención
              </p>
              <h3 className="mt-1 text-2xl font-extrabold text-[#0c2244]">Por orden de llegada</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700">
                <li className="font-semibold">{INFO_EXAMEN_MEDICO.horariosSemana}</li>
                <li className="font-semibold">{INFO_EXAMEN_MEDICO.horariosSabado}</li>
                <li className="pt-1 text-xs text-slate-500">
                  Los resultados se envían directamente a la empresa (Penta).
                </li>
              </ul>
            </motion.article>

            {/* Dirección y Mapa */}
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.16 }}
              className="flex flex-col justify-between rounded-3xl border border-[#133263]/20 bg-gradient-to-br from-[#133263] to-[#0c2244] p-7 text-white shadow-lg"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 text-white">
                  <Stethoscope className="h-6 w-6" />
                </div>
                <p className="mt-5 text-xs font-bold tracking-widest text-[#c5d3eb] uppercase">
                  Ubicación
                </p>
                <h3 className="mt-1 text-2xl font-extrabold">{INFO_EXAMEN_MEDICO.clinica}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  {INFO_EXAMEN_MEDICO.direccion}
                </p>
              </div>

              <a
                href={INFO_EXAMEN_MEDICO.urlMaps}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-extrabold text-[#0c2244] transition hover:bg-[#e2e8f6]"
              >
                <MapPin className="h-4 w-4 text-[#1b4587]" />
                <span>Llegar sin perderte (Maps)</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-70" />
              </a>
            </motion.article>
          </div>
        </div>
      </section>

      {/* 4. Lista de Documentos Requeridos (Solo lectura) */}
      <section id="pre-documentos" className="scroll-mt-28 bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <EncabezadoSeccion
            etiqueta="Documentación Requerida"
            titulo="¿Qué Documentos Debo Entregar?"
            subtitulo="Te detallamos los 7 documentos que debés reunir y presentar al momento de tu ingreso en Penta."
          />

          <div className="rounded-3xl border border-[#c5d3eb] bg-gradient-to-b from-[#f8faff] to-white p-6 shadow-md sm:p-8">
            <ul className="space-y-3">
              {DOCUMENTOS_ENTREGA.map((doc, idx) => (
                <motion.li
                  key={doc.id}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-[#c5d3eb]/80 bg-white px-5 py-4 shadow-2xs"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#edf1fa] text-[#1b4587]">
                      <FileCheck2 className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-bold text-[#0c2244] sm:text-base">
                      {doc.nombre}
                    </span>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase ${
                      doc.formato === 'Original'
                        ? 'bg-[#133263]/10 text-[#133263]'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {doc.formato}
                  </span>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Documentos de Admisión + Cierre con transición a Inducción */}
      <section
        id="pre-admision"
        className="relative scroll-mt-28 overflow-hidden bg-gradient-to-b from-[#f3f6fc] via-[#edf1fa] to-[#e2e8f6] pt-24"
      >
        <div className="mx-auto max-w-5xl px-4 pb-20 sm:px-6 lg:px-8">
          <EncabezadoSeccion
            etiqueta="En tu Primer Día"
            titulo="Documentos de Admisión"
            subtitulo="Cuando te presentes en Penta, te acompañaremos con la firma de documentos de ingreso."
          />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {DOCUMENTOS_ADMISION.map((doc) => (
              <div
                key={doc.titulo}
                className="flex items-start gap-4 rounded-3xl border border-white/80 bg-white/85 p-7 shadow-sm backdrop-blur-md"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#133263] text-white">
                  <FileSignature className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-[#0c2244]">{doc.titulo}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{doc.detalle}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-center justify-center gap-3 rounded-2xl border border-[#1b4587]/20 bg-white/70 p-4 text-center text-sm font-medium text-[#133263]">
            <HeartHandshake className="h-5 w-5 shrink-0 text-[#285cb0]" />
            <span>
              No te preocupes, estaremos contigo durante todo este proceso para aclarar todas tus
              dudas.
            </span>
          </div>

          {/* Tarjeta final: ¡Muchas Gracias! + Pasar a la Inducción Corporativa */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-14 rounded-[2rem] border border-white/80 bg-white/90 p-8 text-center shadow-xl sm:p-12"
          >
            <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-widest text-[#285cb0] uppercase">
              <CheckCircle2 className="h-4 w-4" />
              <span>¡Todo listo para arrancar!</span>
            </div>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#0c2244] sm:text-5xl">
              ¡Muchas Gracias!
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
              ¿Querés ir conociendo nuestra cultura, los beneficios, el organigrama y los pilares de
              Penta? Pasá ahora a la Inducción Corporativa.
            </p>

            <button
              type="button"
              onClick={() => setVistaActiva('induccion')}
              className="group mt-8 inline-flex cursor-pointer items-center gap-3 rounded-full bg-[#0c2244] px-8 py-4 text-sm font-bold text-white shadow-lg shadow-[#0c2244]/25 transition-all hover:-translate-y-0.5 hover:bg-[#1b4587]"
            >
              <span>Ir a la Inducción Corporativa</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>

        <PatronArquitectonico variante="banda" />
      </section>
    </div>
  )
}
