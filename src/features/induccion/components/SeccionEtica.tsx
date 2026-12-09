import { motion } from 'framer-motion'
import { AlertCircle, Check, Copy, Lock, Mail, MessageCircle, ShieldAlert } from 'lucide-react'
import { EncabezadoSeccion } from '../../../componentes/ui/EncabezadoSeccion'
import { useCopiarTexto } from '../../../hooks/useCopiarTexto'

export const SeccionEtica = () => {
  const { claveCopiada, errorCopia, copiar } = useCopiarTexto(2200)

  return (
    <section
      id="etica"
      className="relative scroll-mt-28 overflow-hidden bg-[#071326] py-24 text-white sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#285cb0]/20 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <EncabezadoSeccion
          etiqueta="SomosAZETA"
          titulo="Código de Ética"
          subtitulo="En Grupo Azeta tenemos un código de ética y contamos con un Canal de Denuncias seguro y confidencial."
          oscuro
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-white/10 to-white/5 p-8 shadow-2xl backdrop-blur-md sm:p-10"
        >
          <div className="flex flex-col items-start justify-between gap-6 border-b border-white/10 pb-8 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#285cb0]/30 ring-1 ring-white/20">
                <ShieldAlert className="h-7 w-7 text-white" />
              </div>
              <div>
                <p className="text-xs font-bold tracking-widest text-[#c5d3eb] uppercase">
                  Canales Habilitados
                </p>
                <h3 className="mt-1 text-2xl font-extrabold">
                  Canal de Denuncias Seguro y Confidencial
                </h3>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-4 py-1.5 text-xs font-bold text-emerald-200">
              <Lock className="h-3.5 w-3.5" />
              <span>100% Confidencial</span>
            </div>
          </div>

          {errorCopia && (
            <div
              role="alert"
              className="mt-6 flex items-center gap-2 rounded-xl border border-amber-400/30 bg-amber-500/15 px-4 py-3 text-xs font-medium text-amber-200"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{errorCopia}</span>
            </div>
          )}

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0c2244]/70 p-6">
              <div>
                <div className="flex items-center gap-3 text-emerald-300">
                  <MessageCircle className="h-6 w-6" />
                  <span className="text-xs font-bold tracking-wider uppercase">Solo WhatsApp</span>
                </div>
                <p className="mt-3 text-2xl font-extrabold tracking-tight text-white">
                  +595 976 997 300
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  Mensajería confidencial habilitada para reportes.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                <a
                  href="https://wa.me/595976997300"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Abrir WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => void copiar('+595 976 997 300', 'wa')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20"
                >
                  {claveCopiada === 'wa' ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-300" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copiar número</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0c2244]/70 p-6">
              <div>
                <div className="flex items-center gap-3 text-[#c5d3eb]">
                  <Mail className="h-6 w-6" />
                  <span className="text-xs font-bold tracking-wider uppercase">
                    Correo Electrónico
                  </span>
                </div>
                <p className="mt-3 text-xl font-extrabold break-all text-white sm:text-2xl">
                  denuncias@azeta.com.py
                </p>
                <p className="mt-1 text-xs text-slate-300">
                  Canal directo y reservado de integridad corporativa.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                <a
                  href="mailto:denuncias@azeta.com.py"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#285cb0] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#3d75cc]"
                >
                  <Mail className="h-4 w-4" />
                  <span>Enviar correo</span>
                </a>
                <button
                  type="button"
                  onClick={() => void copiar('denuncias@azeta.com.py', 'mail')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20"
                >
                  {claveCopiada === 'mail' ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-300" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Copiar correo</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
