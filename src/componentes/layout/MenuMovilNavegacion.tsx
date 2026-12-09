import { motion } from 'framer-motion'
import { AlertCircle, Check, Link2 } from 'lucide-react'
import type { SeccionNav } from '../../types/portal'
import { cn } from '../../utils/cn'

interface MenuMovilNavegacionProps {
  secciones: readonly SeccionNav[]
  seccionActiva: string
  enlaceCopiado: boolean
  errorCopia: string | null
  alSeleccionarSeccion: (id: string) => void
  alCopiarEnlace: () => void
}

export const MenuMovilNavegacion = ({
  secciones,
  seccionActiva,
  enlaceCopiado,
  errorCopia,
  alSeleccionarSeccion,
  alCopiarEnlace,
}: MenuMovilNavegacionProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="border-b border-[#c5d3eb] bg-white/95 px-4 py-4 shadow-lg backdrop-blur-xl lg:hidden"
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

      <button
        type="button"
        onClick={alCopiarEnlace}
        className="mt-3 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#c5d3eb] bg-[#f8faff] px-4 py-2.5 text-xs font-bold text-[#133263]"
      >
        {enlaceCopiado ? (
          <>
            <Check className="h-4 w-4 text-emerald-600" />
            <span>Enlace de esta vista copiado</span>
          </>
        ) : errorCopia ? (
          <>
            <AlertCircle className="h-4 w-4 text-amber-600" />
            <span>{errorCopia}</span>
          </>
        ) : (
          <>
            <Link2 className="h-4 w-4 text-[#285cb0]" />
            <span>Copiar enlace directo de esta vista</span>
          </>
        )}
      </button>
    </motion.div>
  )
}
