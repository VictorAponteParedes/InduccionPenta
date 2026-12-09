import { motion } from 'framer-motion'
import type { SeccionNav } from '../../types/portal'
import { cn } from '../../utils/cn'

interface MenuMovilNavegacionProps {
  secciones: readonly SeccionNav[]
  seccionActiva: string
  alSeleccionarSeccion: (id: string) => void
}

export const MenuMovilNavegacion = ({
  secciones,
  seccionActiva,
  alSeleccionarSeccion,
}: MenuMovilNavegacionProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="border-b border-[#c5d3eb] bg-white/95 px-4 py-4 shadow-lg backdrop-blur-xl xl:hidden"
    >
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {secciones.map((sec) => {
          const activa = seccionActiva === sec.id
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => alSeleccionarSeccion(sec.id)}
              className={cn(
                'cursor-pointer rounded-xl px-3 py-2 text-left text-sm font-medium transition',
                activa
                  ? 'bg-[#133263] text-white'
                  : 'bg-[#f3f6fc] text-[#0c2244] hover:bg-[#e2e8f6]',
              )}
            >
              {sec.etiqueta}
            </button>
          )
        })}
      </div>
    </motion.div>
  )
}
