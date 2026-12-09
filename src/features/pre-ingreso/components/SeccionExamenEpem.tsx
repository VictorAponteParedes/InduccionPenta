import { motion } from 'framer-motion'
import { Clock, ExternalLink, MapPin, Stethoscope, UtensilsCrossed } from 'lucide-react'
import { EncabezadoSeccion } from '../../../componentes/ui/EncabezadoSeccion'
import { INFO_EXAMEN_MEDICO } from '../data/contenidoPreIngreso'

export const SeccionExamenEpem = () => {
  return (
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
              <li className="pt-1 text-xs text-slate-500">{INFO_EXAMEN_MEDICO.modalidad}</li>
            </ul>
          </motion.article>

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
  )
}
