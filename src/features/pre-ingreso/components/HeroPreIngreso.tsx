import { motion } from 'framer-motion'
import { ClipboardList, MapPin, Sparkles, Stethoscope } from 'lucide-react'
import { LogoPenta } from '../../../componentes/ui/LogoPenta'
import { PatronArquitectonico } from '../../../componentes/ui/PatronArquitectonico'
import { DOCUMENTOS_ENTREGA } from '../data/contenidoPreIngreso'

export const HeroPreIngreso = () => {
  return (
    <section
      id="pre-bienvenida"
      className="relative flex min-h-[88vh] scroll-mt-24 flex-col justify-center overflow-hidden bg-gradient-to-br from-[#e2e8f6] via-[#edf1fa] to-white pt-24 pb-16 sm:pt-28"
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
            Te damos la bienvenida a nuestro equipo. Hemos preparado esta guía con información
            relevante para tu incorporación, incluyendo ubicaciones importantes, documentación
            requerida y detalles sobre tu primer día. Queremos acompañarte en este inicio y hacer
            que tu experiencia sea lo más sencilla y agradable posible.
          </motion.p>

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
  )
}
