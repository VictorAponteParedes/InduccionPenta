import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CalendarDays, Sparkles } from 'lucide-react'
import { EncabezadoSeccion } from '../componentes/EncabezadoSeccion'
import { HITOS_COMPENSACION, MESES_ANIO } from '../datos/contenidoPenta'

export const SeccionCompensacion = () => {
  const [hitoActivoMes, setHitoActivoMes] = useState<string>(HITOS_COMPENSACION[0].mes)

  const hitoActivo =
    HITOS_COMPENSACION.find((h) => h.mes === hitoActivoMes) ?? HITOS_COMPENSACION[0]

  return (
    <section id="compensacion" className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EncabezadoSeccion
          etiqueta="Planificación Anual"
          titulo="Timeline Anual de Compensación"
          subtitulo="Conocé los hitos clave de revisiones salariales, bonos y aguinaldo a lo largo del año en Penta."
        />

        {/* Línea de tiempo horizontal de los 12 meses */}
        <div className="rounded-3xl border border-[#c5d3eb] bg-gradient-to-b from-[#f8faff] to-white p-6 shadow-sm sm:p-10">
          <div className="overflow-x-auto pb-4">
            <div className="min-w-[760px]">
              {/* Barra de meses */}
              <div className="relative grid grid-cols-12 gap-2 pt-8 pb-4">
                {/* Línea conectora */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-4 top-[54px] h-2 rounded-full bg-gradient-to-r from-[#1b4587] via-[#285cb0] to-[#133263]"
                />

                {MESES_ANIO.map((mes) => {
                  const hito = HITOS_COMPENSACION.find((h) => h.mes === mes)
                  const seleccionado = hito?.mes === hitoActivoMes

                  return (
                    <div key={mes} className="relative flex flex-col items-center">
                      {hito ? (
                        <button
                          type="button"
                          onClick={() => setHitoActivoMes(hito.mes)}
                          className="group relative z-10 flex cursor-pointer flex-col items-center focus:outline-none"
                        >
                          <span
                            className={`mb-2 rounded-full px-2.5 py-0.5 text-[10px] font-bold whitespace-nowrap transition-all ${
                              seleccionado
                                ? 'bg-[#0c2244] text-white shadow-md'
                                : 'bg-[#e2e8f6] text-[#133263] group-hover:bg-[#1b4587] group-hover:text-white'
                            }`}
                          >
                            {hito.etiqueta}
                          </span>

                          <motion.span
                            whileHover={{ scale: 1.2 }}
                            className={`flex h-7 w-7 items-center justify-center rounded-full border-4 border-white shadow-md transition-colors ${
                              seleccionado
                                ? 'bg-[#285cb0] ring-4 ring-[#285cb0]/25'
                                : 'bg-[#0c2244]'
                            }`}
                          >
                            <span className="h-2 w-2 rounded-full bg-white" />
                          </motion.span>
                        </button>
                      ) : (
                        <div className="relative z-10 mt-[29px] h-3.5 w-3.5 rounded-full border-2 border-white bg-[#c5d3eb]" />
                      )}

                      <span
                        className={`mt-3 text-xs font-semibold ${
                          hito
                            ? seleccionado
                              ? 'font-extrabold text-[#0c2244]'
                              : 'text-[#1b4587]'
                            : 'text-slate-400'
                        }`}
                      >
                        {mes.slice(0, 3)}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Tarjeta destacada del hito activo */}
          <div className="mt-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={hitoActivo.mes}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-[#0c2244] p-6 text-white shadow-lg sm:flex-row sm:items-center sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15">
                    <CalendarDays className="h-6 w-6 text-[#c5d3eb]" />
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest text-[#c5d3eb] uppercase">
                      <Sparkles className="h-3.5 w-3.5" />
                      <span>{hitoActivo.mes}</span>
                    </div>
                    <h3 className="mt-1 text-xl font-extrabold sm:text-2xl">
                      {hitoActivo.titulo}
                    </h3>
                    <p className="mt-2 text-sm text-slate-300">
                      {hitoActivo.descripcion}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Lista rápida de los 5 hitos para acceso directo */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {HITOS_COMPENSACION.map((hito) => {
              const activo = hito.mes === hitoActivoMes
              return (
                <button
                  key={hito.mes}
                  type="button"
                  onClick={() => setHitoActivoMes(hito.mes)}
                  className={`cursor-pointer rounded-2xl border p-4 text-left transition-all ${
                    activo
                      ? 'border-[#1b4587] bg-[#edf1fa] shadow-xs'
                      : 'border-slate-200 bg-white hover:border-[#c5d3eb] hover:bg-[#f8faff]'
                  }`}
                >
                  <p className="text-xs font-extrabold tracking-wider text-[#285cb0] uppercase">
                    {hito.mes}
                  </p>
                  <p className="mt-1 text-xs font-semibold leading-snug text-[#0c2244]">
                    {hito.titulo}
                  </p>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
