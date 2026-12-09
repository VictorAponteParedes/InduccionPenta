import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CloudCog, DollarSign, Rocket, Users } from 'lucide-react'
import { EncabezadoSeccion } from '../componentes/EncabezadoSeccion'
import { PILARES_PENTA } from '../datos/contenidoPenta'
import type { PilarPenta } from '../tipos/induccion'

const renderIconoPilar = (icono: PilarPenta['icono']) => {
  const clase = 'h-7 w-7 text-white'
  switch (icono) {
    case 'users':
      return <Users className={clase} />
    case 'cloud':
      return <CloudCog className={clase} />
    case 'rocket':
      return <Rocket className={clase} />
    case 'dollar':
      return <DollarSign className={clase} />
  }
}

export const SeccionPilares = () => {
  const [pilarActivoId, setPilarActivoId] = useState<string>(PILARES_PENTA[0].id)

  const pilarActivo =
    PILARES_PENTA.find((p) => p.id === pilarActivoId) ?? PILARES_PENTA[0]

  return (
    <section
      id="pilares"
      className="relative overflow-hidden bg-gradient-to-b from-[#f3f6fc] via-white to-[#f3f6fc] py-24 sm:py-32"
    >
      {/* Prismas geométricos decorativos en el fondo */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 260"
        fill="none"
        className="pointer-events-none absolute -left-12 top-1/2 hidden h-96 w-80 -translate-y-1/2 opacity-20 lg:block"
      >
        <path
          d="M30 40 L130 12 L196 52 L196 196 L92 248 L12 198 L12 90 Z"
          stroke="#133263"
          strokeWidth="1.5"
        />
        <path
          d="M30 40 L108 72 L196 52 M108 72 L108 214 L196 196 M12 198 L108 214 L92 248"
          stroke="#133263"
          strokeWidth="1.2"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EncabezadoSeccion
          etiqueta="Estrategia"
          titulo="Nuestros Pilares"
          subtitulo="Cuatro columnas estratégicas que sostienen la evolución y el liderazgo de Penta. Selecciona cada pilar para explorar su enfoque."
        />

        {/* 4 Columnas cilíndricas inspiradas en la diapositiva 4 */}
        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-5 sm:gap-8 lg:grid-cols-4">
          {PILARES_PENTA.map((pilar, index) => {
            const seleccionado = pilar.id === pilarActivoId
            return (
              <motion.button
                key={pilar.id}
                type="button"
                onClick={() => setPilarActivoId(pilar.id)}
                onMouseEnter={() => setPilarActivoId(pilar.id)}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, delay: index * 0.12 }}
                whileHover={{ y: -10 }}
                className="group relative flex cursor-pointer flex-col items-center focus:outline-none"
              >
                {/* Corona con ícono sobre la columna */}
                <div
                  className={`z-10 -mb-6 flex h-14 w-14 items-center justify-center rounded-full border-2 shadow-lg transition-all duration-300 ${
                    seleccionado
                      ? 'scale-110 border-white bg-[#285cb0] shadow-[#285cb0]/40'
                      : 'border-[#c5d3eb] bg-[#133263] group-hover:bg-[#1b4587]'
                  }`}
                >
                  {renderIconoPilar(pilar.icono)}
                </div>

                {/* Cuerpo cilíndrico */}
                <div
                  className={`relative flex h-64 w-full max-w-[175px] flex-col items-center justify-between overflow-hidden rounded-[44px] px-4 pt-12 pb-8 text-center text-white transition-all duration-300 sm:h-72 ${
                    seleccionado
                      ? 'bg-gradient-to-b from-[#1b4587] via-[#0c2244] to-[#071326] shadow-2xl shadow-[#0c2244]/35 ring-2 ring-[#285cb0] ring-offset-4 ring-offset-[#f3f6fc]'
                      : 'bg-gradient-to-b from-[#133263] via-[#0c2244] to-[#071326] opacity-90 shadow-lg hover:opacity-100'
                  }`}
                >
                  {/* Brillo superior estilo cilindro 3D */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/20 to-transparent"
                  />
                  {/* Reflejo vertical */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-4 w-5 bg-gradient-to-r from-white/15 to-transparent blur-[2px]"
                  />

                  <span className="relative z-10 text-xs font-semibold tracking-widest text-[#c5d3eb] uppercase">
                    Pilar 0{index + 1}
                  </span>

                  <h3 className="relative z-10 text-lg font-extrabold leading-snug tracking-tight sm:text-xl">
                    {pilar.titulo}
                  </h3>

                  <span
                    className={`relative z-10 rounded-full px-3 py-1 text-[11px] font-semibold transition ${
                      seleccionado
                        ? 'bg-white text-[#0c2244]'
                        : 'bg-white/10 text-white/80'
                    }`}
                  >
                    {seleccionado ? 'Activo' : 'Ver detalle'}
                  </span>
                </div>
              </motion.button>
            )
          })}
        </div>

        {/* Panel de detalle dinámico del pilar seleccionado */}
        <div className="mx-auto mt-12 max-w-3xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={pilarActivo.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="rounded-3xl border border-[#c5d3eb] bg-white p-6 shadow-md sm:p-8"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold tracking-widest text-[#285cb0] uppercase">
                    {pilarActivo.subtitulo}
                  </p>
                  <h4 className="mt-1 text-2xl font-extrabold text-[#0c2244]">
                    {pilarActivo.titulo}
                  </h4>
                </div>
              </div>
              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {pilarActivo.descripcion}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
