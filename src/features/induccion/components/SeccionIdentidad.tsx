import { motion } from 'framer-motion'
import { ArrowDown, Atom, Eye, Star, Target } from 'lucide-react'
import type { ReactNode } from 'react'
import { EncabezadoSeccion } from '../../../componentes/ui/EncabezadoSeccion'
import { cn } from '../../../utils/cn'
import { TARJETAS_IDENTIDAD } from '../data/contenidoPenta'
import type { TarjetaIdentidad } from '../types/induccion'

const renderIcono = (icono: TarjetaIdentidad['icono']): ReactNode => {
  const clase = 'h-8 w-8 text-[#133263]'
  switch (icono) {
    case 'target':
      return <Target className={clase} />
    case 'eye':
      return <Eye className={clase} />
    case 'atom':
      return <Atom className={clase} />
    case 'star':
      return <Star className={clase} />
  }
}

export const SeccionIdentidad = () => {
  return (
    <section id="identidad" className="relative scroll-mt-28 bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EncabezadoSeccion
          etiqueta="Quiénes somos"
          titulo="Nuestra Identidad Corporativa"
          subtitulo="Somos una desarrolladora, administradora, comercializadora y operadora de centros urbanos comerciales de AZETA."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {TARJETAS_IDENTIDAD.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className={cn(
                'group relative flex flex-col items-center rounded-3xl border p-8 text-center transition-shadow duration-300 hover:shadow-xl',
                item.destacado
                  ? 'border-[#c5d3eb] bg-gradient-to-b from-[#edf1fa] to-[#f8faff] shadow-md'
                  : 'border-[#c5d3eb]/80 bg-white shadow-xs hover:border-[#1b4587]/40',
              )}
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e2e8f6] to-white shadow-sm ring-1 ring-[#133263]/10 transition-transform duration-300 group-hover:scale-110">
                {renderIcono(item.icono)}
              </div>

              <h3 className="mt-6 text-2xl font-extrabold text-[#133263]">{item.titulo}</h3>

              <div className="my-4 flex h-8 w-8 items-center justify-center rounded-full bg-[#e2e8f6] text-[#133263] transition-transform duration-300 group-hover:translate-y-1">
                <ArrowDown className="h-4 w-4" />
              </div>

              {item.descripcion && (
                <p className="text-sm leading-relaxed text-[#0c2244]/85 sm:text-[15px]">
                  {item.descripcion}
                </p>
              )}

              {item.valores && (
                <ul className="mt-1 flex w-full flex-col gap-2">
                  {item.valores.map((valor) => (
                    <li
                      key={valor}
                      className="rounded-xl border border-[#c5d3eb]/70 bg-[#f3f6fc] px-3 py-2 text-sm font-bold text-[#133263] transition-colors group-hover:bg-[#133263] group-hover:text-white"
                    >
                      {valor}
                    </li>
                  ))}
                </ul>
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
