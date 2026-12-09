import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Building, MapPin, ShoppingBag, Sparkles } from 'lucide-react'
import { EncabezadoSeccion } from '../../../componentes/ui/EncabezadoSeccion'
import { cn } from '../../../utils/cn'
import { UNIDADES_PENTA } from '../data/contenidoPenta'
import { CATEGORIA_UNIDAD, type CategoriaUnidad } from '../types/induccion'

const CATEGORIAS: readonly CategoriaUnidad[] = [
  CATEGORIA_UNIDAD.TODOS,
  CATEGORIA_UNIDAD.CENTROS_COMERCIALES,
  CATEGORIA_UNIDAD.OFICINAS_MIXTO,
  CATEGORIA_UNIDAD.EVENTOS_ESPECIALES,
]

export const SeccionEcosistema = () => {
  const [categoriaActiva, setCategoriaActiva] = useState<CategoriaUnidad>(CATEGORIA_UNIDAD.TODOS)

  const unidadesFiltradas =
    categoriaActiva === CATEGORIA_UNIDAD.TODOS
      ? UNIDADES_PENTA
      : UNIDADES_PENTA.filter((u) => u.categoria === categoriaActiva)

  return (
    <section
      id="ecosistema"
      className="relative scroll-mt-28 overflow-hidden bg-gradient-to-b from-[#edf1fa] via-[#f5f8fd] to-white py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <EncabezadoSeccion
          etiqueta="Nuestro Ecosistema"
          titulo="Penta está compuesta por 10 Unidades"
          subtitulo="Desarrollamos y operamos los principales centros comerciales, complejos de oficinas y espacios de encuentro."
        />

        <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
          {CATEGORIAS.map((cat) => {
            const activa = categoriaActiva === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoriaActiva(cat)}
                className={cn(
                  'cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition-all',
                  activa
                    ? 'bg-[#0c2244] text-white shadow-md shadow-[#0c2244]/20'
                    : 'border border-[#c5d3eb] bg-white text-[#133263] hover:bg-[#e2e8f6]',
                )}
              >
                {cat}
              </button>
            )
          })}
        </div>

        <motion.div layout className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          <AnimatePresence mode="popLayout">
            {unidadesFiltradas.map((unidad) => (
              <motion.article
                layout
                key={unidad.numero}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.35 }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#c5d3eb]/80 bg-white p-6 shadow-xs transition-shadow hover:border-[#1b4587]/40 hover:shadow-xl"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#edf1fa] text-sm font-extrabold text-[#133263] transition-colors group-hover:bg-[#133263] group-hover:text-white">
                      {String(unidad.numero).padStart(2, '0')}
                    </span>
                    {unidad.categoria === CATEGORIA_UNIDAD.CENTROS_COMERCIALES ? (
                      <ShoppingBag className="h-4 w-4 text-[#285cb0]" />
                    ) : unidad.categoria === CATEGORIA_UNIDAD.OFICINAS_MIXTO ? (
                      <Building className="h-4 w-4 text-[#285cb0]" />
                    ) : (
                      <Sparkles className="h-4 w-4 text-[#285cb0]" />
                    )}
                  </div>

                  <h3 className="mt-5 text-lg font-extrabold text-[#0c2244] group-hover:text-[#1b4587]">
                    {unidad.nombre}
                  </h3>

                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {unidad.descripcion}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-1.5 border-t border-slate-100 pt-3 text-[11px] font-semibold text-[#1b4587]">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span>{unidad.categoria}</span>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
