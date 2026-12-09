import { motion } from 'framer-motion'
import { ArrowUp, CheckCircle2, FileSignature, HeartHandshake } from 'lucide-react'
import { EncabezadoSeccion } from '../../../componentes/ui/EncabezadoSeccion'
import { LogoPenta } from '../../../componentes/ui/LogoPenta'
import { PatronArquitectonico } from '../../../componentes/ui/PatronArquitectonico'
import { DOCUMENTOS_ADMISION } from '../data/contenidoPreIngreso'

export const SeccionAdmisionCierre = () => {
  const volverArriba = (): void => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <section
      id="pre-admision"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#f3f6fc] via-[#edf1fa] to-[#e2e8f6] pt-24"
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

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-14 rounded-[2rem] border border-white/80 bg-white/90 p-8 text-center shadow-xl sm:p-12"
        >
          <div className="inline-flex items-center gap-2 text-xs font-extrabold tracking-widest text-[#285cb0] uppercase">
            <CheckCircle2 className="h-4 w-4" />
            <span>¡Te esperamos!</span>
          </div>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight text-[#0c2244] sm:text-5xl">
            ¡Muchas Gracias!
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Estamos muy contentos de recibirte en la familia PENTA S.A. Ante cualquier consulta
            previa a tu ingreso, nuestro equipo de RR.HH. está a tu disposición.
          </p>

          <div className="mt-7 flex justify-center">
            <LogoPenta tamanio="sm" />
          </div>

          <button
            type="button"
            onClick={volverArriba}
            className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#133263]/20 bg-white px-6 py-3 text-sm font-semibold text-[#0c2244] transition hover:bg-[#f3f6fc]"
          >
            <ArrowUp className="h-4 w-4" />
            <span>Volver al inicio</span>
          </button>
        </motion.div>
      </div>

      <PatronArquitectonico variante="banda" />
    </section>
  )
}
