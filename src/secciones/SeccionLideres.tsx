import { motion } from 'framer-motion'
import { Check, Flag } from 'lucide-react'
import { EncabezadoSeccion } from '../componentes/EncabezadoSeccion'
import { PERFIL_LIDERES } from '../datos/contenidoPenta'

export const SeccionLideres = () => {
  return (
    <section id="lideres" className="relative bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <EncabezadoSeccion
          etiqueta="Cultura de Liderazgo"
          titulo="Perfil Líderes Penta"
          subtitulo="Seis competencias clave que definen cómo trabajamos, colaboramos y crecemos juntos."
        />

        <div className="relative">
          {/* Eje central vertical en desktop */}
          <div
            aria-hidden="true"
            className="absolute top-12 bottom-6 left-1/2 hidden w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-[#133263] via-[#c5d3eb] to-[#e2e8f6] md:block"
          />

          {/* Medallón superior con bandera (como en la diapositiva 5) */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            className="relative z-10 mx-auto mb-10 flex h-16 w-16 items-center justify-center rounded-full border-4 border-white bg-[#133263] text-white shadow-lg"
          >
            <Flag className="h-7 w-7" />
          </motion.div>

          <div className="space-y-6 md:space-y-8">
            {PERFIL_LIDERES.map((atributo, index) => {
              const esIzquierda = index % 2 === 0
              return (
                <motion.div
                  key={atributo.numero}
                  initial={{ opacity: 0, x: esIzquierda ? -28 : 28 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: index * 0.06 }}
                  className={`relative grid grid-cols-1 items-center gap-4 md:grid-cols-2 ${
                    esIzquierda ? '' : 'md:text-left'
                  }`}
                >
                  {/* Número central en desktop */}
                  <div className="z-10 hidden md:absolute md:left-1/2 md:flex md:h-11 md:w-11 md:-translate-x-1/2 md:items-center md:justify-center md:rounded-full md:border-4 md:border-white md:bg-[#e2e8f6] md:text-base md:font-extrabold md:text-[#133263] md:shadow-md">
                    {atributo.numero}
                  </div>

                  {/* Tarjeta */}
                  <div
                    className={`${
                      esIzquierda ? 'md:col-start-1 md:pr-12' : 'md:col-start-2 md:pl-12'
                    }`}
                  >
                    <div className="group rounded-3xl border border-[#c5d3eb]/80 bg-gradient-to-br from-white to-[#f8faff] p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#1b4587]/40 hover:shadow-lg sm:p-7">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#133263] text-sm font-extrabold text-white md:hidden">
                          {atributo.numero}
                        </span>
                        <h3 className="text-xl font-extrabold text-[#133263] sm:text-2xl">
                          {atributo.titulo}
                        </h3>
                      </div>

                      <ul className="mt-4 space-y-2.5">
                        {atributo.puntos.map((punto) => (
                          <li
                            key={punto}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700 sm:text-[15px]"
                          >
                            <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#e2e8f6] text-[#1b4587]">
                              <Check className="h-3 w-3" />
                            </span>
                            <span>{punto}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
