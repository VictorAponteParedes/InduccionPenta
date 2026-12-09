import { motion } from 'framer-motion'
import { ArrowUp, CheckCircle2, PartyPopper, Sparkles } from 'lucide-react'
import { LogoPenta } from '../componentes/LogoPenta'
import { PatronArquitectonico } from '../componentes/PatronArquitectonico'
import { UNIDADES_PENTA } from '../datos/contenidoPenta'
import { useInduccionStore } from '../store/useInduccionStore'

export const SeccionCierre = () => {
  const { induccionCompletada, completarInduccion } = useInduccionStore()

  const volverArriba = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-white via-[#edf1fa] to-[#e2e8f6] pt-24">
      <div className="relative z-10 mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        {/* Mensaje de ¡Éxitos! (Diapositiva 14) */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-4xl rounded-[2rem] border border-white/80 bg-white/80 p-8 text-center shadow-xl shadow-[#0c2244]/5 backdrop-blur-md sm:p-14"
        >
          <p className="text-xs font-extrabold tracking-[0.25em] text-[#1b4587] uppercase sm:text-sm">
            A partir de este momento...
          </p>

          <h2 className="mt-4 bg-gradient-to-r from-[#0c2244] via-[#1b4587] to-[#0c2244] bg-clip-text text-5xl font-extrabold tracking-tight text-transparent sm:text-6xl lg:text-7xl">
            ¡¡ÉXITOS!!
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base font-bold tracking-wide text-[#0c2244] uppercase sm:text-xl">
            En tus labores y en el proceso de entrenamiento
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={completarInduccion}
              className={`inline-flex cursor-pointer items-center gap-2.5 rounded-full px-8 py-4 text-sm font-bold shadow-lg transition-all ${
                induccionCompletada
                  ? 'bg-emerald-600 text-white shadow-emerald-600/25'
                  : 'bg-[#0c2244] text-white shadow-[#0c2244]/25 hover:-translate-y-0.5 hover:bg-[#1b4587]'
              }`}
            >
              {induccionCompletada ? (
                <>
                  <PartyPopper className="h-5 w-5" />
                  <span>¡Inducción completada! Bienvenido/a a Penta</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-5 w-5" />
                  <span>Marcar inducción como completada</span>
                </>
              )}
            </motion.button>

            <button
              type="button"
              onClick={volverArriba}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#133263]/20 bg-white px-6 py-4 text-sm font-semibold text-[#0c2244] transition hover:bg-[#f3f6fc]"
            >
              <ArrowUp className="h-4 w-4" />
              <span>Volver al inicio</span>
            </button>
          </div>
        </motion.div>

        {/* ¡Gracias! + Logo + Strip de las 10 marcas (Diapositiva 15) */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 text-3xl font-extrabold text-[#133263] sm:text-4xl">
            <Sparkles className="h-6 w-6 text-[#285cb0]" />
            <span>¡Gracias!</span>
          </div>

          <div className="mt-6 flex justify-center">
            <LogoPenta tamanio="md" />
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {UNIDADES_PENTA.map((u) => (
              <span
                key={u.numero}
                className="rounded-full border border-[#133263]/15 bg-white/75 px-4 py-1.5 text-xs font-bold text-[#133263] shadow-2xs backdrop-blur-xs"
              >
                {u.nombre}
              </span>
            ))}
          </div>

          <p className="mt-8 text-xs text-[#133263]/60">
            PENTA S.A. · Grupo AZETA · Portal de Inducción Corporativa
          </p>
        </div>
      </div>

      {/* Banda arquitectónica inferior característica del PDF */}
      <PatronArquitectonico variante="banda" />
    </footer>
  )
}
