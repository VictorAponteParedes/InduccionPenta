import { motion } from 'framer-motion'
import { Building2, ExternalLink, MapPin } from 'lucide-react'
import { EncabezadoSeccion } from '../../../componentes/ui/EncabezadoSeccion'
import { EMPRESAS_GRUPO_AZETA, INFO_OFICINA } from '../data/contenidoPreIngreso'

export const SeccionOficinaAzeta = () => {
  return (
    <section id="pre-oficina" className="scroll-mt-28 bg-white py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <EncabezadoSeccion
          etiqueta="Somos AZETA"
          titulo="¿Quiénes Somos?"
          subtitulo="Somos una desarrolladora, administradora, comercializadora y operadora de centros urbanos comerciales de Grupo AZETA, un grupo económico con más de 70 años de trayectoria y experiencia en diversos sectores de la economía. A través de nuestras unidades de negocio, impulsamos espacios que conectan personas, marcas y experiencias, contribuyendo al desarrollo comercial y urbano de las comunidades donde estamos presentes."
        />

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
              <h3 className="mt-1 text-xl font-extrabold sm:text-2xl">{INFO_OFICINA.lugar}</h3>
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
  )
}
