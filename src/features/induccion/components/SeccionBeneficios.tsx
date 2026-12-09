import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Award,
  Baby,
  BookOpen,
  Cake,
  Dumbbell,
  Gem,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react'
import { EncabezadoSeccion } from '../../../componentes/ui/EncabezadoSeccion'
import { cn } from '../../../utils/cn'
import { BENEFICIOS_PENTA, LICENCIAS_LEGALES } from '../data/contenidoPenta'
import type { BeneficioItem } from '../types/induccion'

const PESTANA_BENEFICIO = {
  BENEFICIOS: 'beneficios',
  LICENCIAS: 'licencias',
} as const

type PestanaBeneficio = (typeof PESTANA_BENEFICIO)[keyof typeof PESTANA_BENEFICIO]

const renderIconoBeneficio = (icono: BeneficioItem['icono']): ReactNode => {
  const clase = 'h-6 w-6 text-[#133263]'
  switch (icono) {
    case 'cake':
      return <Cake className={clase} />
    case 'heart':
      return <HeartPulse className={clase} />
    case 'book':
      return <BookOpen className={clase} />
    case 'award':
      return <Award className={clase} />
    case 'baby':
      return <Baby className={clase} />
    case 'shield':
      return <ShieldCheck className={clase} />
    case 'rings':
      return <Gem className={clase} />
    case 'stethoscope':
      return <Stethoscope className={clase} />
    case 'dumbbell':
      return <Dumbbell className={clase} />
  }
}

export const SeccionBeneficios = () => {
  const [pestana, setPestana] = useState<PestanaBeneficio>(PESTANA_BENEFICIO.BENEFICIOS)

  const lista = pestana === PESTANA_BENEFICIO.BENEFICIOS ? BENEFICIOS_PENTA : LICENCIAS_LEGALES

  return (
    <section
      id="beneficios"
      className="relative scroll-mt-28 overflow-hidden bg-gradient-to-b from-[#f3f6fc] via-[#edf1fa]/70 to-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EncabezadoSeccion
          etiqueta="Bienestar y Cuidado"
          titulo="Beneficios y Licencias"
          subtitulo="Acompañamos tu vida profesional y personal con beneficios exclusivos de Penta y respaldo legal."
        />

        <div className="mx-auto mb-12 flex w-fit rounded-full border border-[#c5d3eb] bg-white p-1.5 shadow-sm">
          <button
            type="button"
            onClick={() => setPestana(PESTANA_BENEFICIO.BENEFICIOS)}
            className={cn(
              'cursor-pointer rounded-full px-6 py-2.5 text-sm font-bold transition-all',
              pestana === PESTANA_BENEFICIO.BENEFICIOS
                ? 'bg-[#0c2244] text-white shadow-sm'
                : 'text-[#133263] hover:bg-[#f3f6fc]',
            )}
          >
            Beneficios Penta ({BENEFICIOS_PENTA.length})
          </button>
          <button
            type="button"
            onClick={() => setPestana(PESTANA_BENEFICIO.LICENCIAS)}
            className={cn(
              'cursor-pointer rounded-full px-6 py-2.5 text-sm font-bold transition-all',
              pestana === PESTANA_BENEFICIO.LICENCIAS
                ? 'bg-[#0c2244] text-white shadow-sm'
                : 'text-[#133263] hover:bg-[#f3f6fc]',
            )}
          >
            Licencias Legales ({LICENCIAS_LEGALES.length})
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={pestana}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className={cn(
              'grid grid-cols-1 gap-6',
              pestana === PESTANA_BENEFICIO.BENEFICIOS
                ? 'md:grid-cols-2 lg:grid-cols-3'
                : 'md:grid-cols-2',
            )}
          >
            {lista.map((item, idx) => (
              <motion.article
                key={item.titulo}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -6 }}
                className="group flex flex-col justify-between rounded-3xl border border-[#c5d3eb]/80 bg-white p-7 shadow-xs transition-shadow hover:border-[#1b4587]/40 hover:shadow-xl"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#edf1fa] transition-transform duration-300 group-hover:scale-110">
                      {renderIconoBeneficio(item.icono)}
                    </div>
                    <span className="rounded-full bg-[#133263]/8 px-3 py-1 text-xs font-extrabold text-[#133263]">
                      {item.destacado}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-extrabold text-[#0c2244]">{item.titulo}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.descripcion}
                  </p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
